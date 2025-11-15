import React, { useState } from "react";
import { registerUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const [form, setForm] = useState({ username:"", email:"", password:"" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // await registerUser(form);
    navigate('/login');
  };

  return (
    <div className="container mt-4">
      <h3>Register</h3>
      <form onSubmit={handleSubmit} style={{maxWidth:500}}>
        <div className="mb-3"><label>Username</label><input className="form-control" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} /></div>
        <div className="mb-3"><label>Email</label><input className="form-control" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
        <div className="mb-3"><label>Password</label><input type="password" className="form-control" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
        <button className="btn btn-success">Register</button>
      </form>
    </div>
  );
}
