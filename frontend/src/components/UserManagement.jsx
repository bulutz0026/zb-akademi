import React from "react";
import "../styles/userManagement.css";

export default function UserManagement() {
  const mockUsers = [
    { username: "student1", role: "student" },
    { username: "student2", role: "student" },
    { username: "admin", role: "admin" }
  ];

  return (
    <div className="section-card">
      <h3>🛠 Kullanıcı Yönetimi</h3>
      <table className="data-table">
        <thead>
          <tr><th>Kullanıcı Adı</th><th>Rol</th></tr>
        </thead>
        <tbody>
          {mockUsers.map((u,i) => (
            <tr key={i}>
              <td>{u.username}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
