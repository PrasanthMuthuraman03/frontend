import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function EditUser() {
  const { id } = useParams();
  const [form, setForm] = useState({});

  const load = async () => {
    const res = await api.get(`/users/${id}`);
    setForm(res.data);
  };

  const update = async () => {
    const fd = new FormData();
    Object.keys(form).forEach((key) => fd.append(key, form[key]));

    await api.put(`/users/${id}`, fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("User updated!");
  };

  useEffect(() => {
    load();
  }, []);

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Edit User</h2>

      <input name="name" value={form.name || ""} onChange={handle} />
      <br /><br />

      <input name="email" value={form.email || ""} onChange={handle} />
      <br /><br />

      <input name="state" value={form.state || ""} onChange={handle} />
      <br /><br />

      <input name="city" value={form.city || ""} onChange={handle} />
      <br /><br />

      <input
        type="file"
        name="profile_image"
        onChange={(e) => setForm({ ...form, profile_image: e.target.files[0] })}
      />
      <br /><br />

      <button onClick={update}>Update</button>
    </div>
  );
}
