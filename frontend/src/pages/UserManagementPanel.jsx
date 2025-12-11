import React, { useState } from "react";
import "../styles/userManagementPanel.css";

export default function UserManagementPanel({ users, setUsers }) {
  const [newUser, setNewUser] = useState({ username: "", role: "student", password: "" });

  const handleAddUser = () => {
    if (!newUser.username || !newUser.password) return;
    setUsers([...users, { ...newUser, id: Date.now() }]);
    setNewUser({ username: "", role: "student", password: "" });
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="user-management-container">
      <h2>👥 Kullanıcı Yönetimi</h2>

      <div className="add-user-card">
        <input
          type="text"
          placeholder="Kullanıcı Adı"
          value={newUser.username}
          onChange={e => setNewUser({ ...newUser, username: e.target.value })}
        />
        <input
          type="password"
          placeholder="Şifre"
          value={newUser.password}
          onChange={e => setNewUser({ ...newUser, password: e.target.value })}
        />
        <select
          value={newUser.role}
          onChange={e => setNewUser({ ...newUser, role: e.target.value })}
        >
          <option value="student">Öğrenci</option>
          <option value="admin">Admin</option>
        </select>
        <button onClick={handleAddUser}>➕ Kullanıcı Ekle</button>
      </div>

      <div className="users-list">
        {users.length === 0 ? (
          <p className="empty">⚠️ Kullanıcı bulunamadı.</p>
        ) : (
          users.map(user => (
            <div key={user.id} className="user-card">
              <div className="user-info">
                <p><b>{user.username}</b> ({user.role})</p>
              </div>
              <button className="delete-btn" onClick={() => handleDeleteUser(user.id)}>🗑️ Sil</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
