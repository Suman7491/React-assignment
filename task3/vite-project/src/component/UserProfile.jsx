import React from "react";

function UserProfile() {
  const user = {
    name: "Suman Das",
    role: "Frontend Developer",
    isOnline: true,
  };

  // Inline styles using JavaScript objects
  const containerStyle = {
    border: "1px solid #ccc",
    padding: "20px",
    width: "100%",
    borderRadius: "10px",
    fontFamily: "Arial",
  };

  const nameStyle = {
    color: "#2c3e50",
    fontSize: "22px",
  };

  // Dynamic className assignment
  const statusClass = user.isOnline ? "online" : "offline";

  return (
    <div style={containerStyle}>
      {/* Multi-line JSX with proper indentation */}

      <h2 style={nameStyle}>{user.name}</h2>

      {/* Embedded JavaScript expression using {} */}
      <p>Role: {user.role}</p>

      {/* Dynamic className assignment */}
      <p className={statusClass}>
        Status: {user.isOnline ? "Online" : "Offline"}
      </p>

      {/* HTML entities properly escaped */}
      <p>Copyright © 2026 UserProfile App™</p>
    </div>
  );
}

export default UserProfile;
