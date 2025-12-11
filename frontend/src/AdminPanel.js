// src/AdminPanel.js
import React, { useState } from "react";

const AdminPanel = () => {
  const [moduleName, setModuleName] = useState("");
  const [contentName, setContentName] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Şimdilik sadece konsola yazıyoruz
    console.log("Kaydediliyor:", {
      moduleName,
      contentName,
      description,
      imageFile,
    });

    alert("Geçici olarak konsola kaydedildi! Backend bağlanınca gerçek kayıt olacak.");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-purple-500">
        Admin Paneli
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-2xl"
      >
        <label className="block mb-4">
          <span className="text-lg">Modül Adı:</span>
          <input
            type="text"
            className="w-full p-2 mt-1 rounded bg-gray-700"
            value={moduleName}
            onChange={(e) => setModuleName(e.target.value)}
            required
          />
        </label>

        <label className="block mb-4">
          <span className="text-lg">Konu Adı:</span>
          <input
            type="text"
            className="w-full p-2 mt-1 rounded bg-gray-700"
            value={contentName}
            onChange={(e) => setContentName(e.target.value)}
            required
          />
        </label>

        <label className="block mb-4">
          <span className="text-lg">Açıklama:</span>
          <textarea
            className="w-full p-3 mt-1 rounded bg-gray-700"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </label>

        <label className="block mb-6">
          <span className="text-lg">Fotoğraf (Opsiyonel):</span>
          <input
            type="file"
            className="w-full mt-2"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
          />
        </label>

        <button
          type="submit"
          className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 px-6 py-3 rounded-lg font-bold shadow-xl hover:scale-105 transition"
        >
          Kaydet
        </button>
      </form>
    </div>
  );
};

export default AdminPanel;
