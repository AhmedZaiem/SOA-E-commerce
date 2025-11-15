import React, { useEffect, useState } from "react";
import { getAllProduits, deleteProduit } from "../../api/produitApi";
import { Link } from "react-router-dom";

export default function ProduitList() {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    // getAllProduits().then(res=>setProduits(res.data));
    setProduits([{ id:1, nom:"Prod A", prix:10 }, { id:2, nom:"Prod B", prix:20 }]);
  }, []);

  const handleDelete = (id) => {
    // deleteProduit(id).then(()=>refresh)
    setProduits(produits.filter(p => p.id !== id));
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between mb-3">
        <h3>Produits</h3>
        <Link to="/dashboard/produits/create" className="btn btn-primary btn-sm">Create</Link>
      </div>

      <table className="table">
        <thead><tr><th>#</th><th>Nom</th><th>Prix</th><th>Actions</th></tr></thead>
        <tbody>
          {produits.map(p=>(
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nom}</td>
              <td>{p.prix}</td>
              <td>
                <Link to={`/dashboard/produits/${p.id}/edit`} className="btn btn-sm btn-warning me-2">Edit</Link>
                <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
