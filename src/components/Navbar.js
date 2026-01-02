import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>

      <img src={logo} alt="Little Lemon Logo" className="logo" />

      <Link to="/reserve">Reserve</Link>
    </nav>
  );
}

export default Navbar;