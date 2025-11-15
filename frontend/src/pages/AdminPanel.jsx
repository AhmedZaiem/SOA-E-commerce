import React from "react";
import UserList from "../components/User/UserList";

export default function AdminPanel(){
  return (
    <div className="p-4">
      <h3>Admin Panel</h3>
      <UserList />
    </div>
  );
}
