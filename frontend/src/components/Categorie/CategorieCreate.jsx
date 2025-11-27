import React, { useState } from "react";
import { createCategory } from "../../api/categorieApi";
import { useNavigate } from "react-router-dom";

export default function CategorieCreate() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    try {
      e.preventDefault();
      createCategory({ libelle:name }).then(() => navigate('/dashboard/categories'));
      alert("Category Created")
    } catch (error) {
      alert("failed to create category")
    }

  };

  return (
    <div className="p-4">
      <h3>Create Category</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input className="form-control" value={name} onChange={e => setName(e.target.value)} required/>
        </div>
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}
