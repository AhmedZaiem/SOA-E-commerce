import React, { useEffect, useState } from "react";
import { getProduitById, updateProduit } from "../../api/produitApi";
import { getAllCategories } from "../../api/categorieApi";
import { useParams, useNavigate } from "react-router-dom";

export default function ProduitUpdate() {
  const { id } = useParams();
  const [form, setForm] = useState({
    designation: "",
    prix: "",
    qte: "",
    categorieId: "",
  });
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getProduitById(id)
      .then(res => {
        setForm({
          designation: res.data.designation || "",
          prix: res.data.prix?.toString() || "",
          qte: res.data.qte?.toString() || "",
          categorieId: res.data.categorie?.idCat?.toString() || ""
        });
      })
      .catch(err => console.log(err));

    getAllCategories()
      .then(res => setCategories(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProduit(id, {
      designation: form.designation,
      prix: Number(form.prix),
      qte: Number(form.qte),
      categorie: { idCat: Number(form.categorieId) }
    })
      .then(() => navigate('/dashboard/produits'))
      .catch(err => console.log(err));
  };

  return (
    <div className="p-4">
      <h3>Edit Produit</h3>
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
        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}
