import Chatbot from "../Models/Chatbot.Models.js";
import ollama from "ollama";

// Create a new chatbot
export const CreateChatbot = async (req, res) => {
  try {
    const { userId, name, welcomeMessage, knowledgeBase } = req.body;
    const bot = new Chatbot({ userId, name, welcomeMessage, knowledgeBase });
    await bot.save();
    res.status(201).json(bot);
  } catch (error) {
    res.status(500).json({ message: "Failed to create chatbot", error });
  }
};

// Get all chatbots for a specific user
export const ChatbotUser = async (req, res) => {
  try {
    const bots = await Chatbot.find({ userId: req.params.userId });
    res.json(bots);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch chatbots", error });
  }
};

// Get a single chatbot by ID
export const SingleChatbot = async (req, res) => {
  try {
    const bot = await Chatbot.findById(req.params.id);
    if (!bot) {
      return res.status(404).json({ message: "Chatbot not found" });
    }
    res.json(bot);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch chatbot", error });
  }
};




// Message endpoint using local Ollama
export const ChatbotMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const bot = await Chatbot.findById(req.params.botId);

    if (!bot) {
      return res.status(404).json({ message: "Chatbot not found" });
    }

    // 🧠 Prompt for Ollama
    const prompt = `You are chatbot "${bot.name}". Welcome message: "${bot.welcomeMessage}".
The user said: ${message}`;

    const response = await ollama.chat({
      model: "llama3",   // or another model you pulled
      messages: [{ role: "user", content: prompt }],
    });

    const botReply = response.message.content;
    res.json({ reply: botReply });

  } catch (error) {
    console.error("Ollama error:", error);
    res.status(500).json({ message: "Failed to process message", error });
  }
};

export const UpdateChatbot = async (req, res) => {
  try {
    const { botId } = req.params;
    const updateData = req.body;
    const updatedBot = await Chatbot.findByIdAndUpdate(botId, updateData, { new: true });
    if (!updatedBot) return res.status(404).json({ message: "Chatbot not found" });
    res.json(updatedBot);
  } catch (error) {
    res.status(500).json({ message: "Failed to update chatbot", error });
  }
};

export const DeleteChatbot = async (req, res) => {
  try {
    const { botId } = req.params;
    const deletedBot = await Chatbot.findByIdAndDelete(botId);
    if (!deletedBot) return res.status(404).json({ message: "Chatbot not found" });
    res.json({ message: "Chatbot deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete chatbot", error });
  }
};