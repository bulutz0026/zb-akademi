import React from "react";
import Sidebar from "./components/Sidebar";
import StudentPanel from "./components/StudentPanel";
import ModulePanel from "./components/ModulePanel";
import ProfilePanel from "./components/ProfilePanel";
import "./styles/dashboard.css";

export default function Dashboard({ user, setUser, studentActivities, stopActivity }) {
  const [page, setPage] = React.useState("home");

  const handleLogout = () => {
    if (user.role === "student") stopActivity(user.id);
    setUser(null);
  };

  return (
    <div className="dash-container">
      <Sidebar setPage={setPage} user={user} handleLogout={handleLogout} />

      <div className="dash-main">
        {page === "students" && user.role === "admin" && (
          <StudentPanel studentActivities={studentActivities} />
        )}

        {page === "modules" && <ModulePanel />}
        {page === "profile" && <ProfilePanel user={user} />}
        {page === "home" && <h2>Hoş geldin {user.name} 👋</h2>}
      </div>
    </div>
  );
}
