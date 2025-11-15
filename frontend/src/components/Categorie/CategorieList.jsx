import React, { useEffect, useState } from "react";
import { getAllCategories, deleteCategory } from "../../api/categorieApi";
import { Link } from "react-router-dom";

export default function CategorieList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // getAllCategories().then(res => setCategories(res.data));
    // mock
    setCategories([{ id:1, name:"Cat A" }, { id:2, name:"Cat B" }]);
  }, []);

  const handleDelete = (id) => {
    // deleteCategory(id).then(()=> refresh)
    setCategories(categories.filter(c => c.id !== id));
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between mb-3">
        <h3>Categories</h3>
        <Link to="/dashboard/categories/create" className="btn btn-primary btn-sm">Create</Link>
      </div>
      <table className="table">
        <thead><tr><th>#</th><th>Name</th><th>Actions</th></tr></thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>
                <Link to={`/dashboard/categories/${c.id}/edit`} className="btn btn-sm btn-warning me-2">Edit</Link>
                <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
