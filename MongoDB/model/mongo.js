const mongoose = require("mongoose");

const user = new mongoose.Schema({
    
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["admin","user"],
        default:"user"
    }

})

const data=mongoose.model("Data",user)
module.exports=data;