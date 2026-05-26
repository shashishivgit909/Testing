import 'dotenv/config'; // Loads .env file contents into process.env

import mongoose from 'mongoose';

export const dbConnect = async () => {
    try {
        const uri = process.env.MONGODBURL;
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000
        });

        console.log("databse connected successfully");
    } catch (error) {
        console.log("databse connected failed", error);
    }
}