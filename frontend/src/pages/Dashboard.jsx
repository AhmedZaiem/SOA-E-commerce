import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Sidebar from "../components/Layout/Sidebar";
import UserList from "../components/User/UserList";
import AdminPanel from "../pages/AdminPanel";
import CategorieList from "../components/Categorie/CategorieList";
import ProduitList from "../components/Produit/ProduitList";
import CommandeList from "../components/Commande/CommandeList";
import UserProfile from "../components/User/UserProfile";
import CategorieCreate from "../components/Categorie/CategorieCreate";
import CategorieUpdate from "../components/Categorie/CategorieUpdate";
import ProduitUpdate from "../components/Produit/ProduitUpdate";
import ProduitCreate from "../components/Produit/ProduitCreate";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-layout">
        {/* Sidebar */}
        <div className="dashboard-sidebar">
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="dashboard-main">
          <div className="dashboard-content">
            <Routes>
              <Route path="/" element={<DashboardHome />} />
              <Route path="categories" element={<CategorieList />} />
              <Route path="categories/create" element={<CategorieCreate />} />
              <Route path="categories/:id/edit" element={<CategorieUpdate />} />
              <Route path="produits" element={<ProduitList />} />
              <Route path="produits/create" element={<ProduitCreate />} />
              <Route path="produits/:id/edit" element={<ProduitUpdate />} />
              <Route path="commandes" element={<CommandeList />} />
              <Route path="users" element={<UserList />} />
              <Route path="profile" element={<UserProfile />} />
              <Route path="admin" element={<AdminPanel />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dashboard Home Component
function DashboardHome() {
  return (
    <div>
      <div className="dashboard-welcome">
        <div className="welcome-icon">🚀</div>
        <h1 className="welcome-title">Welcome to Dashboard</h1>
        <p className="welcome-subtitle">
          Manage your e-commerce store efficiently. Monitor products, categories, 
          orders, and user activities from one centralized dashboard.
        </p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-number">150+</div>
          <div className="stat-label">Total Products</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-number">45</div>
          <div className="stat-label">Categories</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-number">320</div>
          <div className="stat-label">Orders Today</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-number">1.2K</div>
          <div className="stat-label">Active Users</div>
        </div>
      </div>

      <div className="dashboard-quick-actions">
        <h3 className="quick-actions-title">Quick Actions</h3>
        <div className="quick-actions-grid">
          <Link to="/dashboard/categories" className="quick-action-btn">
            <div className="quick-action-icon">📁</div>
            <div className="quick-action-text">Manage Categories</div>
          </Link>
          <Link to="/dashboard/produits" className="quick-action-btn">
            <div className="quick-action-icon">📦</div>
            <div className="quick-action-text">Manage Products</div>
          </Link>
          <Link to="/dashboard/commandes" className="quick-action-btn">
            <div className="quick-action-icon">🛒</div>
            <div className="quick-action-text">View Orders</div>
          </Link>
          <Link to="/dashboard/users" className="quick-action-btn">
            <div className="quick-action-icon">👥</div>
            <div className="quick-action-text">User Management</div>
          </Link>
        </div>
      </div>
    </div>
  );
}