import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "../styles/ChatboChat.scss"

interface Message {
  sender: "user" | "bot";
  text: string;
}

export default function ChatbotChat() {
  const { botId } = useParams<{ botId: string }>();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    const res = await axios.post<{ reply: string }>(
      `http://localhost:8000/api/chatbots/${botId}/message`,
      { message: input }
    );

    setMessages([...newMessages, { sender: "bot", text: res.data.reply }]);
  };

  return (
    <div className="chat">
      <button onClick={() => navigate("/my-bots")}>⬅ Back</button>
      <h2>Chat with your Bot 🤖</h2>
      <div className="chat__window">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat__input">
        <input
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
