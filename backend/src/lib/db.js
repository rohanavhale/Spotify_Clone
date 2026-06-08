import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`Connected to Mongodb ${conn.connection.host}`)
    } catch (error) {
        console.log("failed to connect to mongodb", error)
        process.exit(1)  //1 for failure and 0 is success

    }
}