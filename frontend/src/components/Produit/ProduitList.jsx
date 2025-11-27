import React, { useEffect, useState } from "react";
import { getAllProduits, deleteProduit } from "../../api/produitApi";
import { Link } from "react-router-dom";
import "./ProduitList.css";

export default function ProduitList() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    getAllProduits()
      .then(res => setProduits(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleDelete = (id) => {
    deleteProduit(id)
      .then(() => {
        setProduits(produits.filter(p => p.idProd !== id));
        alert("Product deleted");
      })
      .catch(() => alert("Failed to delete product"));
  };

  return (
    <div className="produit-container">
      <div className="produit-header">
        <h3 className="produit-title">Produits</h3>
      </div>

      <div className="table-header">
        <h4 className="table-title">Product List</h4>
        <Link to="/dashboard/produits/create" className="btn-create">
          <span>+</span> Create New Product
        </Link>
      </div>

      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Designation</th>
              <th>Prix</th>
              <th>QTE</th>
              <th>Categorie</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {produits.map(p => (
              <tr key={p.idProd}>
                <td>{p.idProd}</td>
                <td>{p.designation}</td>
                <td className="price-cell">${p.prix}</td>
                <td className="quantity-cell">{p.qte}</td>
                <td>
                  <span className="category-cell">
                    {p.categorie?.libelle || "N/A"}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <Link to={`/dashboard/produits/${p.idProd}/edit`} className="btn-edit">Edit</Link>
                    <button className="btn-delete" onClick={() => handleDelete(p.idProd)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}