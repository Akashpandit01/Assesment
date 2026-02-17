// src/component/TaskPanel.jsx
import "./TaskPanel.css";
import { FaPaperclip, FaDownload, FaTrash, FaRegEdit } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";

export default function TaskPanel() {
  return (
    <div className="task-panel">
      {/* Tabs */}
      <div className="task-tabs">
        <button className="task-tab active">Task Manager</button>
        <button className="task-tab">Chat View</button>
        <button className="task-tab">Chanakya</button>
        <button className="task-tab">Sarthii</button>
      </div>

      {/* Card */}
      <div className="task-card">
        <div className="task-row header-row">
          <div>
            <span className="label">Sales Person Name:</span>{" "}
            <span className="value">INT Vedant Sales</span>
          </div>

          <div className="icons">
            <input type="file"/>
            <FaPaperclip />
            <FaDownload />
            <FaTrash className="danger" />
          </div>
        </div>

        <div className="task-grid">
          <div className="field">
            <label>Order Value:</label>
            <div className="input-wrap">
              <input type="text" />
              <FaRegEdit />
            </div>
          </div>

          <div className="field">
            <label>Buying Plan:</label>
            <div className="input-wrap">
              <input type="text" />
              <MdDateRange />
            </div>
          </div>

          <div className="section-title">Purchase Decision Maker</div>

          <div className="field">
            <label>Name:</label>
            <div className="input-wrap">
              <input type="text" />
              <FaRegEdit />
            </div>
          </div>

          <div className="field">
            <label>Mobile Number:</label>
            <div className="input-wrap">
              <input type="text" />
              <FaRegEdit />
            </div>
          </div>

          <div className="field">
            <label>E - Mail:</label>
            <div className="input-wrap">
              <input type="email" />
              <FaRegEdit />
            </div>
          </div>

          <div className="field full">
            <label>Lead Acknowledgment Status:</label>
            <button className="lead-status-btn">Select Lead Status</button>
          </div>
        </div>
      </div>
    </div>
  );
}