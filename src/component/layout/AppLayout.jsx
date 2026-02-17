// src/component/layout/AppLayout.jsx
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";

import StageTabs from "./StageTabs";
import Topbar from "./Topbar";

export default function AppLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, background: "#f5f7fb" }}>
        <Topbar />
        <StageTabs />

        <div style={{ padding: "16px" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}