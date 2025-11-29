import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        background: "#1f2937",
        color: "#fff",
      }}
    >
      {/* Left: Branding */}
      <div style={{ fontSize: "20px", fontWeight: "bold" }}>
        Admin Panel
      </div>

      {/* Center: Links */}
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
        <Link to="/users" style={linkStyle}>Users</Link>
      </div>

      {/* Right: Logout */}
      <button
        onClick={handleLogout}
        
      >
        Logout
      </button>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "16px",
};
