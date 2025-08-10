import mongoose from "mongoose";

const userShema = mongoose.Schema({
    email : {
        type : String,
        reqiured : true,
        unique : true
    },

    firtName : {
        type : String,
        reqiured : true
    },

    lastName : {
        type : String,
        reqiured : true
    },

    password : {
        type : String,
        reqiured : true
    },

    isBlocked : {
        type : Boolean,
        default : false
    },

    type : {
        type : String,
        default : "customer"
    },

    profilePicture : {
        type : String,
        default : "https://www.freepik.com/free-vector/user-blue-gradient_145856969.htm#fromView=keyword&page=1&position=4&uuid=d451cfbb-5f57-4a04-b5d2-ae89fe9166d3&query=Default+User"
    }
})

const User = mongoose.model("users",userShema)

export default User;