import React from "react";
import "../styles/navbar.css";

export default function Navbar({ user }) {
  return (
    <div className="navbar">
      <h3>Hoşgeldin, {user.username}</h3>
    </div>
  );
}
