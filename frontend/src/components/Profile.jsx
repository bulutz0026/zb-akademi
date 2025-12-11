// src/components/Profile.jsx
import React from "react";
import "../styles/profile.css";

export default function Profile({ user }) {
  return (
    <div className="profile-box">
      <h2>👤 Profil</h2>
      <p>Kullanıcı: <b>{user.username}</b></p>
      <p>Rol: <b>{user.role}</b></p>
    </div>
  );
}
