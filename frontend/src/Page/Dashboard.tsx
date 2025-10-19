import { Link } from "react-router-dom";
import "../styles/Dashboard.scss";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Welcome to Chatbot Builder</h1>
      <p>Manage and create chatbots easily 🚀</p>
      <div className="dashboard__actions">
        <Link to="/builder"><button>Create New Chatbot</button></Link>
        <Link to="/my-bots"><button>My Chatbots</button></Link>
      </div>
    </div>
  );
}
