import React from "react";
import ModulePanel from "./ModulePanel";
import ProfilePanel from "./ProfilePanel";
import StudentReportPanel from "./StudentReportPanel";

export default function AdminPanel({ active, user }) {
  switch (active) {
    case "modules":
      return <ModulePanel />;

    case "profile":
      return <ProfilePanel user={user} />;

    case "report":
      return <StudentReportPanel />;

    default:
      return <ModulePanel />;
  }
}
