import React, { useEffect, useState } from "react";
import "../styles/studentReportPanel.css";

export default function StudentReportPanel() {
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState("personal");
  const [loading, setLoading] = useState(true);
  const [refreshMsg, setRefreshMsg] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setRefreshMsg("");
    try {
      const res = await fetch("/student_data.json");
      const data = await res.json();
      setStudents(data?.students ?? []);
    } catch (err) {
      setStudents([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefresh = async () => {
    setRefreshMsg("🔄 Yenileniyor...");
    await fetchData();
    setRefreshMsg("✅ Veriler başarılı bir şekilde yenilendi!");
    setTimeout(() => setRefreshMsg(""), 3000);
  };

  const handleReset = async () => {
    try {
      setRefreshMsg("🧹 Sıfırlanıyor...");
      await fetch("http://localhost:3001/reset_student_data", { method: "POST" });
      await fetchData();
      setRefreshMsg("✅ Veriler sıfırlandı ve yenilendi!");
      setTimeout(() => setRefreshMsg(""), 3000);
    } catch (err) {
      setRefreshMsg("⚠️ Sıfırlama başarısız!");
    }
  };

  const totalReports = students.reduce(
    (acc, s) => acc + (s?.total_reports_last_n ?? 0),
    0
  );

  const totalOpens = students.reduce(
    (acc, s) => acc + (s?.opened_last_n ?? 0),
    0
  );

  const totalSolutions = students.reduce(
    (acc, s) => acc + (s?.solutions_last_n ?? 0),
    0
  );

  const top5Reports = [...students]
    .sort((a, b) => (b?.total_reports_last_n ?? 0) - (a?.total_reports_last_n ?? 0))
    .slice(0, 5);

  const bottom5Reports = [...students]
    .sort((a, b) => (a?.total_reports_last_n ?? 0) - (b?.total_reports_last_n ?? 0))
    .slice(0, 5);

  const safe = (v) => v ?? 0;

  return (
    <div className="report-container">
      <h2 className="report-title">📊 Öğrenci Performans Paneli</h2>

      <div className="tab-buttons">
        <button className={activeTab === "personal" ? "active" : ""} onClick={() => setActiveTab("personal")}>👤 Kişisel Performans</button>
        <button className={activeTab === "general" ? "active" : ""} onClick={() => setActiveTab("general")}>📌 Genel Performans</button>
        <button className={activeTab === "top" ? "active" : ""} onClick={() => setActiveTab("top")}>🏆 TOP 15 Gün</button>
        <button className={activeTab === "summary" ? "active" : ""} onClick={() => setActiveTab("summary")}>🧮 Tüm Komut Özeti</button>
        <button onClick={handleRefresh}>🔄 Yenile</button>
        <button className="reset-button" onClick={handleReset}>🧹 Sıfırla</button>
      </div>

      {refreshMsg && <p className="refresh-success">{refreshMsg}</p>}
      {loading && <div className="loading-text">🔄 Veriler yükleniyor...</div>}

      {/* PERSONAL */}
      {activeTab === "personal" && !loading && (
        <div className="section-card">
          <h3>👤 Kişisel Performans</h3>
          {(students ?? []).length === 0 ? (
            <p className="empty">⚠️ Veri bulunamadı.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ad Soyad</th>
                  <th>Rapor</th>
                  <th>Açma</th>
                  <th>Çözüm</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s,i) => (
                  <tr key={i}>
                    <td>{s?.name ?? "—"}</td>
                    <td>{safe(s?.total_reports_last_n)}</td>
                    <td>{safe(s?.opened_last_n)}</td>
                    <td>{safe(s?.solutions_last_n)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* GENERAL */}
      {activeTab === "general" && !loading && (
        <div className="section-card">
          <h3>📌 Genel Performans</h3>
          <div className="stats-box">
            <p>📄 Toplam Rapor: <b>{totalReports}</b></p>
            <p>👁️ Rapor Açma: <b>{totalOpens}</b></p>
            <p>💡 Çözüm Önerisi: <b>{totalSolutions}</b></p>
          </div>
        </div>
      )}

      {/* TOP */}
      {activeTab === "top" && !loading && (
        <div className="section-card">
          <h3>🏆 Son 15 Gün</h3>
          <div className="top-section">
            <div>
              <p className="top-title">En Çok Rapor Alan 5 Kişi</p>
              <table className="data-table">
                <thead>
                  <tr><th>Sıra</th><th>Ad Soyad</th><th>Rapor</th></tr>
                </thead>
                <tbody>
                  {top5Reports.map((s,i) => (
                    <tr key={i}><td>#{i+1}</td><td>{s?.name}</td><td>{safe(s?.total_reports_last_n)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <p className="top-title">En Az Rapor Alan 5 Kişi</p>
              <table className="data-table">
                <thead>
                  <tr><th>Sıra</th><th>Ad Soyad</th><th>Rapor</th></tr>
                </thead>
                <tbody>
                  {bottom5Reports.map((s,i) => (
                    <tr key={i}><td>#{i+1}</td><td>{s?.name}</td><td>{safe(s?.total_reports_last_n)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUMMARY */}
      {activeTab === "summary" && !loading && (
        <div className="section-card">
          <h3>🧮 Tüm Performans Özeti</h3>
          <ul className="summary-list">
            <li>📄 Toplam Rapor: <b>{totalReports}</b></li>
            <li>👁️ Rapor Açma: <b>{totalOpens}</b></li>
            <li>💡 Çözüm Önerisi: <b>{totalSolutions}</b></li>
            <li>📅 Kayıtlı Kullanıcı: <b>{students.length}</b></li>
          </ul>
        </div>
      )}
    </div>
  );
}
