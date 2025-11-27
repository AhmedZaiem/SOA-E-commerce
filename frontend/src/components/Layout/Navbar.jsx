import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../../utils/auth";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = auth.getUser();
  const [cartCount, setCartCount] = React.useState(0);

  useEffect(() => {
    if (!auth.isCustomer()) return;

    const updateCartCount = () => {
      const user = auth.getUser();
      if (!user) {
        setCartCount(0);
        return;
      }
      const userId = user.id;
      const cart = JSON.parse(localStorage.getItem(`cart_${userId}`)) || [];

      setCartCount(cart.length);
    }

    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const handleLogout = () => {
    auth.logout();
    navigate("/login");
  };

  return (
    <nav className="custom-navbar">
      <div className="nav-container">
        {/* Brand */}
        <Link className="nav-brand" to="/">
          MyShop
        </Link>

        {/* Mobile menu toggle */}
        <button className="nav-toggle">
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation links */}
        <div className="nav-menu">
          <div className="nav-links">
            <Link className="nav-link" to="/">Home</Link>
            {auth.isAuthenticated() && user?.role === "ADMIN" && (
              <Link className="nav-link" to="/dashboard">Dashboard</Link>
            )}
            {auth.isCustomer() && (
              <Link className="nav-link" to="/products">Products</Link>
            )}
            {auth.isCustomer() && (
              <Link className="nav-link cart-link" to="/cart">
                Cart
                {cartCount > 0 && (
                  <span className="cart-badge">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
          </div>

          {/* User actions */}
          <div className="nav-actions">
            {!auth.isAuthenticated() && (
              <>
                <Link className="nav-action-link" to="/login">Login</Link>
                <Link className="nav-action-btn" to="/register">Register</Link>
              </>
            )}
            {auth.isAuthenticated() && (
              <>
                <span className="user-greeting">Hi, {user?.username || "User"}</span>
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}