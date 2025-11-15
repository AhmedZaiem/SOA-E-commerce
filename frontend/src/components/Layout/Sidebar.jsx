import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <nav className="col-md-2 d-none d-md-block bg-light sidebar">
      <div className="position-sticky pt-3">
        <ul className="nav flex-column">
          <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/dashboard/categories">Categories</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/dashboard/produits">Produits</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/dashboard/commandes">Commandes</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/admin">Admin Panel</Link></li>
        </ul>
      </div>
    </nav>
  );
}
