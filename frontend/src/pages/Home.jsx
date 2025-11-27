import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome to <span className="gradient-text">MyShop</span>
            </h1>
            <p className="hero-subtitle">
              Your friendly neighborhood online store. Quality products, simple shopping.
            </p>
          </div>
          <div className="hero-visual">
            <div className="floating-card card-1">
              <div className="card-icon">🛒</div>
              <p>Easy Shopping</p>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon">💳</div>
              <p>Secure Checkout</p>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon">📦</div>
              <p>Quick Delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">What We Offer</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Quality Products</h3>
              <p>Carefully selected items with great value for your money.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Reliable Delivery</h3>
              <p>Fast and dependable shipping to get your orders to you quickly.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍💼</div>
              <h3>Friendly Support</h3>
              <p>Our team is here to help with any questions or concerns.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Easy Returns</h3>
              <p>Simple return process if you're not completely satisfied.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            <div className="category-card">
              <div className="category-icon">👕</div>
              <h3>Fashion</h3>
              <p>Trendy clothing and accessories</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🏠</div>
              <h3>Home & Living</h3>
              <p>Items for your home</p>
            </div>
            <div className="category-card">
              <div className="category-icon">📱</div>
              <h3>Electronics</h3>
              <p>Gadgets and tech</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🎁</div>
              <h3>Gifts</h3>
              <p>Perfect presents</p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Shopping?</h2>
            <p>Join our community of happy customers today.</p>
          </div>
        </div>
      </section>
    </div>
  );
}