import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors());

//routes
import authRoute from './routes/auth.route.js'

app.use("/api/auth", authRoute)



export default app;