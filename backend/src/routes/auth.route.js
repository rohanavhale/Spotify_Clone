import { Router } from "express";
import { authCallback } from "../controller/auth.controller.js";

const router = Router()

// Route to check the user is authenticated or not 
router.post("/callback",authCallback)

export default router