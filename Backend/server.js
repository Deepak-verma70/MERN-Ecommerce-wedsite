
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import cookieParser from 'cookie-parser';
import authRoutes from './route/authroutes.js';
import userRoutes from './route/userroutes.js';
import productRoutes from './route/productroutes.js';
import cartRoutes from './route/cartroutes.js';

dotenv.config();

let app = express();


app.use(cors({
    origin:["http://localhost:5173","http://localhost:5174"],
    credentials:true
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",authRoutes);
app.use("/api/user",userRoutes);
app.use("/api/product",productRoutes);
app.use("/api/cart",cartRoutes);




const PORT = process.env.PORT || 8080;

app.listen(PORT,()=>{
    console.log("hello server");
     connectDB();
})