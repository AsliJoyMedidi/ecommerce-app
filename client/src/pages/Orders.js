import { useEffect, useState } from "react";
import API from "../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  // 📦 Fetch all orders (admin)
  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/all");
      setOrders(res.data);
    } catch (err) {
      alert("Error fetching orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔄 Update order status
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}`, { status });
      fetchOrders();
    } catch (err) {
      alert("Error updating status");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📦 Admin Orders Panel</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            border: "1px solid #ccc",
            padding: 15,
            marginBottom: 15,
          }}
        >
          {/* 👤 USER INFO */}
          <h4>👤 User: {order.user?.name}</h4>
          <p>Email: {order.user?.email}</p>

          {/* 📦 PRODUCTS */}
          <div>
            <h5>Products:</h5>
            {order.products.map((p) => (
              <p key={p._id}>
                {p.product?.name} × {p.quantity}
              </p>
            ))}
          </div>

          {/* 💰 TOTAL */}
          <p>💰 Total: ₹{order.totalAmount}</p>

          {/* 🔄 STATUS */}
          <p>
            Status:{" "}
            <b style={{ color: "green" }}>{order.status}</b>
          </p>

          {/* BUTTONS */}
          <div style={{ marginTop: 10 }}>
            <button
              onClick={() => updateStatus(order._id, "pending")}
            >
              Pending
            </button>

            <button
              onClick={() => updateStatus(order._id, "shipped")}
              style={{ marginLeft: 5 }}
            >
              Shipped
            </button>

            <button
              onClick={() => updateStatus(order._id, "delivered")}
              style={{ marginLeft: 5 }}
            >
              Delivered
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}