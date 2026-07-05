import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js"
import { User } from "../models/users.models.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js"


// yha asyncHandler ki zarurat nhi kyuki hum koi web request nhi handle kar rhe. ye hmara internal method hai.
const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const user = await User.findById(userId)


        // generating using the methods defined in the user.models.js file
        const accessToken = await user.generateAccessToken()
        const refreshToken = await user.generateRefreshToken()
        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })
        return { accessToken, refreshToken }

    } catch (error) {
        console.log(error)
        throw new ApiError(500, "Something wen wrong while generating refresh and access token!!")

    }
}


// ****************REGISTERING THE USER******************
const registerUser = asyncHandler(async (req, res) => {
    // Humne asyncHandler ek function already create kar k rakhi hai inside utils.
    // *************STEPS**************
    // 1. get user details from frontend
    // 2. validation - not empty
    // 3. check if user already exists: using email and username
    // 4. check for images, esp for avatar (required)
    // 5. upload to cloudinary, avatar
    // 6. create user object - create entry in db
    // 7. remove password and refresh token field from response
    // 8. check for user creation
    // 9. return response


    // ************STEP-1*************
    // sara data jo frontend se aa rha hai wo req se mil jayega
    // json ya form data hai to .body se mil jayega and url se aana hai to .url se milega
    const { fullName, email, username, password } = req.body
    // console.log("email: ", email)
    // console.log("fullName: ", fullName)
    // console.log("username: ", username)
    // ********To handle file upload, we need to add multer in the routes.******


    // ************STEP-2*************
    // ya to hum aise check kare:
    // if (fullName === "") {
    //     throw new ApiError(400, "fullname is required!!")
    // }
    //  ya hum ye thoda sa advance syntax use kar sakte hai:

    if (
        [fullName, email, password, username].some((field) => {
            return field?.trim() === ""
        })
    ) {
        throw new ApiError(400, "All details are required!!")
    }


    // ************STEP-3*************
    // check karenge ki already koi user exist karta hai ya nhi
    // agr same email ya username hai to.
    // DO NOT FORGET to write await here. kyuki findOne ek async function hai.
    const userExisted = await User.findOne({
        $or: [{ email }, { username }]
    })

    if (userExisted) {
        throw new ApiError(409, "User already exists!")
    }


    // ************STEP-4*************
    // multer gives access to files. iska access express k pas nhi hota
    // [0] isliye kyuki hume sirf first property chahiye. (bhut sari hoti hai)

    const avatarLocalPath = req.files?.avatar[0]?.path
    // console.log("FILES =>", req.files)
    // console.log(avatarLocalPath)
    // agr coverImage diya hai user ne tabhi uska localfilePath store karo.
    let coverImageLocalPath
    if (req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0) {
        coverImageLocalPath = req.files?.coverImage[0]?.path
    }
    if (!avatarLocalPath) {
        throw new ApiError(405, "Avatar image is required. please upload!")
    }

    // ************STEP-5*************
    const avatar = await uploadOnCloudinary(avatarLocalPath)
    // agr cloudinary pr kuch upload nhi hua to wo khali string de deta hai
    const coverImage = await uploadOnCloudinary(coverImageLocalPath)
    // avatar is necessary, agr nhi aaya to server crash ho jayega
    if (!avatar) {
        throw new ApiError(405, "Avatar image!!!")
    }


    // ************STEP-6*************
    const user = await User.create({
        fullName,
        avatar: avatar.url,
        coverImage: coverImage?.url || "",
        email,
        password,
        username: username.toLowerCase()

    })



    // ************STEPS-7 + 8*************
    // Ab hum check karenge ki user finally create hua ya nhi db me. MongoDB automatically ek _id deta hai ahr entry k liye
    // sath hi agr user hai to password or refresh token bhi hta denge
    const userCreated = await User.findById(user._id).select(
        "-password -refreshToken"
    )
    // aise me jo nhi rakhna wo hat jata hai '-' sign ka use karte hue
    if (!userCreated) {
        throw new ApiError(500, "Something went wrong while registering the user!")
    }


    // ************STEP-9*************
    // ab hum response bhejenge ki user finally create ho gya hai
    return res.status(201).json(
        new ApiResponse(200, userCreated, "User successfully registered!")
    )

})


// ****************LOGGING IN THE USER*******************
const loginUser = asyncHandler(async (req, res) => {
    // ************** STEPS: **************
    // 1. take data from req body
    // 2. username or email
    // 3. check whether the user exists or not
    // 4. if user exists, check password is correct
    // 5. generate access and refresh token
    // 6. send these tokens as cookies
    // 7. send response


    // ***********IMP NOTE: yha pr postman se json me data bhejna hoga kyuki form data multer k through hi accept hota hai express directly use parse nhi kar sakta.
    const { username, email, password } = req.body
    console.log(email)
    console.log(username)
    if (!email && !username) {
        throw new ApiError(400, "Username or email is required")
    }

    // *********JAB BHI DB SE INTERACT KARO AWAIT KA USE KARNA HAI******
    // $or: find karega user email ya username k base par.
    const user = await User.findOne({
        $or: [{ email }, { username }]
    })
    // user ab ek user ka instance hai from mongoDB.
    //***********  IMP NOTE: User mongoose ka object hai. to jo functions mongoose k through available wo User. kar k access kiya jaa sakta hai but hmare bnaye hue methods wo hmare user me available hai (mongoDB wale) ************

    if (!user) {
        throw new ApiError(404, "User does not exist")
    }

    const isPasswordValid = await user.isPasswordCorrect(password)

    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid user credentials!")
    }


    // kahi bhi DB se interact hoga wha await bhut zaruri hai
    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(user._id)

    const loggedInUser = await User
        .findById(user._id)
        .select("-password -refreshToken")


    // ye security reasons k liye kiya jata hai taki cookies ko koi or na modify kar sake. aisa karne se cookie sirf server k through modify hogi kisi or k through nhi
    const options = {
        httpOnly: true,
        secure: true
    }

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(200,
                {
                    user: loggedInUser, accessToken, refreshToken
                },
                "User logged in successfully!"
            )
        )
    // hum user ko bhi accessToken and refreshToken bhej rhe hai. it is a good practice
})


// ****************LOGGING OUT THE USER*****************
const logoutUser = asyncHandler(async (req, res) => {
    // 1. browser se cookies(accessToken and refreshToken) delete kar do
    // 2. hmare user DB me jo refreshToken humne save kar rakha hai wo bhi delete karna hoga


    // login me to humne req.body se liya tha, but waise to hum logout k case me nhi le sakte. Isliye hum apna middleware design karte hai
    // or is middleware me humne req.user me user set kiya hai to hmare pas uska bhi access hai
    // $set se update hota hai and new:true karne se new updated value bhi mil jati hai

    console.log(req.user._id)
    await User.findByIdAndUpdate(req.user._id,
        {
            $set: {
                refreshToken: ""
            },

        },
        {
            new: true
        }

    )
    const options = {
        httpOnly: true,
        secure: true
    }

    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(new ApiResponse(200, {}, "User logged Out sucessfully!"));

})


export {
    registerUser,
    loginUser,
    logoutUser
}