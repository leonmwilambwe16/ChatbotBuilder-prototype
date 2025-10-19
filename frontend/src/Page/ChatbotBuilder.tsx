import { useUser } from "@clerk/clerk-react";
import { useState } from "react";
import axios from "axios";
import "../styles/Chatbotbuilder.scss";

export default function ChatbotBuilder() {
  const { user } = useUser();
  const [name, setName] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");

  const handleCreate = async () => {
    if (!user) return;
    await axios.post("http://localhost:8000/api/chatbots", {
      userId: user.id,
      name,
      welcomeMessage,
      knowledgeBase: []
    });
    alert("✅ Chatbot created!");
    setName("");
    setWelcomeMessage("");
  };

  return (
    <div className="builder">
      <h2>Create a new chatbot</h2>
      <div className="builder__form">
        <input
          placeholder="Bot name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Welcome message"
          value={welcomeMessage}
          onChange={(e) => setWelcomeMessage(e.target.value)}
        />
        <button onClick={handleCreate}>Create Bot</button>
      </div>
    </div>
  );
}
