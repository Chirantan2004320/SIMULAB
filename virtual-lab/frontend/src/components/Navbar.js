import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          VirtualLabs
        </Link>
      </div>

      <div className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/labs">Labs</Link>
        <Link to="/login">Login</Link>
        <Link to="/register" className="nav-btn">Register</Link>
      </div>
    </nav>
  );
};

export default Navbar;
