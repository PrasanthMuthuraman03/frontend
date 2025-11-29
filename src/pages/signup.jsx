import { useState } from "react";
import api from "../services/api";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    state: "",
    city: "",
    country: "",
    pincode: "",
    address: "",
  });

  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState("");

  // Text fields update
  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Register handler
  const register = async () => {
    setMsg(""); // clear previous messages

    // ❗ VALIDATION: All text fields + image required
    for (let key in form) {
      if (!form[key].trim()) {
        setMsg(`Please enter ${key}`);  
        return;
      }
    }

    if (!image) {
      setMsg("Please upload a profile image");
      return;
    }

    try {
      const fd = new FormData();

      Object.keys(form).forEach((key) => {
        fd.append(key, form[key]);
      });

      fd.append("profile_image", image);

      await api.post("/auth/register", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMsg("Signup successful! Redirecting...");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1200);

    } catch (err) {
      console.log(err);

      if (err.response?.data?.message) {
        setMsg(err.response.data.message); // "Email already in use"
      } else {
        setMsg("Signup failed, try again.");
      }
    }
  };

  return (
    <div style={{ width: 320, margin: "80px auto" }}>
      <h2>Create Account</h2>

      {Object.keys(form).map((key) => (
        <input
          key={key}
          name={key}
          placeholder={key}
          value={form[key]}
          onChange={handle}
          required
          style={{ width: "100%", margin: "5px 0", padding: 10 }}
        />
      ))}

      {/* Required Image Upload */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        required
        style={{ margin: "10px 0" }}
      />

      <button onClick={register} style={{ width: "100%", padding: 10 }}>
        Signup
      </button>

      {/* Message display */}
      <p style={{ marginTop: 10, color: msg.includes("successful") ? "green" : "red" }}>
        {msg}
      </p>

      <p style={{ marginTop: 20 }}>
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
}
