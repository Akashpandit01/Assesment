

import ActivityReport from "./ActivityReport";
import BTDetails from "./BTDetails";
import ProductTable from "./ProductTable";
import TaskPanel from "./TaskPanel";

export default function Quataion() {
  return (
    <>


      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 }}>
         <BTDetails/>
        {/* <ProductTable/> */}
        {/* <ActivityReport /> */}
        <TaskPanel />
       
      </div>
    </>
  );
}