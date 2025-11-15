import React, { useEffect, useState } from "react";
import { getAllCommandes, deleteCommande } from "../../api/commandeApi";
import { Link } from "react-router-dom";

export default function CommandeList(){
  const [commandes, setCommandes] = useState([]);

  useEffect(()=>{
    // getAllCommandes().then(res=>setCommandes(res.data));
    setCommandes([{id:1, total:100, status:'NEW'}, {id:2, total:50, status:'PAID'}]);
  },[]);

  const handleDelete = (id) => {
    // deleteCommande(id).then(()=>refresh)
    setCommandes(commandes.filter(c=>c.id !== id));
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between mb-3">
        <h3>Commandes</h3>
        <Link to="/dashboard/commandes/create" className="btn btn-primary btn-sm">Create</Link>
      </div>

      <table className="table">
        <thead><tr><th>#</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {commandes.map(c=>(
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.total}</td>
              <td>{c.status}</td>
              <td>
                <Link to={`/dashboard/commandes/${c.id}`} className="btn btn-sm btn-info me-2">Details</Link>
                <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
