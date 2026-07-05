import { Router } from "express";
import { loginUser, logoutUser, registerUser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js"


const router = Router()

router.route("/register").post(
    // mostly multer (ya middlewares) ko isi tarah add karte hai.
    // multiple files k liye fields
    // hum do files le rhe hai isliye 2 objects. ye naam bhut important hai ye hi frontend se communicate hoga
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser
)

router.route("/login").post(loginUser)

// secured routes
// hum jitne chahe utne middlewares aise daal sakte hai
router.route("/logout").post(verifyJWT, logoutUser)


export default router