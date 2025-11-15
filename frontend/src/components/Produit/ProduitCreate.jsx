import React, { useState, useEffect } from "react";
import { createProduit } from "../../api/produitApi";
import { getAllCategories } from "../../api/categorieApi";
import { useNavigate } from "react-router-dom";

export default function ProduitCreate(){
  const [form, setForm] = useState({ nom:"", prix:0, categorieId:null });
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(()=>{
    // getAllCategories().then(res=>setCategories(res.data));
    setCategories([{id:1, name:"Cat A"}]);
  },[]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // createProduit(form).then(()=>navigate('/dashboard/produits'));
    navigate('/dashboard/produits');
  };

  return (
    <div className="p-4">
      <h3>Create Produit</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3"><label>Nom</label><input className="form-control" value={form.nom} onChange={e=>setForm({...form,nom:e.target.value})} /></div>
        <div className="mb-3"><label>Prix</label><input type="number" className="form-control" value={form.prix} onChange={e=>setForm({...form,prix:e.target.value})} /></div>
        <div className="mb-3">
          <label>Categorie</label>
          <select className="form-control" value={form.categorieId || ""} onChange={e=>setForm({...form,categorieId:e.target.value})}>
            <option value="">Select</option>
            {categories.map(c=> <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}
