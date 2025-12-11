import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/topicCodeManager.css";

export default function TopicCodeManager() {
  const [codes, setCodes] = useState([]);
  const [form, setForm] = useState({ code: "", link: "" });

  const API = "http://localhost:4000/api/topic-codes";

  const loadCodes = async () => {
    try {
      const res = await axios.get(API);
      setCodes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const saveCode = async () => {
    if (!form.code || !form.link) return alert("Kod ve link gir!");
    try {
      await axios.post(API, form);
      setForm({ code: "", link: "" });
      loadCodes();
    } catch (err) {
      alert("Hata: " + err.message);
    }
  };

  const deleteCode = async (code) => {
    if (!window.confirm("Silmek istediğine emin misin?")) return;
    try {
      await axios.delete(`${API}/${code}`);
      loadCodes();
    } catch (err) {
      alert("Silinemedi.");
    }
  };

  useEffect(() => {
    loadCodes();
  }, []);

  return (
    <div className="topic-code-container">
      <h2>🔗 Konu & Link Yönetimi</h2>

      {/* EKLEME ALANI */}
      <div className="add-box">
        <input
          type="text"
          placeholder="Konu Kodu (Ör: K1)"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />
        <input
          type="text"
          placeholder="Link (Ör: https://...)"
          value={form.link}
          onChange={(e) => setForm({ ...form, link: e.target.value })}
        />
        <button onClick={saveCode}>💾 Kaydet</button>
      </div>

      <div className="codes-list">
        {codes.map((item) => (
          <div key={item.id} className="code-card">
            <div>
              <span className="code-label">{item.code}</span>
              <span className="code-link">{item.link}</span>
            </div>
            <button
              className="delete-btn"
              onClick={() => deleteCode(item.code)}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
