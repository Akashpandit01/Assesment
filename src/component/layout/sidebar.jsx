
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">IDMIS Pro</h2>

      <ul className="sidebar-menu">
        <li className="active">Dashboard</li>
        <li>Activity Login</li>
        <li>Project Navigator</li>
        <li>Inphl Mindmap</li>
        <li>Human Resource</li>
        <li>Sales</li>
        <li>Purchase</li>
        <li>Accounts</li>
        <li>WMS</li>
        <li>Smart View</li>
        <li>Record Management</li>
        <li>Master</li>
      </ul>
    </aside>
  );
}