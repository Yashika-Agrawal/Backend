import mongoose from "mongoose"

const connectDB=async()=>{
 const conn=await  mongoose.connect(process.env.MONGO_URI);
 console.log(conn, "conn")
 console.log(`Mongo DB connected: ${conn.connection.host}`)
}
export default connectDB