import React, { useState } from "react";
import { loginUser } from "../api/authApi";
import { auth } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [form, setForm] = useState({ username:"", password:"" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // const res = await loginUser(form);
    // auth.saveToken(res.data.token); auth.saveUser(res.data.user);
    // navigate('/dashboard');
    auth.saveToken("MOCK_TOKEN");
    auth.saveUser({ id:1, username: form.username });
    navigate('/dashboard');
  };

  return (
    <div className="container mt-4">
      <h3>Login</h3>
      <form onSubmit={handleSubmit} style={{maxWidth:400}}>
        <div className="mb-3"><label>Username</label><input className="form-control" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} /></div>
        <div className="mb-3"><label>Password</label><input type="password" className="form-control" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
