import React from "react";
import "../styles/sidebar.css";

export default function Sidebar({ sections, setActiveSection, setUser }) {
  return (
    <div className="sidebar">
      <h2>📺 ZB Akademi</h2>
      <ul>
        {sections.map(sec => (
          <li key={sec} onClick={() => setActiveSection(sec)}>
            {sec === "modules" ? "📚 Modüller" : 
             sec === "profile" ? "👤 Profil" : 
             sec === "userManagement" ? "🛠 Kullanıcı Yönetimi" :
             sec === "studentReport" ? "📊 Öğrenci Raporları" : sec}
          </li>
        ))}
      </ul>
      <button className="logout-btn" onClick={() => setUser(null)}>🚪 Çıkış Yap</button>
    </div>
  );
}
