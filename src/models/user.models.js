import mongoose, { Schema } from "mongoose";


const memberSchema = new Schema({
    name: {
        type:String,
        
    },
    email:{
        type: String,
        
    },
    department:{
        type: String,
        
    }
});

const userSchema = new Schema({
    teamName: { type: String,  unique: true },
    teamLead: { name: String,  email:String, phone:String },
    password: { type: String,  },
    department: { type: String, enum: ['CSE', 'CSE(AI & ML)', 'CSE(Data Science)', 'CSE(IOT)', 'ECE', 'EEE', 'CST', 'CS(IT)'] },
   members: [ memberSchema ], },
 { timestamps: true });

export const User = mongoose.model("User", userSchema)


export const Member = mongoose.model("Member", memberSchema);