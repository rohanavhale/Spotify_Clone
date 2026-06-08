import { Album } from "../models/album.model.js";
import { Song } from "../models/song.model.js";
import { User } from "../models/user.model.js";

// Get overall statistics for songs, albums, users, and unique artists
export const getStats = async (req, res, next) => {
	try {
		// Run all queries in parallel for better performance
		const [totalSongs, totalAlbums, totalUsers, uniqueArtists] = await Promise.all([
			// Count total songs in the database
			Song.countDocuments(),

			// Count total albums in the database
			Album.countDocuments(),

			// Count total users in the database
			User.countDocuments(),

			// Count total unique artists from both songs and albums
			Song.aggregate([
				{
					// Merge song collection with albums collection
					$unionWith: {
						coll: "albums",
						pipeline: [],
					},
				},
				{
					// Group by artist name to remove duplicates
					$group: { _id: "$artist" },
				},
				{
					// Count total unique artists
					$count: "count",
				},
			]),
		]);

		// Send statistics as JSON response
		res.status(200).json({
			totalAlbums,
			totalSongs,
			totalUsers,
			totalArtists: uniqueArtists[0]?.count || 0, // Handle case with no artists
		});
	} catch (error) {
		next(error); // Pass error to middleware
	}
};
