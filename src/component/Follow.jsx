

import ActivityReport from "./ActivityReport";
import ProductTable from "./ProductTable";
import TaskPanel from "./TaskPanel";

export default function Follow() {
  return (
    <>


      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 }}>
        {/* <ProductTable/> */}
        {/* <ActivityReport /> */}
        <TaskPanel />
       
      </div>
    </>
  );
}