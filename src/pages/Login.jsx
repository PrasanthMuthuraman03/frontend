import { useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);

  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [roleSelect, setRoleSelect] = useState("user"); // default login type
  const [msg, setMsg] = useState("");

  const handleLogin = async () => {
    const cleanEmail = emailOrPhone.trim();
    const cleanPassword = password.trim();

    try {
      const res = await api.post("/auth/login", {
        emailOrPhone: cleanEmail,
        password: cleanPassword,
      });

      // Save token + backend role
      login(res.data.accessToken, res.data.role);

      // FRONTEND REDIRECTION BASED ON 'roleSelect'
      if (roleSelect === "admin") {
        if (res.data.role !== "admin") {
          setMsg("You are not an admin!");
          return;
        }
        window.location.href = "/dashboard";
      } else {
        window.location.href = "/user-home";
      }

    } catch (err) {
      setMsg("Invalid credentials");
    }
  };

  return (
    <div style={{ width: 320, margin: "80px auto" }}>
      <h2>Login</h2>

      {/* Category Selection */}
      <label><b>Select Login Type:</b></label>
      <br />

      <label>
        <input
          type="radio"
          value="user"
          checked={roleSelect === "user"}
          onChange={() => setRoleSelect("user")}
        /> 
        User
      </label>

      <br />

      <label>
        <input
          type="radio"
          value="admin"
          checked={roleSelect === "admin"}
          onChange={() => setRoleSelect("admin")}
        /> 
        Admin
      </label>

      <br /><br />

      <input
        type="text"
        placeholder="Email or Phone"
        value={emailOrPhone}
        onChange={(e) => setEmailOrPhone(e.target.value)}
        style={{ width: "100%", padding: 10 }}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: 10 }}
      />
      <br /><br />

      <button onClick={handleLogin} style={{ width: "100%", padding: 10 }}>
        Login
      </button>

      <p style={{ color: "red" }}>{msg}</p>

      <p>
        Don't have an account? <a href="/signup">Signup</a>
      </p>
    </div>
  );
}
