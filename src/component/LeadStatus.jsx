// src/component/LeadStatus.jsx
import { useState } from "react";
import "./LeadStatus.css";

export default function LeadStatus() {
  const [active, setActive] = useState("Qualified Lead");

  const statuses = ["Qualified Lead", "Clarity Pending", "Disqualified Lead"];

  return (
    <div className="lead-status">
      {statuses.map((s) => (
        <button
          key={s}
          className={`status-pill ${active === s ? "active" : ""}`}
          onClick={() => setActive(s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}