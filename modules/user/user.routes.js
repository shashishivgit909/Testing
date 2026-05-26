import { Router } from "express";
import * as AuthController from "./user.controller.js";
const route=Router();

route.post("/auth/regsiter",AuthController.registerUser);
route.post("/auth/login",AuthController.loginUser);
export default route;