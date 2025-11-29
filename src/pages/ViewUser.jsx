import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function ViewUser() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  const load = async () => {
    const res = await api.get(`/users/${id}`);
    setUser(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  if (!user) return <h3>Loading...</h3>;

  return (
    <div style={{ padding: 20 }}>
      <h2>User Details</h2>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Address:</b> {user.address}</p>
      <p><b>State:</b> {user.state}</p>
      <p><b>City:</b> {user.city}</p>

      {user.profile_image && (
        <img
  src={`http://localhost:5000/${user.profile_image}`}
  alt="Profile"
  width="150"
  style={{ borderRadius: 10 }}
/>

      )}
    </div>
  );
}
