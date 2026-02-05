import { User } from "../models/user.models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";


export const registerUser = asyncHandler(async (req, res) => {
   try {
     const { username, email, password, teamLead, department, members } = req.body;
     const existingUser = await User.findOne({ email });
     if (existingUser) {
         throw new ApiError(400, "User already exists");
     }
     if (!username || !email || !password) {
         throw new ApiError(400, "All fields are required");
     }

     if (!members){
        throw new ApiError(400, "at least one member is required")
     }
 
     const hashedPassword = await bcrypt.hash(password, 10);
     const newUser = new User({ username, teamLead, email, password: hashedPassword, department, members });
     await newUser.save();
     res.status(201).json(new ApiResponse(201, "User registered successfully", { id: newUser._id, email: newUser.email, teamName: newUser.username, teamLead, department, addMembers:[] }));
   } catch (error) {
            res.status(500).json({message:error.message})
   }
});

export const loginUser = asyncHandler(async(req, res)=> {
    try {
        const { email, password, username,  } = req.body;
        if(!email || !password){
            throw new ApiError(400, "email and password both are required")
        }
        const user = await User.findOne({email});
        if(!user){
            throw new ApiError(401, "invalid email")
        } 
        
         const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid credentials" });
        }


 

 res.status(201).json(new ApiResponse(201, "User login successfully", {  user: {id: User._id, email: user.email, teamName: user.username} }));
        
    } catch (error) {
res.status(500).json({ message: error.message });
    }
} )