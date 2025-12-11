import React, { useState } from "react";
import axios from "axios";
import "../styles/modulesPanel.css";

export default function ModulesPanel({ userRole, user }) {
  const safeUser = user || { username: "unknown" }; // ❗ Güvenli kullanıcı

  const [modules, setModules] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [newModuleName, setNewModuleName] = useState("");
  const [newTopic, setNewTopic] = useState({ name: "", description: "", file: null });
  const [previewTopic, setPreviewTopic] = useState(null);

  const filteredModules = modules.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --------------------------
  // LOG GÖNDERME
  // --------------------------
  const sendLog = (logData) => {
    axios.post("http://localhost:4000/api/logs", logData)
      .then(() => console.log("Log gönderildi:", logData.type))
      .catch(err => console.error("Log gönderme hatası:", err));
  };

  // --------------------------
  // MODÜL EKLEME
  // --------------------------
  const handleAddModule = () => {
    if (!newModuleName) return;

    const newModule = { name: newModuleName, topics: [] };
    setModules([...modules, newModule]);

    sendLog({
      type: "module_add",
      student: safeUser.username, // ❗ Artık asla hata vermez
      module: newModuleName,
    });

    setNewModuleName("");
  };

  // --------------------------
  // KONU EKLEME
  // --------------------------
  const handleAddTopic = (moduleIndex) => {
    if (!newTopic.name || !newTopic.description || !newTopic.file) return;

    const updatedModules = [...modules];
    updatedModules[moduleIndex].topics.push({ ...newTopic });
    setModules(updatedModules);

    sendLog({
      type: "topic_add",
      student: safeUser.username, // ❗ güvenli kullanıcı
      module: updatedModules[moduleIndex].name,
      topic: newTopic.name,
    });

    setNewTopic({ name: "", description: "", file: null });
  };

  // --------------------------
  // MODÜL AÇMA
  // --------------------------
  const handleOpenModule = (moduleName) => {
    sendLog({
      type: "module_open",
      student: safeUser.username,
      module: moduleName,
    });
  };

  // --------------------------
  // KONU AÇMA
  // --------------------------
  const handleOpenTopic = (moduleName, topic) => {
    sendLog({
      type: "topic_open",
      student: safeUser.username,
      module: moduleName,
      topic: topic.name,
    });

    setPreviewTopic(topic);
  };

  // --------------------------
  // KONU KAPATMA
  // --------------------------
  const handleCloseTopic = (topic) => {
    sendLog({
      type: "topic_close",
      student: safeUser.username,
      module: topic.moduleName || "unknown",
      topic: topic.name,
    });

    setPreviewTopic(null);
  };

  return (
    <div className="modules-container">
      <h2>📚 Modüller Paneli</h2>

      <div className="search-add">
        <input
          type="text"
          placeholder="🔍 Modül ara..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        {userRole === "admin" && (
          <div className="add-module">
            <input
              type="text"
              placeholder="Yeni modül ismi..."
              value={newModuleName}
              onChange={e => setNewModuleName(e.target.value)}
            />
            <button onClick={handleAddModule}>➕ Modül Ekle</button>
          </div>
        )}
      </div>

      {filteredModules.map((module, mi) => (
        <div
          className="module-card"
          key={mi}
          onClick={() => handleOpenModule(module.name)}
        >
          <h3>{module.name}</h3>

          {userRole === "admin" && (
            <div className="add-topic">
              <input
                type="text"
                placeholder="Konu ismi..."
                value={newTopic.name}
                onChange={e => setNewTopic({ ...newTopic, name: e.target.value })}
              />
              <textarea
                placeholder="Konu açıklaması..."
                value={newTopic.description}
                onChange={e => setNewTopic({ ...newTopic, description: e.target.value })}
              />
              <input
                type="file"
                onChange={e => setNewTopic({ ...newTopic, file: e.target.files[0] })}
              />
              <button onClick={() => handleAddTopic(mi)}>➕ Konu Ekle</button>
            </div>
          )}

          <div className="topics-list">
            {module.topics.map((topic, ti) => (
              <div
                key={ti}
                className="topic-card"
                onClick={() => handleOpenTopic(module.name, topic)}
              >
                {topic.name}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* --------------------------
          PREVIEW MODAL
      --------------------------- */}
      {previewTopic && (
        <div className="preview-modal" onClick={() => handleCloseTopic(previewTopic)}>
          <div className="preview-content" onClick={e => e.stopPropagation()}>
            <div className="preview-left">
              {previewTopic.file && previewTopic.file.type.includes("image") && (
                <img src={URL.createObjectURL(previewTopic.file)} alt={previewTopic.name} />
              )}

              {previewTopic.file && previewTopic.file.type.includes("pdf") && (
                <iframe
                  src={URL.createObjectURL(previewTopic.file)}
                  title={previewTopic.name}
                  width="100%"
                  height="100%"
                />
              )}
            </div>

            <div className="preview-right">
              <h2>{previewTopic.name}</h2>
              <p>{previewTopic.description}</p>
              <button onClick={() => handleCloseTopic(previewTopic)}>✖ Kapat</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
