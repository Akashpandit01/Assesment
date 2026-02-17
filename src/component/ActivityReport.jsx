
import "./ActivityReport.css";

const data = [
  { id: 1, date: "16/07/2025", status: "Qualified", reason: "Decision Maker Is Engaged" },
  { id: 2, date: "13/07/2025", status: "Clarity Pending", reason: "Waiting for Internal Approval Or Technical Team Response" },
  { id: 3, date: "09/07/2025", status: "Disqualified", reason: "Requirement Doesn't Match Product Range" },
  { id: 4, date: "07/07/2025", status: "Qualified", reason: "Positive Response To Proposal Or Demo" },
];

export default function ActivityReport() {
  return (
    <div className="card">
      <h4>Activity Report</h4>

      <table className="activity-table">
        <thead>
          <tr>
            <th>Sr.No</th>
            <th>Date</th>
            <th>Status</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.date}</td>
              <td className={`status ${row.status.toLowerCase().replace(" ", "-")}`}>
                {row.status}
              </td>
              <td>{row.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="table-actions">
        <button className="secondary-btn">Previous</button>
        <button className="primary-btn">Submit & Next</button>
      </div>
    </div>
  );
}