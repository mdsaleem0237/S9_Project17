import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-page">

      <div className="floating-circle d1"></div>
      <div className="floating-circle d2"></div>
      <div className="floating-circle d3"></div>

      <div className="dashboard-container">

        <h1 className="dashboard-title">Welcome to Dashboard</h1>

        <div className="card-grid">

          <div className="glass-card">
            <h3>Profile</h3>
            <p>View and manage your profile details.</p>
          </div>

          <div className="glass-card">
            <h3>Analytics</h3>
            <p>Track your activity and system stats.</p>
          </div>

          <div className="glass-card">
            <h3>Settings</h3>
            <p>Update preferences and configurations.</p>
          </div>

          <div className="glass-card">
            <h3>Notifications</h3>
            <p>Check your latest alerts and messages.</p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;