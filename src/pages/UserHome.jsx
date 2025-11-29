import Navbar from "../components/Navbar";

export default function UserHome() {
  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h1>Welcome to our website</h1>
        <p>You are logged in as a user.</p>
      </div>
    </>
  );
}
