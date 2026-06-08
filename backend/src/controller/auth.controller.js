import { User } from '../models/user.model.js'

// Handles authentication callback from Clerk
export const authCallback = async (req, res, next) => {
    try {
        const { id, firstName, lastName, imageUrl } = req.body;

        // Check if user already exists in the database
        const user = await User.findOne({ clerkId: id });
        
        if (!user) {
            // If user doesn't exist, create a new one (signup)
            await User.create({
                clerkId: id,
                fullName: `${firstName || ""} ${lastName || ""}`.trim(),
                imageUrl,
            });
        }

        res.status(200).json({ success: true }); // Respond with success
    } catch (error) {
        console.log("Error in auth callback", error);
        next(error); // Pass error to error handler
    }
}
