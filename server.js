import "dotenv/config"
import app from "./src/app.js"
import connectDB from "./src/common/config/db.js";

//process is a global object that represents running app
const PORT=process.env.PORT || 5000
const start = async ()=>{
    //connect to DB
    await connectDB();
    app.listen(PORT, ()=>{
        console.log(`"Server running "${PORT} in ${process.env.NODE_ENV} mode`)
    })
}
start().catch((err)=>{
    console.error("Filed to start server", err)
    process.exit(1) //Stop nodejs process immediately
})




