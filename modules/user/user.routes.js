import { Router } from "express";
import * as AuthController from "./user.controller.js";
const route=Router();

route.post("/auth/regsiter",AuthController.registerUser);
export default route;