import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ChatWidget({ botId }: { botId: string }) {
  const [messages, setMessages] = useState<{sender: string, text: string}[]>([]);
  const [input, setInput] = useState('');
  const [bot, setBot] = useState<any>(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/chatbots/bot/${botId}`).then(res => {
      setBot(res.data);
      setMessages([{ sender: 'bot', text: res.data.welcomeMessage }]);
    });
  }, [botId]);

  const handleSend = async () => {
    const userMessage = { sender: 'user', text: input };
    setMessages([...messages, userMessage]);
    // Optionally call OpenAI or custom logic here
    setMessages(prev => [...prev, { sender: 'bot', text: 'This is a bot response.' }]);
    setInput('');
  };

  return (
    <div>
      {messages.map((m, i) => <div key={i}><strong>{m.sender}:</strong> {m.text}</div>)}
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}
