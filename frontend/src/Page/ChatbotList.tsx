import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/ChatbotList.scss";

interface Chatbot {
  _id: string;
  name: string;
  welcomeMessage: string;
}

export default function ChatbotList() {
  const { user } = useUser();
  const [bots, setBots] = useState<Chatbot[]>([]);

  useEffect(() => {
    if (user) {
      axios
        .get<Chatbot[]>(`http://localhost:8000/api/chatbots/${user.id}`)
        .then(res => setBots(res.data))
        .catch(() => setBots([]));
    }
  }, [user]);

  // Function to generate and copy embed script to clipboard
  const copyEmbedScript = (id: string) => {
    const code = `<script>
  window.botId = "${id}";
</script>
<script src="http://localhost:5173/widget.js"></script>`;

    navigator.clipboard.writeText(code);
    alert("✅ Embed script copied! Paste it into your website's HTML.");
  };

  return (
    <div className="bot-list">
      <h2>My Chatbots</h2>
      {bots.length === 0 ? (
        <p>No chatbots created yet.</p>
      ) : (
        <ul>
          {bots.map(bot => (
            <li key={bot._id}>
              <Link to={`/bot/${bot._id}`}>{bot.name}</Link> - {bot.welcomeMessage} &nbsp;
              <Link to={`/bot/${bot._id}/chat`}>Chat</Link> &nbsp;
              <button onClick={() => copyEmbedScript(bot._id)}>📋 Copy Embed Script</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
