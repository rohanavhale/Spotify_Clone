// import { clerkClient } from "@clerk/express";

// export const protectRoute = async (req, res, next) => {
//     if (!req.auth.userId) {
//         res.status(401).json({ message: "Unauthorized - you must be logged in " })
//         return
//     }

//     next()
// }

// export const requireAdmin = async (req, res, next) => {
//     try {
//         const currentUser = await clerkClient.users.getUser(req.auth.userId)
//         const isAdmin = process.env.ADMIN_EMAIL === currentUser.primaryEmailAddress?.emailAddress

//         if (!isAdmin) {
//             res.status(403).json({ message: "Unauthorized- you must be an admin" })
//             return
//         }

//         next()
//     } catch (error) {
//         next(error)
//     }
// }


import { clerkClient } from "@clerk/express";

// Middleware to ensure the user is logged in
export const protectRoute = async (req, res, next) => {
    // If no authenticated user ID is found in the request, deny access
    if (!req.auth.userId) {
        res.status(401).json({ message: "Unauthorized - you must be logged in" });
        return;
    }

    // User is authenticated, proceed to the next middleware
    next();
}

// Middleware to ensure the user is an admin
export const requireAdmin = async (req, res, next) => {
    try {
        // Fetch current user details from Clerk
        const currentUser = await clerkClient.users.getUser(req.auth.userId);

        // Check if the user's email matches the admin email in environment variables
        const isAdmin = process.env.ADMIN_EMAIL === currentUser.primaryEmailAddress?.emailAddress;

        // If not an admin, deny access
        if (!isAdmin) {
            res.status(403).json({ message: "Unauthorized - you must be an admin" });
            return;
        }

        // User is an admin, proceed to the next middleware
        next();
    } catch (error) {
        next(error); // Pass error to error-handling middleware
    }
}
