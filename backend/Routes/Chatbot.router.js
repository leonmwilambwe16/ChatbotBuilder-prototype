import express from "express"
import { ChatbotMessage, ChatbotUser, CreateChatbot, DeleteChatbot, SingleChatbot, UpdateChatbot } from "../Controller/Chatbot.controller.js";

const chatbotRouter = express.Router();

chatbotRouter.post('/',CreateChatbot);
chatbotRouter.get('/:userId',ChatbotUser)
chatbotRouter.get('/bot/:id',SingleChatbot) 
chatbotRouter.post('/:botId/message',ChatbotMessage)
chatbotRouter.put('/:botId', UpdateChatbot);
chatbotRouter.delete('/:botId', DeleteChatbot);

export default chatbotRouter   


