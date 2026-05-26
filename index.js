import mongoose from "mongoose";
import express,{Router} from "express";
import jwt from 'jsonwebtoken';
import 'dotenv/config'; // Loads .env file contents into process.env
import userRoutes from "./modules/user/user.routes.js";
import {dbConnect} from "./config/dbConnect.js"
const app=express();

app.use(express.json()); 
// app.use(cors()); // to allow current access from all IPs or browser.
 await dbConnect();

app.use("/api",userRoutes);

app.listen(process.env.PORT);

