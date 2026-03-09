import React from "react";

function Dashboard() {
  const dashboardStyle = {
    padding: "20px",
    fontFamily: "Arial",
    border: "1px solid #ddd",
    width: "100%",
    borderRadius: "5px",
  };

  const buttonStyle = {
    padding: "10px 15px",
    marginTop: "10px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
  };

  return (
    <div style={dashboardStyle}>
      {/* JSX Comment explaining dashboard title */}
      <h1>Dashboard</h1>

      {/* Proper attribute naming (htmlFor instead of for) */}
      <label htmlFor="searchInput">Search User</label>

      {/* Self-closing tag */}
      <input id="searchInput" type="text" placeholder="Search..." />

      <br />

      {/* Boolean attribute (disabled) */}
      <button style={buttonStyle} disabled>
        Submit
      </button>

      {/* Accessibility using aria-* attributes */}
      <button
        style={buttonStyle}
        aria-label="Refresh Dashboard Data"
        aria-live="polite"
      >
        Refresh
      </button>
    </div>
  );
}

export default Dashboard;
