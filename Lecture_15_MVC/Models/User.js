import mongoose, { Types } from "mongoose";

const userschema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    age:{type:Number},
    contact:{type:Number},
    createAt:{
        type:Date,
        default:Date.now
    },

})

export const User = mongoose.model("user",userschema)
// user folder ke ander hi sab kuch hoga mongodb mein