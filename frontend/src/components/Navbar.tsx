import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import "../styles/Navbar.scss";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand">
        🤖 Chatbot Builder
      </Link>
      <div className="navbar__actions">
        <SignedIn>
          <Link to="/builder">Create Bot</Link>
          <Link to="/my-bots">My Bots</Link>
          <UserButton afterSignOutUrl="/sign-in" />
        </SignedIn>
        <SignedOut>
          <SignInButton />
        </SignedOut>
      </div>
    </nav>
  );
};

export default Navbar;
