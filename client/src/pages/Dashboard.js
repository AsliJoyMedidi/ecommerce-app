import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  // 📦 Fetch dashboard data
  const fetchData = async () => {
    try {
      setLoading(true);

      const [prodRes, orderRes] = await Promise.all([
        API.get("/products"),
        API.get("/orders"),
      ]);

      setProducts(prodRes.data || []);
      setOrders(orderRes.data || []);
    } catch (err) {
      console.log("Dashboard error:", err.message);
      setProducts([]);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 💰 calculate revenue
  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.totalAmount || 0),
    0
  );

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div style={styles.main}>
        <h1 style={styles.title}>📊 Admin Dashboard</h1>

        {loading ? (
          <p>Loading dashboard...</p>
        ) : (
          <>
            {/* STATS */}
            <div style={styles.cardRow}>
              <div style={styles.card}>
                <h3>Products</h3>
                <h2>{products.length}</h2>
              </div>

              <div style={styles.card}>
                <h3>Orders</h3>
                <h2>{orders.length}</h2>
              </div>

              <div style={styles.card}>
                <h3>Revenue</h3>
                <h2>₹{totalRevenue}</h2>
              </div>
            </div>

            {/* PRODUCTS */}
            <div style={styles.section}>
              <h2>🛍 Recent Products</h2>

              {products.length === 0 ? (
                <p>No products found</p>
              ) : (
                <ul>
                  {products.slice(0, 5).map((p) => (
                    <li key={p._id}>
                      {p.name} - ₹{p.price}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* ORDERS */}
            <div style={styles.section}>
              <h2>📦 Recent Orders</h2>

              {orders.length === 0 ? (
                <p>No orders found</p>
              ) : (
                <ul>
                  {orders.slice(0, 5).map((o) => (
                    <li key={o._id}>
                      Order ID: {o._id} | ₹{o.totalAmount} | {o.status}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* 🎨 Styles */
const styles = {
  main: {
    marginLeft: "220px",
    padding: "20px",
    width: "100%",
    background: "#f5f5f5",
    minHeight: "100vh",
  },

  title: {
    marginBottom: "20px",
  },

  cardRow: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },

  card: {
    flex: 1,
    minWidth: "200px",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  section: {
    marginTop: "30px",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.05)",
  },
};