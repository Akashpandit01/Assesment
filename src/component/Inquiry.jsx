import CustomerDetails from "./customerDetails";
import "./InquiryPage.css";
import StageTabs from "./layout/StageTabs";
import ProductTable from "./ProductTable";
import TaskPanel from "./TaskPanel";

export default function InquiryPage() {
  return (
    <div className="page-wrap">
    
      <CustomerDetails />

      <div className="content-grid">
        <ProductTable />
        <TaskPanel />
      </div>

      <div className="footer-actions">
       
        <div>
          <button className="btn secondary">Previous</button>
          <button className="btn primary">Submit & Next</button>
        </div>
      </div>
    </div>
  );
}


