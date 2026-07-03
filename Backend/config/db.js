const mongoose = require("mongoose")

 const connectDB=async () => {
    
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/interview")
        console.log("mongodb connected");
    } catch (error) {
        console.error("mongo db not connected",error)
    }
}

module.exports=connectDB