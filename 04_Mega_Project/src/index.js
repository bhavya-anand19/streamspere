import dotenv from "dotenv"
dotenv.config({
    path: './.env'
})

import { app } from "./app.js";
import connectDB from "./db/index.js";




connectDB()
    .then(() => {
        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running at port ${process.env.PORT}`)
        })
        app.on("error", (error) => {
            console.log("ERR: ", error);
        })
    })
    .catch((err) => {
        console.log("MONGO DB Connection failed!!!", err)

    });


//humlog yha connectDB k baad .then or .catch likh pa rhe hai kyuki async function hmesha promise return karta hai
//agr humne wha pr hi catch block me error handle kar liya hai or throw nhi kiya hai to yha ka then wala code run ho jayega
// bcz it didn't get any error, wo error wahi par resolve ho gya










// APPROCH 1: WE HAVE CONNECTED THE DB AND INITIALISED THE EXPRESS APP ALL IN THE INDEX FILE
//But this is not a good practice (not professional), we keep things separate for better maintainability and readability

/*
require('dotenv').config({ path: './env' })
import mongoose from "mongoose";

import { DB_NAME } from "./constants.js";
import express from "express";
const app = express();


// Connecting MongoDB
; (async () => {

    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        app.on("error", (error) => {
            console.log("ERR: ", error);
        });


    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }
})().then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`App is listening on port ${process.env.PORT}`)
    })
}).catch((error) => {
    console.log("MongoDB connection could not be established and failed due to error: ", error)
})
*/
