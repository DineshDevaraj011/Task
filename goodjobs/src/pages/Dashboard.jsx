
import "./Dasboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <h2>Welcome to Dashboard</h2>

      <div className="dashboard-cards">

        <div className="dash-card">
          <h3>Total Users</h3>
          <h1>120</h1>
        </div>

        <div className="dash-card">
          <h3>Total Products</h3>
          <h1>50</h1>
        </div>

        <div className="dash-card">
          <h3>Total Orders</h3>
          <h1>85</h1>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;