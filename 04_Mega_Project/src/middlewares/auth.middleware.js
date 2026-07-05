import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken"
import { User } from "../models/users.models.js";

export const verifyJWT = asyncHandler(async (req, res, next) => {
    try {
        // mobile application wgera k case me ho sakta hai ki accessToken na mile, wha user manually bhej rha ho
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")
        // console.log(token)

        if (!token) {
            throw new ApiError(401, "Unauthorized request")
        }

        // jwt verify karega or token me se info nikal k de dega 
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
        // console.log(decodedToken)
        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")
        if (!user) {
            throw new ApiError(401, "Invalid access Token!")
        }

        req.user = user;
        // console.log("user:", req.user)

        // next() isliye taki is middleware k baad ka jo bhi code hai wo execute hona start ho jaye
        next()
    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid access token")
    }

})