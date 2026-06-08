// import { Router } from "express";
// import express from 'express'
// import { checkAdmin, createAlbum, createSong, deleteAlbum, deleteSong } from "../controller/admin.controller.js";
// import { protectRoute, requireAdmin } from "../middleware/auth.middleware.js";

// const router = express.Router()
// router.use(protectRoute, requireAdmin)

// router.get("/check",checkAdmin)
// router.post("/songs",  createSong)
// router.delete("/songs/:id",  deleteSong)
// router.post("/albums",  createAlbum)
// router.delete("/albums/:id", deleteAlbum)

// export default router

import { Router } from "express";
import express from 'express';
import { checkAdmin, createAlbum, createSong, deleteAlbum, deleteSong } from "../controller/admin.controller.js";
import { protectRoute, requireAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// Apply authentication and admin check to ALL routes in this router
router.use(protectRoute, requireAdmin);

// Route to verify if the current user is an admin
router.get("/check", checkAdmin);

// Route to create a new song (admin only)
router.post("/songs", createSong);

// Route to delete a song by ID (admin only)
router.delete("/songs/:id", deleteSong);

// Route to create a new album (admin only)
router.post("/albums", createAlbum);

// Route to delete an album by ID (admin only)
router.delete("/albums/:id", deleteAlbum);

export default router;
