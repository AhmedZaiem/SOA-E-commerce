import React, { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../../api/userApi";

export default function UserList(){
  const [users, setUsers] = useState([]);

  useEffect(()=>{
    // getAllUsers().then(res=>setUsers(res.data));
    setUsers([{id:1, username:'alice'}, {id:2, username:'bob'}]);
  },[]);

  const handleDelete = (id) => {
    // deleteUser(id).then(()=>refresh)
    setUsers(users.filter(u=>u.id !== id));
  };

  return (
    <div className="p-4">
      <h3>Users</h3>
      <table className="table"><thead><tr><th>#</th><th>Username</th><th>Actions</th></tr></thead>
        <tbody>
          {users.map(u=>(
            <tr key={u.id}><td>{u.id}</td><td>{u.username}</td><td><button className="btn btn-sm btn-danger" onClick={()=>handleDelete(u.id)}>Delete</button></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
