
import { usermodel } from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const registerUser = async (req, res) => {
    try {
        const { email, name, password } = req.body;
        if (!email || !name || !password) {
            return res.status(400).json({ message: "missing required fields!" });
        }

        //can be used validate synca for proper errro checkig. for scehema voiltaion 

        // const salt = bcrypt.genSaltSync(process.env.hashSalt);
        const salt = bcrypt.genSaltSync(12);

        const hashedPassword = bcrypt.hashSync(req.body.password, salt);

        const userdata = new usermodel({ ...req.body, password: hashedPassword });
        const validateError = userdata.validateSync();
        if (validateError) {
            res.status(400).json({ message: "Validation error occured!", error: validateError });
        }

        await userdata.save();
        res.status(201).json({ message: "User registerd success!", data: userdata });


    } catch (error) {
        // console.log(err)
        res.status(500).json({ message: "Something went wrong!", error: error?.message});
    }
}


export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "missing required fields!" });
        }

        const modifyemail = email.trim();
        const userExist = await usermodel.findOne({ email: modifyemail });
        console.log(userExist)
        if (!userExist) {
            return res.status(400).json({ message: "Invalid credentials" }); // can show user donot exist for for security we donot show that email is wrong .
        } //when user exists
        else {
            const isPasswordMatch = await bcrypt.compare(password, userExist?.password);
            if (!isPasswordMatch) {
                return res.status(400).json({ message: "Invalid credentials" });
            }

            //make token
            const token = await jwt.sign({
                id: userExist._id
            }, process.env.JWTSECRET, { expiresIn: '1h' });

            if (!token) {
                console.log("errro in making token");
            }
            return res.status(200).json({ message: "User loggedIn success", token });
        }

    } catch (error) {
        res.status(500).json({ message: "Something went wrong!", error: error?.message });
    }
}