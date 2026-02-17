
import { NavLink } from "react-router-dom";

const stages = [
  { label: "Inquiry Received", path: "/" },
  { label: "Lead Acknowledgement", path: "/lead" },
  { label: "Product Sourcing", path: "/product" },
  { label: "Price Shared", path: "/price" },
  { label: "Quotation Shared", path: "/quotation" },
  { label: "Follow Up", path: "/follow" },
  { label: "Victory Stage", path: "/victory" },
];

export default function StageTabs() {
  return (
    <div style={{ display: "flex", gap: 10, padding: "10px 16px", background: "#fff" }}>
      {stages.map((s) => (
        <NavLink
          key={s.path}
          to={s.path}
          style={({ isActive }) => ({
            padding: "6px 12px",
            borderRadius: "20px",
            textDecoration: "none",
            fontSize: "12px",
            background: isActive ? "#1d4ed8" : "#e5e7eb",
            color: isActive ? "#fff" : "#111827",
          })}
        >
          {s.label}
        </NavLink>
      ))}
    </div>
  );
}