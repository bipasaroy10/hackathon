import { User } from "../models/user.models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";


export const registerUser = asyncHandler(async (req, res) => {
   try {
     const { teamName, password, teamLead, department, members } = req.body;
     const existingUser = await User.findOne({ teamName });
     if (existingUser) {
         throw new ApiError(400, "User already exists");
     }
     if (!teamName || !teamLead?.email || !teamLead?.name || !password) {
         throw new ApiError(400, "All fields are required");
     }

     if (!members){
        throw new ApiError(400, "at least one member is required")
     }
 
     const hashedPassword = await bcrypt.hash(password, 10);
     const team = new User({ teamName, teamLead, password: hashedPassword, department, members });
     await team.save();
     res.status(201).json(new ApiResponse(201, "User registered successfully", team));
   } catch (error) {
            res.status(500).json({message:error.message})
   }
});

export const loginUser = asyncHandler(async (req, res) =>{
    try {
        const { teamName, password } = req.body;
        if (!teamName || !password){
            throw new ApiError(400, "teamName and password is required")
        }
        const team = await User.findOne({ teamName });

        if(!team){
            return res.status(404).json({
                success:false,
                message:"team not found"
            });
        }



        const isPasswordCorrect = await bcrypt.compare(
            password,
            team.password
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            });
        }
        
        // Generate JWT token
        const token = jwt.sign(
            { id: team._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        
        res.status(201).json(new ApiResponse(201, "user login successfully", {team, token}))


        

    } catch (error) {
            console.error(`Error: ${error.message}`);
            res.status(500).json({message:error.message})        
    }
})