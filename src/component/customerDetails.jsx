// src/component/CustomerDetails.jsx
import "./CustomerDetails.css";
import { FaEdit, FaPlus } from "react-icons/fa";

export default function CustomerDetails() {
  return (
    <div className="customer-card">
      {/* Top links */}
      <div className="customer-links">
        {[
          "Customer Details",
          "Contact Person",
          "Contact Directory",
          "Consignee Details",
          "Consignee Directory",
          "Feedback form",
          "Complaint form",
        ].map((item) => (
          <div key={item} className="link-item">
            <span>{item}</span>
            <FaEdit />
          </div>
        ))}
      </div>

      {/* Info row */}
      <div className="customer-info">
        <span>Opportunity ID: 673273474</span>
        <span>Date: 11/09/2024</span>
        <span>Product Name: New RT PCR Machine</span>
        <span>Customer Name: Avneesh Kumar</span>
        <span>Buying Plan: 22/7/2025</span>
        <span>Customer Meeting Request: Yes</span>
      </div>

      {/* Action buttons */}
      <div className="customer-actions">
        <button className="outline-btn">Add Inquiry</button>
        <button className="outline-btn">Add Product</button>
        <button className="outline-btn">Product Directory</button>
        <button className="outline-btn">Change Owner</button>
        <button className="outline-btn">Remark</button>
        <button className="outline-btn">Key Opportunity</button>
        <button className="outline-btn">Currency Master</button>
        <button className="outline-btn">Add Follow Up</button>
        <button className="outline-btn primary">
          <FaPlus /> Add Reminder
        </button>
      </div>
    </div>
  );
}