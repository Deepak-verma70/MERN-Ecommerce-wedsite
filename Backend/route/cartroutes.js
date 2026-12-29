import express from 'express'

import isAuth from '../middleware/isAuth.js'
import { addToCart, getUserCart, UpdateCart } from '../controller/cartcontroller.js'
const cartRoutes = express.Router()

cartRoutes.get('/',isAuth,getUserCart)
cartRoutes.post('/',isAuth,addToCart)
cartRoutes.patch('/',isAuth,UpdateCart)


export default cartRoutes