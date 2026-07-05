import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()
// .use is used for any middleware or configruations
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    // kisko kisko humare backend ka access hai, yha pr jo bhi url dalenge wo url humare backend se baat kr skta hai (so we put the url or our frontend)

    credentials: true,

})) 

// we are accepting json data-type (usually jab koi form wagera bhara jata hai)
app.use(express.json({ limit: "16kb" }))
//pehle express easily json file nhi le pata tha to pehle body-parser use hota tha
// similarly file uploading k liye abhi bhi multer naam ka middleware use karna padta hai

//configruation when url se data chahiye:
//extended se object ke andar bhi obj daal sakte hai
app.use(express.urlencoded({ extended: true, limit: "16kb" }))

//configruation for assets
//basically gr hum koi asset: file, img, etc. agr apne server me hi rkhna chahte hai
app.use(express.static("public"))


//YE TEEN SABSE MAJOR OR COMMON CONFIGRUATIONS HAI.


app.use(cookieParser())


//Routes import
// At many places, routes ko isi tarah se import kiya jata hai
import userRouter from './routes/user.routes.js'


// routes declaration
// Isse pehle hum app.get() likh rhe the kyuki yhi par routes or yhi par controllers likh rhe the.
// Lekin ab humne routes ko alag kar diya hai to ab routes ko lane k liye middleware lana padega so we use app.use()
app.use("/api/v1/users", userRouter)
// iska matlab hai ki aisa route banega: http://localhost:8000/api/v1/users/register. matlab userRouter me jitne bhi routes likhe hai unke pehle users lag jayega.


export { app } 