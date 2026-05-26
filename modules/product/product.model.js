// id UUID / Int Primary key, auto-generated
// name String Required
// description String Optional
// price Number Required, must be greater than 0
// stock Integer Required, must be >= 0
// category String Required
// createdAt

import { Schema, model } from "mongoose";

const productSchema = new Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, required: false},
    price: { type: Number, required: true ,min: [1, 'Price should be greator than 0']},
    stock: { type: Number, required: true ,min: [0, 'Price should be greator equal to 0']},
    category: { type: String, required: true, trim: true }

},{ timestamps: true })

const productmodel=model("product",productSchema );
export {productmodel};