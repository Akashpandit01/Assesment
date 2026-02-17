
import LeadStatus from "./LeadStatus";
import ActivityReport from "./ActivityReport";
import TaskPanel from "./TaskPanel";

export default function Lead() {
  return (
    <>
      <LeadStatus />

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 }}>
        <ActivityReport />

        <TaskPanel />
      </div>
    </>
  );
}