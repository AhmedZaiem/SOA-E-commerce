import React, { useState } from "react";
import { loginUser } from "../api/authApi";
import { auth } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: ""});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ username: form.username, password: form.password });
      console.log(res.data)
      auth.saveToken(res.data.token); 
      auth.saveUser(res.data.user);
      navigate('/');
      
      alert("login successful")
    } catch (error) {
      alert("login unsuccessful")
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h3>Login</h3>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input 
              className="form-control custom-input" 
              value={form.username} 
              onChange={e => setForm({ ...form, username: e.target.value })} 
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control custom-input" 
              value={form.password} 
              onChange={e => setForm({ ...form, password: e.target.value })} 
            />
          </div>
          <button className="btn btn-primary custom-btn">Login</button>
        </form>
      </div>
    </div>
  );
}