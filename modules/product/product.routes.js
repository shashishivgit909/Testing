import { Router } from "express";
import * as ProductController from "./product.controller.js";
const route=Router();

route.post("/products",ProductController.createProduct);
route.get("/products",ProductController.getProducts);
export default route;