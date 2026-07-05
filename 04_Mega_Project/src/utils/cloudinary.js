import { v2 as cloudinary } from 'cloudinary';
import fs from "fs"

const uploadOnCloudinary = async (localFilePath) => {
    // Configuration
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    });
    // configuration humne function k andar likha hai taki env config hone se pehle cloudinary config na ho jaye. 
    // index.js me humne app.js ko import kiya hai. and import statements pehle chal jate hai to env baad me config hota hai and ye pehle config ho jaa rha tha.
    try {
        if (!localFilePath) return null;
        // upload the file on cloudinary
        const response = await cloudinary.uploader
            .upload(localFilePath, {
                resource_type: "auto"
            })
        console.log("File has been successfully uploaded")
        // console.log(response)
        fs.unlinkSync(localFilePath)
        return response
    } catch (error) {
        console.log("Cloudinary error:", error)
        fs.unlinkSync(localFilePath) //removes the locally saved temporary file as the upload operation got failed
        return null;
    }
}



export { uploadOnCloudinary }