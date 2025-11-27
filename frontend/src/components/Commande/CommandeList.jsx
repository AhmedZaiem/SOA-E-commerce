import React, { useEffect, useState } from "react";
import { getAllCommandes } from "../../api/commandeApi";
import "./CommandeList.css";

export default function CommandeList(){
  const [commandes, setCommandes] = useState([]);

  useEffect(()=>{
    const fetchCommandes = async () => {
      try {
        const res = await getAllCommandes();
        setCommandes(res.data);
      } catch (err) {
        console.error("Error fetching commandes:", err);
      }
    };
    fetchCommandes();
  },[]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h3 className="dashboard-title">Commandes</h3>
      </div>

      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Buyer</th>
              <th>Nb. Produits</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {commandes.map(c=>(
              <tr key={c.idCommand}>
                <td>{c.id}</td>
                <td>{c.userName}</td>
                <td>{c.produits.length}</td>
                <td>${c.total}</td>
                <td>{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}