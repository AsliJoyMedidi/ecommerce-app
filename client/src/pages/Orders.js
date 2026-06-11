import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // 📦 Fetch orders (ADMIN)
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const res = await API.get("/orders");
      setOrders(res.data || []);
    } catch (err) {
      console.log("Fetch orders error:", err.response?.data || err.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔄 Update order status
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}`, { status });

      alert("Order updated 🚀");
      fetchOrders();
    } catch (err) {
      console.log("Update error:", err.response?.data || err.message);
      alert("Error updating order (check backend)");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={styles.main}>
        <h1>📦 Orders Management</h1>

        {loading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} style={styles.card}>
              <div>
                <h3>Order ID:</h3>
                <p>{order._id}</p>

                <h4>Total: ₹{order.totalAmount}</h4>
                <p>
                  Status:{" "}
                  <b style={{ color: "green" }}>{order.status}</b>
                </p>

                <p>
                  User:{" "}
                  {order.user?.name || order.user || "Unknown"}
                </p>

                <h4>Products:</h4>
                <ul>
                  {order.products?.map((p, index) => (
                    <li key={index}>
                      {p.product?.name || "Product"} × {p.quantity}
                    </li>
                  ))}
                </ul>
              </div>

              {/* STATUS ACTIONS */}
              <div style={styles.actions}>
                <button onClick={() => updateStatus(order._id, "pending")}>
                  Pending
                </button>

                <button onClick={() => updateStatus(order._id, "shipped")}>
                  Shipped
                </button>

                <button onClick={() => updateStatus(order._id, "delivered")}>
                  Delivered
                </button>
              </div>
            </div>
          ))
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
  },

  card: {
    background: "#fff",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  actions: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};