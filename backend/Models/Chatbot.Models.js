import mongoose from "mongoose";

const chatbotSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  welcomeMessage: { type: String },
  knowledgeBase: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Chatbot", chatbotSchema);
