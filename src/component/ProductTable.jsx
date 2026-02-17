// src/component/ProductTable.jsx
import "./ProductTable.css";

export default function ProductTable() {
  return (
    <div className="card">
      <div className="tabs">
        <button className="tab active">Product Details</button>
        <button className="tab">Product Sourcing Required</button>
        <button className="tab">Product Sourcing Not Required</button>
      </div>

      <table className="product-table">
        <thead>
          <tr>
            <th>Sr.No</th>
            <th>Product Name</th>
            <th>Make</th>
            <th>Model</th>
            <th>Quality</th>
            <th>Target Price</th>
            <th>Select</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Non-Contact Infrared Forehead Thermometer</td>
            <td>Thermo Fisher Scientific</td>
            <td>MA02</td>
            <td>10</td>
            <td>₹75,000</td>
            <td><input type="checkbox" /></td>
          </tr>
          <tr>
            <td>2</td>
            <td>RT-PCR Machine</td>
            <td>Thermo Fisher</td>
            <td>QuantStudio 5</td>
            <td>2</td>
            <td>₹14,52,000</td>
            <td><input type="checkbox" /></td>
          </tr>
        </tbody>
      </table>

      <div className="table-footer">
        <button className="primary-btn">Create Procurement</button>
      </div>
    </div>
  );
}