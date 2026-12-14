const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        trim:true,
        required:true,
    },
    email:{
        type:String,
        trim:true,
        unique:true,
        lowercase:true,
    },
    password:{
        type:String,
        required:true,
        minlength:6,
        trim:true
    },
    role:{
        type:String,
        enum:['admin','user'],
        default:'user',
    }
})

module.exports = mongoose.model("User",userSchema);