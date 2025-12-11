import React, { useState } from "react";
import "./styles/login.css";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "123") {
      setUser({ username: "Admin", role: "admin" }); // 🔥 ÇALIŞIYOR
    } else if (username === "student" && password === "123") {
      setUser({ username: "Student", role: "student" });
    } else {
      alert("Hatalı giriş");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>ZB Akademi</h2>
        <input
          type="text"
          placeholder="Kullanıcı Adı"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Giriş Yap</button>
      </div>
    </div>
  );
}
