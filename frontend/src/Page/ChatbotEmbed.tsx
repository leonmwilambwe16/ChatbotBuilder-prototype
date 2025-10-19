import { useEffect } from "react";
import ChatbotChat from "../Page/ChatbotChat";

export default function ChatbotEmbed() {
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflow = "hidden";
  }, []);

  return (
    <div className="embed-container">
      <ChatbotChat/>
    </div>
  );
}


