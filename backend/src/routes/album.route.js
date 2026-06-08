import { Router } from "express";
import { getAlbumById, getAllAlbums } from "../controller/album.controller.js";

const router = Router()

// Route to get all albums 
router.get("/",getAllAlbums)

// Route to get albums by id 
router.get("/:albumId",getAlbumById)

export default router