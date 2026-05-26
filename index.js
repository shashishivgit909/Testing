import mongoose from "mongoose";
import express, { Router } from "express";
import jwt from 'jsonwebtoken';
import 'dotenv/config'; // Loads .env file contents into process.env
import userRoutes from "./modules/user/user.routes.js";
import productRoutes from "./modules/product/product.routes.js"
import { session } from "./middleware/session_middleware.js";
import { dbConnect } from "./config/dbConnect.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(cors({
    origin: "*"
})); // to allow current access from all IPs or browser.
await dbConnect();

app.use("/api", userRoutes);

//use global middleware fro session 
app.use(session);
app.listen(process.env.PORT);

