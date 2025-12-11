import React from "react";
import ModulePanel from "./ModulePanel";
import ProfilePanel from "./ProfilePanel";

export default function StudentPanel({ active, user }) {
  switch (active) {
    case "modules":
      return <ModulePanel />;

    case "profile":
      return <ProfilePanel user={user} />;

    default:
      return <ModulePanel />;
  }
}
