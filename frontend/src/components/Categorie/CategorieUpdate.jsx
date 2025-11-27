import React, { useEffect, useState } from "react";
import { getCategoryById, updateCategory } from "../../api/categorieApi";
import { useNavigate, useParams } from "react-router-dom";

export default function CategorieUpdate() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    try {
      getCategoryById(id).then(res => setName(res.data.name));
    } catch (error) {
      console.log(error)
    }

  }, [id]);

  const handleSubmit = (e) => {
    try {
      e.preventDefault();
      updateCategory(id, { libelle:name }).then(() => navigate('/dashboard/categories'));
      alert("category updated")
      navigate('/dashboard/categories');
    } catch (error) {
      alert("failed to update category")
    }

  };

  return (
    <div className="p-4">
      <h3>Edit Category</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input className="form-control" value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}
