import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <nav className="custom-sidebar">
      <div className="sidebar-sticky">
        <ul className="sidebar-nav">
          <li className="sidebar-item">
            <Link className="sidebar-link" to="/dashboard/categories">
              <span className="sidebar-icon">📁</span>
              Categories
            </Link>
          </li>
          <li className="sidebar-item">
            <Link className="sidebar-link" to="/dashboard/produits">
              <span className="sidebar-icon">📦</span>
              Produits
            </Link>
          </li>
          <li className="sidebar-item">
            <Link className="sidebar-link" to="/dashboard/commandes">
              <span className="sidebar-icon">🛒</span>
              Commandes
            </Link>
          </li>
          <li className="sidebar-item">
            <Link className="sidebar-link" to="/dashboard/admin">
              <span className="sidebar-icon">👥</span>
              User List
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}