import React, { useState } from "react";
import StudentReportPanel from "./StudentReportPanel";
import ModulesPanel from "./ModulesPanel";
import UserManagementPanel from "./UserManagementPanel";
import TopicCodeManager from "./TopicCodeManager"; // ✅ DOĞRU IMPORT
import "../styles/dashboard.css";

export default function Dashboard({ user }) {
  const [users, setUsers] = useState([
    { id: 1, username: "admin", role: "admin", password: "admin123" },
    { id: 2, username: "student", role: "student", password: "student123" }
  ]);

  // Admin ise studentReport açılır, öğrenci ise modules
  const [activeTab, setActiveTab] = useState(
    user.role === "admin" ? "studentReport" : "modules"
  );

  // TABLAR (admin için 4 sekme + yeni Konu & Link Yönetimi)
  const tabs =
    user.role === "admin"
      ? [
          { key: "modules", label: "📚 Modüller" },
          { key: "studentReport", label: "📊 Öğrenci Raporları" },
          { key: "userManagement", label: "👥 Kullanıcı Yönetimi" },
          { key: "topicCodes", label: "🔗 Konu & Link Yönetimi" }, // ✅ yeni sekme
          { key: "profile", label: "👤 Profil" }
        ]
      : [
          { key: "modules", label: "📚 Modüller" },
          { key: "profile", label: "👤 Profil" }
        ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={activeTab === tab.key ? "active" : ""}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="dashboard-content">
        {activeTab === "modules" && <ModulesPanel userRole={user.role} />}

        {activeTab === "studentReport" && user.role === "admin" && (
          <StudentReportPanel />
        )}

        {activeTab === "userManagement" && user.role === "admin" && (
          <UserManagementPanel users={users} setUsers={setUsers} />
        )}

        {activeTab === "topicCodes" && user.role === "admin" && (
          <TopicCodeManager /> // ✅ yeni panel
        )}

        {activeTab === "profile" && (
          <div className="profile-section">
            <h2>👤 Profil Bilgileri</h2>
            <p>Kullanıcı Adı: {user.username}</p>
            <p>Rol: {user.role}</p>
          </div>
        )}
      </div>
    </div>
  );
}
