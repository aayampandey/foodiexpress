const mongoose =  require("mongoose");

const connectDB = async()=>{
    try {
         const conn = await mongoose.connect(process.env.MONGOOSE_URL)
         console.log(`mongoose db conncet successfully`)
    } catch (error) {
         console.log(`errror on connecting mongoose ${error}`)
    }
}

module.exports = connectDB