import React from "react";
import { Routes, Route } from "react-router-dom";
import CategorieList from "../components/Categorie/CategorieList";
import CategorieCreate from "../components/Categorie/CategorieCreate";
import CategorieUpdate from "../components/Categorie/CategorieUpdate";
import ProduitList from "../components/Produit/ProduitList";
import ProduitCreate from "../components/Produit/ProduitCreate";
import ProduitUpdate from "../components/Produit/ProduitUpdate";
import CommandeList from "../components/Commande/CommandeList";
import CommandeCreate from "../components/Commande/CommandeCreate";
import CommandeDetails from "../components/Commande/CommandeDetails";
import UserProfile from "../components/User/UserProfile";
import UserList from "../components/User/UserList";

export default function Dashboard(){
  return (
    <div>
      <h2 className="mt-3">Dashboard</h2>
      <Routes>
        <Route path="/" element={<div className="p-4">Select a menu item from the sidebar.</div>} />
        <Route path="categories" element={<CategorieList />} />
        <Route path="categories/create" element={<CategorieCreate />} />
        <Route path="categories/:id/edit" element={<CategorieUpdate />} />

        <Route path="produits" element={<ProduitList />} />
        <Route path="produits/create" element={<ProduitCreate />} />
        <Route path="produits/:id/edit" element={<ProduitUpdate />} />

        <Route path="commandes" element={<CommandeList />} />
        <Route path="commandes/create" element={<CommandeCreate />} />
        <Route path="commandes/:id" element={<CommandeDetails />} />

        <Route path="users" element={<UserList />} />
        <Route path="profile" element={<UserProfile />} />
      </Routes>
    </div>
  );
}
