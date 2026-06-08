import { Song } from '../models/song.model.js';
import { Album } from '../models/album.model.js'; // For updating album data when songs change
import cloudinary from '../lib/cloudinary.js'

// Helper function to upload file to Cloudinary
const uploadToCloudinary = async (file) => {
	try {
		const result = await cloudinary.uploader.upload(file.tempFilePath, {
			resource_type: "auto", // auto-detect file type (image, audio, etc.)
		});
		return result.secure_url; // return hosted file URL
	} catch (error) {
		console.log("Error in uploadToCloudinary", error);
		throw new Error("Error uploading to cloudinary");
	}
};

// Create a new song
export const createSong = async (req, res, next) => {
    try {
        // Validate that both audio and image files are uploaded
        if (!req.files || !req.files.audioFile || !req.files.imageFile) {
            return res.status(400).json({ message: "please upload all file" });
        }

        const { title, artist, albumId, duration } = req.body;
        const audioFile = req.files.audioFile;
        const imageFile = req.files.imageFile;

        // Upload files to Cloudinary and get URLs
        const audioUrl = await uploadToCloudinary(audioFile);
        const imageUrl = await uploadToCloudinary(imageFile);

        // Create new song document
        const song = new Song({
            title,
            artist,
            audioUrl,
            imageUrl,
            duration,
            albumId: albumId || null, // set to null if no album
        });

        await song.save();

        // If song is part of an album, push its ID to album's songs array
        if (albumId) {
            await Album.findByIdAndUpdate(albumId, {
                $push: { songs: song._id },
            });
        }

        res.status(201).json(song);
    } catch (error) {
        console.log("Error in createsong", error);
        next(error);
    }
};

// Delete a song
export const deleteSong = async (req, res, next) => {
    try {
        const { id } = req.params;

        const song = await Song.findById(id);

        // If song belongs to an album, remove its reference from album
        if (song.albumId) {
            await Album.findByIdAndUpdate(song.albumId, {
                $pull: { songs: song._id },
            });
        }

        // Delete song from database
        await Song.findByIdAndDelete(id);
        res.status(200).json({ message: "Song deleted successfully" });
    } catch (error) {
        console.log("error in delete song", error);
        next(error);
    }
};

// Create a new album
export const createAlbum = async (req, res, next) => {
    try {
        const { title, artist, releaseYear } = req.body;
        const { imageFile } = req.files;

        // Upload album image to Cloudinary
        const imageUrl = await uploadToCloudinary(imageFile);

        // Create new album document
        const album = new Album({
            title,
            artist,
            imageUrl,
            releaseYear
        });

        await album.save();
        res.status(201).json(album);
    } catch (error) {
        console.log("Error in createAlbum", error);
        next(error);
    }
};

// Delete an album and all songs in it
export const deleteAlbum = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Remove all songs linked to this album
        await Song.deleteMany({ albumId: id });

        // Delete album itself
        await Album.findByIdAndDelete(id);
        res.status(200).json({ message: "Album deleted successfully" });
    } catch (error) {
        console.log("Error in deleteAlbum", error);
        next(error);
    }
};

// Simple admin check endpoint
export const checkAdmin = async (req, res, next) => {
    res.status(200).json({ admin: true });
};
