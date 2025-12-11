import React, { useState } from "react";
import "../styles/login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>🔐 Giriş Yap</h2>
        <form onSubmit={handleSubmit}>
          <label>Kullanıcı Adı</label>
          <input
            type="text"
            placeholder="Kullanıcı adını gir..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Şifre</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Şifrenizi gir..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button type="submit">Giriş Yap</button>
        </form>
      </div>
    </div>
  );
}
