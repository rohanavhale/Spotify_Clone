import { Router } from "express";
import {protectRoute} from '../middleware/auth.middleware.js'
import { getAllUsers, getMessages , } from "../controller/user.controller.js";

const router = Router()

// Route to get all users 
router.get('/',protectRoute, getAllUsers)

// Route to get message  
router.get('/messages/:userId',protectRoute,getMessages)

export default router