import express from "express"
import isAuth from "../middleware/isAuth.js"
import { getAdmin, getCurrentUser } from "../controller/usercontroller.js"
import adminAuth from "../middleware/adminAuth.js"

const userRoutes = express.Router()

userRoutes.get("/",isAuth,getCurrentUser)
userRoutes.get("/",adminAuth,getAdmin)



export default userRoutes