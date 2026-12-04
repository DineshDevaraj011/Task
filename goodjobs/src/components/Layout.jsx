
import  { useState } from "react";
import Sidebar from "./NavBar";
import { Outlet } from "react-router-dom";
import "./Layout.css";

function Layout() {

  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="layout-container">

      <Sidebar
        isOpen={isOpen}
      />

      <main className={`main-content ${isOpen ? "expanded" : "collapsed"}`}>

        <header className="top-header">

          <button
            className="menu-btn"
            onClick={toggleSidebar}
          >
            ☰
          </button>

          <h2>Dashboard</h2>

        </header>

        <section className="page-content">
          <Outlet />
        </section>

      </main>

    </div>
  );
}

export default Layout;
