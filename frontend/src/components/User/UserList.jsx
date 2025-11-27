import React, { useEffect, useState } from "react";
import { getAllUsers, deleteUser, blockUser, unblockUser } from "../../api/userApi";
import "./UserList.css";

export default function UserList() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      const customers = res.filter(u=>u.role === "CUSTOMER")
      setUsers(customers);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
      alert("Delete successful");
    } catch (error) {
      alert("Delete unsuccessful");
    }
  };

  const handleBlockToggle = async (user) => {
    try {
      if (user.blocked) {
        await unblockUser(user.id);
      } else {
        await blockUser(user.id);
      }
      fetchUsers(); // refresh the list
    } catch (err) {
      alert("Failed to update block status");
    }
  };

  return (
    <div className="dashboard-container">
      
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Username</th>
              <th>Blocked</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.username}</td>
                <td>
                  <span className={`status-badge ${u.blocked ? 'blocked' : 'active'}`}>
                    {u.blocked ? "Yes" : "No"}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className={`btn-action ${u.blocked ? "btn-unblock" : "btn-block"}`}
                      onClick={() => handleBlockToggle(u)}
                    >
                      {u.blocked ? "Unblock" : "Block"}
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>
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