

import ActivityReport from "./ActivityReport";
import ProductSourcingTable from "./ProductSourcingTable";
import ProductTable from "./ProductTable";
import TaskPanel from "./TaskPanel";

export default function Product() {
  return (
    <>


      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 }}>
    <ProductSourcingTable/>
        {/* <ActivityReport /> */}
        <TaskPanel />
       
      </div>
    </>
  );
}