import mongoose from 'mongoose';
import { DB_NAME } from '../constants.js'

const connectDB = async () => {
    // ***************DB is in another continent******************
    try {

        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`MongoDB Connected!! DB HOST: ${connectionInstance.connection.host}`)

    } catch (error) {
        console.log("MongoDB connection FAILED: ", error);
        // throw error;
        process.exit(1);
        // process here is given by node.js. It refers to the process where this code is running.
        // SO HERE, we are exiting the process
        //Or isiliye index.js ka catch koi error nhi log kar rha kyu ki process hi exit hai. 
        //agr usse bhi log karwana hai to throw error karna hoga


    }
};

export default connectDB
