// src/component/inquiry/InquiryPage.jsx
// src/component/layout/Topbar.jsx
export default function Topbar() {
  return (
    <div style={styles.topbar}>
    
      <h3 style={styles.title}>Welcome to IDMIS Pro</h3>

    
      <input
        type="text"
        placeholder="Search..."
        style={styles.search}
      />

      <div style={styles.right}>
        <span style={styles.icon}>🔔</span>
        <span style={styles.icon}>⚙️</span>
        <div style={styles.avatar}>A</div>
      </div>
    </div>
  );
}

const styles = {
  topbar: {
    height: "60px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 16px",
    borderBottom: "1px solid #e5e7eb",
  },
  title: {
    margin: 0,
    fontWeight: 600,
    fontSize: "16px",
    color: "#1f2933",
  },
  search: {
    width: "300px",
    padding: "6px 10px",
    borderRadius: "20px",
    border: "1px solid #e5e7eb",
    outline: "none",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  icon: {
    fontSize: "18px",
    cursor: "pointer",
  },
  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    cursor: "pointer",
  },
};