import {Server, Socket}  from "socket.io"
import {Message} from "../models/message.model.js"

export const initializeSocket = (server)=> {
    const io = new Server(server,{
        cors:{
            origin:"http://localhost:3000",
            credentials:true
        }
    })

    const userSockets = new Map(); //userId : socketId
    const userActivies = new Map() //userId:Activity

    io.on("connection",(Socket)=>{
        Socket.on("user_connected",(userId)=>{
            userSockets.set(userId, Socket.id) //for user Online 
            userActivies.set(userId, "Idle")  // user not listening any song


            // broadcast to all connected socket that this user just login 

            io.emit("user_connected",userId)

            // online list for other user 
            Socket.emit("users_online",Array.from(userSockets.keys()))
            
            // what is user listening 
            io.emit("activities",Array.from(userActivies.entries()))
        })

        // check user activity if they play or pause the song 
        Socket.on("update_activity",({userId,activity})=>{
            console.log("activity updated", userId,activity)
            userActivies.set(userId, activity)
            io.emit("activity_updated",{userId,activity})
        })

        // send message 
        Socket.on("send_message",async(data)=>{
            try {
                const {senderId, receiverId, content} = data

                const message = await Message.create({
                    senderId,
                    receiverId,
                    content
                })

                //send the receiver in realtime , if they're online
                const receiverSocketId = userSockets.get(receiverId)
                if(receiverSocketId){
                    io.to(receiverSocketId).emit("receive_message",message)
                }

                Socket.emit("message_sent",message)
            } catch (error) {
                console.error("Message error",error)
                Socket.emit("message_error",error.message)
            }
        })

        // disconnect user 
        Socket.on("disconnect",()=>{
            let disconnectedUserId;
            for(const [userId, socketId] of userSockets.entries()){
                //if user disconnected
                if(socketId === Socket.id){
                     disconnectedUserId = userId
                    userSockets.delete(userId)
                    userActivies.delete(userId)
                    break;
                }
                   
            }

            if(disconnectedUserId){
                io.emit("user_disconnected",disconnectedUserId)
            }
        })
    })
}