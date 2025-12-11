import React from "react";
import "../styles/profilePanel.css";

export default function ProfilePanel({ user }) {
  return (
    <div className="section-card">
      <h3>👤 Profil Bilgileri</h3>
      <p>Kullanıcı Adı: <b>{user.username}</b></p>
      <p>Rol: <b>{user.role}</b></p>
    </div>
  );
}
