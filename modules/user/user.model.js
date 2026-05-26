import { Schema, model } from "mongoose";

const userSchema = new Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true ,lowercase:true},
    password: { type: String, required: true,select:false}, // to make pasword to go when fteching user data.
},{ timestamps: true })

const usermodel=model("user",userSchema);
export {usermodel};