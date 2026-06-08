import { Song } from '../models/song.model.js'

// Get all songs, sorted by newest first
export const getAllSongs = async (req, res, next) => {
    try {
        const songs = await Song.find().sort({ createdAt: -1 });
        res.json(songs);
    } catch (error) {
        next(); // Pass error to middleware
    }
}

// Get 6 random songs (for featured section)
export const getFeaturedSongs = async (req, res, next) => {
    try {
        const songs = await Song.aggregate([
            { $sample: { size: 6 } }, // Random 6 songs
            {
                $project: { // Return only selected fields
                    _id: 1,
                    title: 1,
                    artist: 1,
                    imageUrl: 1,
                    audioUrl: 1,
                }
            }
        ]);
        res.json(songs);
    } catch (error) {
        next();
    }
}

// Get 4 random songs (for "Made For You" section)
export const getMadeForYouSongs = async (req, res, next) => {
    try {
        const songs = await Song.aggregate([
            { $sample: { size: 4 } }, // Random 4 songs
            {
                $project: { // Return only selected fields
                    _id: 1,
                    title: 1,
                    artist: 1,
                    imageUrl: 1,
                    audioUrl: 1,
                }
            }
        ]);
        res.json(songs);
    } catch (error) {
        next();
    }
}

// Get 4 random songs (for "Trending" section)
export const getTrendingSongs = async (req, res, next) => {
    try {
        const songs = await Song.aggregate([
            { $sample: { size: 4 } }, // Random 4 songs
            {
                $project: { // Return only selected fields
                    _id: 1,
                    title: 1,
                    artist: 1,
                    imageUrl: 1,
                    audioUrl: 1,
                }
            }
        ]);
        res.json(songs);
    } catch (error) {
        next();
    }
}
