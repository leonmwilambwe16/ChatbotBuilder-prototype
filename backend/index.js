import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./lib/db.js";
import chatbotRouter from "./Routes/Chatbot.router.js";

dotenv.config();
connectDB()

const app = express();
app.use(cors(
  
  {
    origin:"http://localhost:5175",
     methods: ["GET", "POST", "PUT", "DELETE"],
    credentials:true,
  }


))
app.use(express.json())

app.use('/api/chatbots',chatbotRouter)

const PORT = process.env.PORT || 8000

 app.listen(PORT,()=>{
  console.log(`The server is runing on ${PORT}`)
})
