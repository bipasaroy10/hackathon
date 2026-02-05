import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    username: { type: String, required: true },
    teamLead: { type: String, required:true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    department: { type: String, required: true, enum: ['CSE', 'CSE(AI & ML)', 'CSE(Data Science)', 'CSE(IOT)', 'ECE', 'EEE', 'CST', 'CS(IT)'] },
   members: { type: Number, default: 1 },
}, { timestamps: true });

export const User = mongoose.model("User", userSchema);