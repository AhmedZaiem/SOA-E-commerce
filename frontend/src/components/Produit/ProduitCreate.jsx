import React, { useState, useEffect } from "react";
import { createProduit } from "../../api/produitApi";
import { getAllCategories } from "../../api/categorieApi";
import { useNavigate } from "react-router-dom";

export default function ProduitCreate() {
  const [form, setForm] = useState({
    designation: "",
    prix: "",
    qte: "",
    categorieId: "",
    image: null
  });
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllCategories()
      .then(res => setCategories(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const produit = {
      designation: form.designation,
      prix: parseFloat(form.prix),
      qte: parseInt(form.qte, 10),
      dateAchat: new Date().toISOString().split("T")[0],
      categorie: { idCat: parseInt(form.categorieId, 10) }
    };
    const formData = new FormData();
    formData.append("produit", new Blob([JSON.stringify(produit)], { type: "application/json" }));
    
    if (form.image) {
      formData.append("image", form.image);
    }

    createProduit(formData)
      .then(() => navigate('/dashboard/produits'))
      .catch(err => console.log(err));
  };

  return (
    <div className="p-4">
      <h3>Create Produit</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Designation</label>
          <input
            className="form-control"
            value={form.designation}
            onChange={e => setForm({ ...form, designation: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label>Prix</label>
          <input
            type="number"
            className="form-control"
            value={form.prix}
            onChange={e => setForm({ ...form, prix: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label>QTE</label>
          <input
            type="number"
            className="form-control"
            value={form.qte}
            onChange={e => setForm({ ...form, qte: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label>Categorie</label>
          <select
            className="form-control"
            value={form.categorieId}
            onChange={e => setForm({ ...form, categorieId: e.target.value })}
          >
            <option value="">Select</option>
            {categories.map(c => (
              <option key={c.idCat} value={c.idCat.toString()}>{c.libelle}</option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label>Image</label>
          <input
            type="file"
            className="form-control"
            onChange={e => setForm({ ...form, image: e.target.files[0] })}
          />
        </div>

        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}
