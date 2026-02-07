const express = require('express')
const dotenv  = require("dotenv")
const connectDB  = require("../backend/config/db")
const cors = require("cors")
const authRoutes = require("../backend/routes/authRoutes")

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())
connectDB()

const PORT = process.env.PORT

app.use("/auth", authRoutes);

app.listen(PORT,()=>{
    console.log(`Server is connected in ${PORT}`)
})