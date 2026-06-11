import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>🛒 Admin Panel</h2>

      <nav style={styles.nav}>
        <Link style={styles.link} to="/dashboard">
          📊 Dashboard
        </Link>

        <Link style={styles.link} to="/products">
          📦 Products
        </Link>

        <Link style={styles.link} to="/orders">
          🧾 Orders
        </Link>
      </nav>

      <button style={styles.logout} onClick={logout}>
        🚪 Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#111",
    color: "white",
    padding: "20px",
    position: "fixed",
    left: 0,
    top: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  logo: {
    marginBottom: "30px",
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    padding: "10px",
    borderRadius: "5px",
    background: "#222",
  },

  logout: {
    marginTop: "20px",
    padding: "10px",
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};