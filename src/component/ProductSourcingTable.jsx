// src/component/ProductSourcingTable.jsx
import "./ProductSourcingTable.css";

const rows = [
  {
    id: 1,
    name: "Non-Contact Infrared Forehead Thermometer",
    procId: "PROC10",
    make: "Measuring Device",
    model: "MA02",
    qty: 10,
    price: "₹75,000.00",
    status: "done",
  },
  {
    id: 2,
    name: "RT-PCR Machine",
    procId: "PROC10",
    make: "Thermo Fisher",
    model: "QuantStudio 5",
    qty: 2,
    price: "₹14,52,000.00",
    status: "done",
  },
  {
    id: 3,
    name: "Digital ECG Machine",
    procId: "PROC10",
    make: "BPL Medical",
    model: "Cardiant 9108D",
    qty: 5,
    price: "₹544.00",
    status: "done",
  },
];

export default function ProductSourcingTable() {
  return (
    <div className="card">
      <div className="tabs">
        <button className="tab active">Product Details</button>
        <button className="tab">Product Sourcing Required</button>
        <button className="tab">Product Sourcing Not Required</button>
      </div>

      <table className="ps-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Proc ID</th>
            <th>Make</th>
            <th>Model</th>
            <th>Quantity</th>
            <th>Target Price</th>
            <th>Procurement Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.procId}</td>
              <td>{r.make}</td>
              <td>{r.model}</td>
              <td>{r.qty}</td>
              <td>{r.price}</td>
              <td>
                <span className={`status-pill ${r.status}`}>Mark as Done</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}