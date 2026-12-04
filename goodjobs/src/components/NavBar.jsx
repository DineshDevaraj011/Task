import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Sidebar({ isOpen }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("login");
    navigate("/login");
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>

      <h2 className="sidebar-logo">
        {isOpen ? "MyWebsite" : "M"}
      </h2>

      <div className="sidebar-menu">

        <NavLink to="/" className="sidebar-link">
          <span className="menu-icon">⌂</span>
          {isOpen && <span>Home</span>}
        </NavLink>

        <NavLink to="/dashboard" className="sidebar-link">
          <span className="menu-icon">▦</span>
          {isOpen && <span>Dashboard</span>}
        </NavLink>

        <NavLink to="/product" className="sidebar-link">
          <span className="menu-icon">◉</span>
          {isOpen && <span>product</span>}
        </NavLink>

        

      </div>

      <button
        className="sidebar-logout"
        onClick={handleLogout}
      >
        <span className="menu-icon"></span>
        {isOpen && <span>Logout</span>}
      </button>

    </div>
  );
}

export default Sidebar;