
import "./BTDetails.css";
import { FaRegEdit, FaPaperclip, FaDownload, FaTrash } from "react-icons/fa";

export default function BTDetails() {
  return (
    <div className="bt-card">
      <h4 className="bt-title">BT Details:</h4>

      <div className="bt-row">
        <span><b>BT ID:</b> 56</span>
        <span><b>Opportunity Details:</b> 673273474</span>
        <span><b>Opportunity Date:</b> 11/09/2025</span>
      </div>

      <h5 className="bt-subtitle">Inquiry Details:</h5>
      <div className="bt-row">
        <span><b>Customer Name:</b> Avneesh Kumar</span>
        <span><b>PI Number:</b> PI/2025-26/2036</span>
      </div>

      <h5 className="bt-subtitle">Logistics Instructions:</h5>

      <div className="bt-grid">
        <div className="field">
          <label>Shipping Liability:</label>
          <select>
            <option>Sabar Bank</option>
            <option>Customer</option>
            <option>Company</option>
          </select>
        </div>

        <div className="field">
          <label>Cold Chain:</label>
          <select>
            <option>No</option>
            <option>Yes</option>
          </select>
        </div>

        <div className="field">
          <label>Zip Code:</label>
          <div className="input-wrap">
            <input defaultValue="400001" />
            <FaRegEdit />
          </div>
        </div>

        <div className="field">
          <label>Freight Cost:</label>
          <div className="input-wrap">
            <input defaultValue="$350" />
            <FaRegEdit />
          </div>
        </div>

        <div className="field">
          <label>Shipping Mode:</label>
          <select>
            <option>Air</option>
            <option>Sea</option>
            <option>Road</option>
          </select>
        </div>

        <div className="field">
          <label>INCO Term:</label>
          <select>
            <option>FOB</option>
            <option>CIF</option>
            <option>EXW</option>
          </select>
        </div>

        <div className="field">
          <label>Final Destination:</label>
          <div className="input-wrap">
            <input defaultValue="Dubai" />
            <FaRegEdit />
          </div>
        </div>

        <div className="field">
          <label>Port of Unloading:</label>
          <div className="input-wrap">
            <input defaultValue="Dubai" />
            <FaRegEdit />
          </div>
        </div>

        <div className="field file-field">
          <label>Choose File</label>
          <div className="file-icons">
            <FaPaperclip />
            <FaDownload />
            <FaTrash className="danger" />
          </div>
        </div>
      </div>
    </div>
  );
}