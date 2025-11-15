import React, { useState } from "react";
import { createCommande } from "../../api/commandeApi";
import { useNavigate } from "react-router-dom";

export default function CommandeCreate(){
  const [form, setForm] = useState({ items: [], total:0 });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // createCommande(form).then(()=>navigate('/dashboard/commandes'));
    navigate('/dashboard/commandes');
  };

  return (
    <div className="p-4">
      <h3>Create Commande</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3"><label>Total</label><input type="number" className="form-control" value={form.total} onChange={e=>setForm({...form,total:e.target.value})} /></div>
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}
