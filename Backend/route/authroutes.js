import express from "express"
import {adminLogin, googleLogin, logOut,login,registration } from "../controller/authcontroller.js"

const authRoutes = express.Router();

authRoutes.post("/registration",registration);
authRoutes.post("/login",login);
authRoutes.get("/logout",logOut);
authRoutes.get("/googlelogin",googleLogin);
authRoutes.post("/adminlogin",adminLogin);


export default authRoutes;