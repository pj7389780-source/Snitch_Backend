import express from 'express'
import authRouter from '../routes/register.route.js';
import cookieParser from "cookie-parser";
import productRouter from "../routes/product.route.js"
import cartRouter from '../routes/cart.route.js'
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth",authRouter)
app.use("/api/product",productRouter)
app.use("/api/cart", cartRouter);

export default app;