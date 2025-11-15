import React, { useEffect, useState } from "react";
import { getCategoryById, updateCategory } from "../../api/categorieApi";
import { useNavigate, useParams } from "react-router-dom";

export default function CategorieUpdate(){
  const { id } = useParams();
  const [name, setName] = useState("");
  const navigate = useNavigate();

  useEffect(()=>{
    // getCategoryById(id).then(res=>setName(res.data.name));
    setName("Mock Category");
  },[id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // updateCategory(id,{name}).then(()=>navigate('/dashboard/categories'));
    navigate('/dashboard/categories');
  };

  return (
    <div className="p-4">
      <h3>Edit Category</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input className="form-control" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}
