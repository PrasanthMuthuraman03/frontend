import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function UsersList() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await api.get("/users");
    setUsers(res.data);
  };

  const deleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await api.delete(`/users/${id}`);
      loadUsers();
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <>
      <Navbar /> {/* 🟦 NAVBAR ADDED HERE */}

      <div style={{ padding: 20 }}>
        <h2>Users List</h2>

        <table border="1" cellPadding="10" style={{ width: "100%", marginTop: 20 }}>
          <thead style={{ background: "#e5e5e5" }}>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>State</th>
              <th>City</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.state}</td>
                <td>{u.city}</td>
                <td>
                  <Link to={`/users/${u._id}`}>View</Link> |{" "}
                  <Link to={`/users/edit/${u._id}`}>Edit</Link> |{" "}
                  <button
                    onClick={() => deleteUser(u._id)}
                    style={{
                      background: "red",
                      color: "white",
                      padding: "4px 10px",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
