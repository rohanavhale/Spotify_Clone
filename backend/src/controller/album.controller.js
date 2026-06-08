import { Album } from '../models/album.model.js'

// Get all albums
export const getAllAlbums = async (req, res, next) => {
    try {
        const albums = await Album.find(); // Fetch all albums from DB
        res.status(200).json(albums);
    } catch (error) {
        next(error); // Pass error to error handler
    }
}

// Get a single album by ID
export const getAlbumById = async (req, res, next) => {
    try {
        const { albumId } = req.params;

        // Find album by ID and populate its songs
        const album = await Album.findById(albumId).populate("songs");

        if (!album) {
            return res.status(404).json({ message: "Album not found" });
        }

        res.status(200).json(album);
    } catch (error) {
        next(error); // Pass error to error handler
    }
}
