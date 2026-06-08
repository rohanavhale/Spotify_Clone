import { Router } from "express";
import { getAllSongs, getFeaturedSongs, getMadeForYouSongs, getTrendingSongs } from "../controller/song.controller.js";
import { protectRoute, requireAdmin } from '../middleware/auth.middleware.js'
const router = Router()

// Route to all songs route 
router.get("/", protectRoute, requireAdmin, getAllSongs)

// Route to featured route 
router.get("/featured", getFeaturedSongs)

// Route to made-for-you route 
router.get("/made-for-you", getMadeForYouSongs)

// Route to trending route 
router.get("/trending", getTrendingSongs)

export default router