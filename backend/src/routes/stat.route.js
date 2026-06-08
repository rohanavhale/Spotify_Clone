import { Router } from "express";
import {protectRoute , requireAdmin} from '../middleware/auth.middleware.js'
import { getStats } from "../controller/stat.controller.js";
const router = Router()

// Route to get stats admin route only 
router.get("/", protectRoute, requireAdmin , getStats)

export default router