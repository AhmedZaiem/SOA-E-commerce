import React, { useEffect, useState } from "react";
import { getAllCategories, deleteCategory } from "../../api/categorieApi";
import { Link } from "react-router-dom";
import "./CategorieList.css";

export default function CategorieList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    try {
      getAllCategories().then(res => {
        const data = typeof res.data === "string" ? JSON.parse(res.data) : res.data
        setCategories(res.data)
      });
    } catch (error) {
      console.log(error)
    }
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteCategory(id)
      setCategories(categories.filter(c => c.idCat !== id));
      alert("category deleted")
    } catch (error) {
      alert("failed to delete category")
    }
  };

  return (
    <div className="categorie-container">
      <div className="categorie-header">
        <h3 className="categorie-title">Categories</h3>
      </div>

      <div className="table-header">
        <h4 className="table-title">Category List</h4>
        <Link to="/dashboard/categories/create" className="btn-create">
          <span>+</span> Create New Category
        </Link>
      </div>

      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(c => (
              <tr key={c.idCat}>
                <td>{c.idCat}</td>
                <td>{c.libelle}</td>
                <td>
                  <div className="action-buttons">
                    <Link to={`/dashboard/categories/${c.idCat}/edit`} className="btn-edit">Edit</Link>
                    <button className="btn-delete" onClick={() => handleDelete(c.idCat)}>Delete</button>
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