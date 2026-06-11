import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        backgroundColor: "#111",
        color: "#fff",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      {/* HEADER */}
      <h2 style={{ color: "#fff", marginBottom: "30px" }}>
        🛒 Admin Panel
      </h2>

      {/* NAV LINKS */}
      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>

          <li style={{ marginBottom: 15 }}>
            <Link style={{ color: "#fff", textDecoration: "none" }} to="/dashboard">
              📊 Dashboard
            </Link>
          </li>

          <li style={{ marginBottom: 15 }}>
            <Link style={{ color: "#fff", textDecoration: "none" }} to="/products">
              📦 Products
            </Link>
          </li>

          <li style={{ marginBottom: 15 }}>
            <Link style={{ color: "#fff", textDecoration: "none" }} to="/orders">
              📑 Orders
            </Link>
          </li>

          <li style={{ marginBottom: 15 }}>
            <Link style={{ color: "#fff", textDecoration: "none" }} to="/users">
              👤 Users
            </Link>
          </li>

          {/* LOGOUT */}
          <li
            onClick={logout}
            style={{
              marginTop: "30px",
              cursor: "pointer",
              color: "red",
              fontWeight: "bold",
            }}
          >
            🚪 Logout
          </li>

        </ul>
      </nav>
    </div>
  );
}