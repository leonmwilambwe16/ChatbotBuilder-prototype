import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";


interface Chatbot {
  _id: string;
  name: string;
  welcomeMessage: string;
  knowledgeBase: string[];
}

export default function ChatbotDetail() {
  const { botId } = useParams<{ botId: string }>();
  const navigate = useNavigate();
  const [bot, setBot] = useState<Chatbot | null>(null);
  const [newKBEntry, setNewKBEntry] = useState("");

  useEffect(() => {
    axios.get<Chatbot>(`http://localhost:8000/api/chatbots/bot/${botId}`)
      .then(res => setBot(res.data));
  }, [botId]);

  const handleUpdate = async () => {
    if (bot) {
      await axios.put(`http://localhost:8000/api/chatbots/${bot._id}`, bot);
      alert("✅ Bot updated!");
    }
  };

  const handleDelete = async () => {
    if (bot && confirm("Are you sure?")) {
      await axios.delete(`http://localhost:8000/api/chatbots/${bot._id}`);
      navigate("/my-bots");
    }
  };

  const addKBEntry = () => {
    if (newKBEntry.trim() && bot) {
      setBot({ ...bot, knowledgeBase: [...bot.knowledgeBase, newKBEntry] });
      setNewKBEntry("");
    }
  };

  const removeKBEntry = (index: number) => {
    if (bot) {
      const updatedKB = bot.knowledgeBase.filter((_, i) => i !== index);
      setBot({ ...bot, knowledgeBase: updatedKB });
    }
  };

  if (!bot) return <p>Loading...</p>;

  return (
    <div className="bot-detail">
      <button onClick={() => navigate("/my-bots")}>⬅ Back</button>
      <h2>Edit Chatbot</h2>
      <input value={bot.name} onChange={(e) => setBot({ ...bot, name: e.target.value })} />
      <input value={bot.welcomeMessage} onChange={(e) => setBot({ ...bot, welcomeMessage: e.target.value })} />

      <h3>Knowledge Base</h3>
      <ul>
        {bot.knowledgeBase.map((item, i) => (
          <li key={i}>{item} <button onClick={() => removeKBEntry(i)}>❌</button></li>
        ))}
      </ul>
      <div>
        <input
          placeholder="Add new knowledge"
          value={newKBEntry}
          onChange={(e) => setNewKBEntry(e.target.value)}
        />
        <button onClick={addKBEntry}>Add</button>
      </div>

      <button onClick={handleUpdate}>💾 Save</button>
      <button onClick={handleDelete} className="danger">🗑 Delete</button>
    </div>
  );
}
