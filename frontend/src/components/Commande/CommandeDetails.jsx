import React, { useEffect, useState } from "react";
import { getCommandeById } from "../../api/commandeApi";
import { useParams } from "react-router-dom";

export default function CommandeDetails(){
  const { id } = useParams();
  const [commande, setCommande] = useState(null);

  useEffect(()=>{
    // getCommandeById(id).then(res=>setCommande(res.data));
    setCommande({ id, total:100, items:[{name:'Prod A', qty:1}]});
  },[id]);

  if(!commande) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-4">
      <h3>Commande #{commande.id}</h3>
      <p>Total: {commande.total}</p>
      <h5>Items</h5>
      <ul>
        {commande.items.map((it, idx)=> <li key={idx}>{it.name} x{it.qty}</li>)}
      </ul>
    </div>
  );
}
