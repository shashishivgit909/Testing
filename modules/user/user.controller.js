
import { usermodel } from "./user.model.js";

export const registerUser=async(req,res)=>{
    try {
        const {email,name ,password}=req.body;
         if(!email ||!name ||!password){
            return res.status(400).json({message:"missing required fields!"});
         }
         //can be used validate synca for proper errro checkig. for scehema voiltaion 

         const userdata=new usermodel(req.body);
        const validateError=userdata.validateSync();
        if(validateError){
            res.status(400).json({message:"Validation error occured!",error:validateError}); 
        }
       
            await userdata.save();
        
              res.status(201).json({message:"User registerd success!",data:userdata}); 
       

    } catch (error) {
        res.status(500).json({message:"Something went wrong!",error:validateError}); 
    }
}