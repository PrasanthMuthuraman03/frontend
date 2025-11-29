import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

export default function Dashboard() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [todayUsers, setTodayUsers] = useState(0);

  const loadStats = async () => {
    try {
      const totalRes = await api.get("/users/stats/total");
      setTotalUsers(totalRes.data.total);

      const todayRes = await api.get("/users/stats/today");
      setTodayUsers(todayRes.data.today);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <>
      <Navbar />

      <div style={{ padding: 20 }}>
        <h1>Admin Dashboard</h1>
        <p>Welcome Admin! Here is your system overview.</p>

        {/* STAT CARDS */}
        <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
          
          {/* Total Users */}
          <div style={{
            flex: 1,
            padding: 20,
            background: "#f3f4f6",
            borderRadius: 8,
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}>
            <h3>Total Users</h3>
            <p style={{ fontSize: 28, margin: 0, fontWeight: "bold" }}>
              {totalUsers}
            </p>
          </div>

          {/* Users signed up today */}
          <div style={{
            flex: 1,
            padding: 20,
            background: "#e0f2fe",
            borderRadius: 8,
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}>
            <h3>New Users Today</h3>
            <p style={{ fontSize: 28, margin: 0, fontWeight: "bold" }}>
              {todayUsers}
            </p>
          </div>

        </div>
      </div>
    </>
  );
}
