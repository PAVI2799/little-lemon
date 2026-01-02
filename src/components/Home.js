import React from "react";
import { Link } from "react-router-dom";
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";

function Home() {
  return (
    <div className="home">
      <h1>Little Lemon Restaurant</h1>
      <p className="subtitle">
        Fresh Mediterranean flavors served with love
      </p>

      <div className="hero-images">
        <img src={hero1} alt="Food 1" />
        <img src={hero2} alt="Food 2" />
        <img src={hero3} alt="Food 3" />
      </div>

      <Link to="/reserve">
        <button className="reserve-btn">Reserve a Table</button>
      </Link>
    </div>
  );
}

export default Home;