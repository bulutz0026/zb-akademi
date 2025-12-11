import React, { useState } from "react";
import { FaUser, FaChartBar, FaExclamationTriangle, FaRedo } from "react-icons/fa";
import "../styles/studentReportPanel.css";

const dummyStudents = [
  { id: 1, name: "Ali", last15Days: 5, opened: 3, viewed: 2 },
  { id: 2, name: "Ayşe", last15Days: 7, opened: 7, viewed: 7 },
  { id: 3, name: "Mehmet", last15Days: 2, opened: 1, viewed: 1 },
  { id: 4, name: "Zeynep", last15Days: 0, opened: 0, viewed: 0 },
  { id: 5, name: "Hasan", last15Days: 4, opened: 2, viewed: 2 },
  { id: 6, name: "Elif", last15Days: 6, opened: 5, viewed: 5 },
];

export default function StudentReportPanel() {
  const [activeView, setActiveView] = useState("personal");

  return (
    <div className="student-report-panel">
      <h2>Öğrenci Rapor Merkezi</h2>
      <p>Öğrenci raporları, istatistikler ve sistem yönetimi tek panelde.</p>

      <div className="buttons-column">
        <button
          className={activeView === "personal" ? "active" : ""}
          onClick={() => setActiveView("personal")}
        >
          <FaUser /> Kişisel Rapor
        </button>

        <button
          className={activeView === "general" ? "active" : ""}
          onClick={() => setActiveView("general")}
        >
          <FaChartBar /> Genel Analiz
        </button>

        <button
          className={activeView === "total" ? "active" : ""}
          onClick={() => setActiveView("total")}
        >
          <FaExclamationTriangle /> Toplam Uyarı
        </button>

        <button
          onClick={() => setActiveView("reset")}
        >
          <FaRedo /> Sıfırla
        </button>
      </div>

      <div className="report-content">
        {activeView === "personal" && (
          <div className="personal-view">
            {dummyStudents.map((s) => (
              <div key={s.id} className="student-card">
                <h4>{s.name}</h4>
                <p>Son 15 gün rapor: {s.last15Days}</p>
                <p>Açılan: {s.opened}</p>
                <p>Görüntülenen: {s.viewed}</p>
              </div>
            ))}
          </div>
        )}

        {activeView === "general" && (
          <div className="general-view">
            <h4>En Çok Rapor Alan 5 Öğrenci</h4>
            {dummyStudents
              .sort((a, b) => b.last15Days - a.last15Days)
              .slice(0, 5)
              .map((s) => (
                <div key={s.id} className="student-card">{s.name}: {s.last15Days}</div>
              ))}
            <h4>En Az Rapor Alan 5 Öğrenci</h4>
            {dummyStudents
              .sort((a, b) => a.last15Days - b.last15Days)
              .slice(0, 5)
              .map((s) => (
                <div key={s.id + 100} className="student-card">{s.name}: {s.last15Days}</div>
              ))}
          </div>
        )}

        {activeView === "total" && (
          <div className="total-view">
            <h4>Son 15 günde toplam uyarı: {dummyStudents.reduce((acc, s) => acc + s.last15Days, 0)}</h4>
          </div>
        )}

        {activeView === "reset" && (
          <div className="reset-card">
            <h3>Veriler sıfırlandı!</h3>
          </div>
        )}
      </div>
    </div>
  );
}
