import React, { useEffect, useState } from "react";
import { getUserById, updateUser } from "../../api/userApi";
import { auth } from "../../utils/auth";

export default function UserProfile(){
  const user = auth.getUser();
  const [form, setForm] = useState({ username:"", email:"" });

  useEffect(()=>{
    if(user){
      // getUserById(user.id).then(res=>setForm(res.data));
      setForm({ username: user.username || "demo", email: user.email || "demo@example.com" });
    }
  },[user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // updateUser(user.id, form).then(()=>alert('updated'));
  };

  return (
    <div className="p-4">
      <h3>Profile</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3"><label>Username</label><input className="form-control" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} /></div>
        <div className="mb-3"><label>Email</label><input className="form-control" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}
