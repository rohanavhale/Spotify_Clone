import { User } from '../models/user.model.js'
import { Message } from '../models/message.model.js'

// Fetch all users except the currently logged-in user
export const getAllUsers = async (req, res, next) => {
    try {
        // Get current authenticated user's ID from Clerk
        const { currentUserId } = await req.auth()

        // Find all users where clerkId is NOT equal to current user's ID
        const users = await User.find({ clerkId: { $ne: currentUserId } })

        res.status(200).json(users)
    } catch (error) {
        next(error) // Pass error to error-handling middleware
    }
}

// Fetch all messages exchanged between the logged-in user and another user
export const getMessages = async (req, res, next) => {
    try {
        // ID of the logged-in user
        const myId = req.auth.userId

        // ID of the other user from request parameters
        const { userId } = req.params

        // Find all messages where:
        // - The other user sent a message to me
        // - OR I sent a message to the other user
        const messages = await Message.find({
            $or: [
                { senderId: userId, receiverId: myId },
                { senderId: myId, receiverId: userId }
            ]
        }).sort({ createdAt: 1 }) // Sort messages by creation time (oldest first)

        res.status(200).json(messages)
    } catch (error) {
        next(error) // Pass error to error-handling middleware
    }
}
