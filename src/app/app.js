import express from 'express'
import authRouter from '../routes/register.route.js';
import cookieParser from "cookie-parser";


const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth",authRouter)

export default app;