import { ClerkProvider, SignedIn, SignedOut, SignIn, SignUp } from "@clerk/clerk-react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./Page/Dashboard";
import ChatbotBuilder from "./Page/ChatbotBuilder";
import ChatbotList from "./Page/ChatbotList";
import ChatbotChat from "./Page/ChatbotChat";
import ChatbotEmbed from "./Page/ChatbotEmbed";

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function App() {
  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/sign-in/*" element={<SignIn routing="path" path="/sign-in" />} />
          <Route path="/sign-up/*" element={<SignUp routing="path" path="/sign-up" />} />

          <Route path="/" element={<SignedIn><Dashboard /></SignedIn>} />
          <Route path="/builder" element={<SignedIn><ChatbotBuilder /></SignedIn>} />
          <Route path="/my-bots" element={<SignedIn><ChatbotList /></SignedIn>} />
          <Route path="/bot/:botId/chat" element={<ChatbotChat />} />

          {/* Embed for external sites */}
          <Route path="/embed/bot/:botId" element={<ChatbotEmbed />} />

          <Route path="*" element={<SignedOut><Navigate to="/sign-in" /></SignedOut>} />
        </Routes>
      </Router>
    </ClerkProvider>
  );
}

export default App;
