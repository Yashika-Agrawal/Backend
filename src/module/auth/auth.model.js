import mongoose  from "mongoose";

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        minlength:2,
        maxlength:50,
        required:[true, "Name is rquired"]
    },
    email:{
        type:String,
        trim:true,
        required:[true, "Email is rquired"],
        unique:true,
        lowercase:true,
    },
    password:{
        type:String,
        required:[true, "Password is required"],
        minlength:8,

    },
    roles:{
        type:String,
        enum:["customer", "seller","admin"], //will come from constant file
        default:["customer"] //if enum is given give default also
        

    }
})

export default mongoose.model("User", userSchema)
//User will be saved as users in DB