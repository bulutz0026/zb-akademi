import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

export default function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (username, password) => {
    // Demo kullanıcılar
    const users = [
      { username: "admin", password: "admin123", role: "admin" },
      { username: "student1", password: "student123", role: "student" },
      { username: "student2", password: "student123", role: "student" }
    ];

    const found = users.find(u => u.username === username && u.password === password);
    if (found) setUser(found);
    else alert("Kullanıcı adı veya şifre hatalı!");
  };

  return (
    <>
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard user={user} />
      )}
    </>
  );
}
