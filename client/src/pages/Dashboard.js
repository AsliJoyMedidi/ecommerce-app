import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    const res = await API.get("/orders/all");
    setOrders(res.data);
  };

  const navigate = useNavigate();

useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/");
  }
}, []);

import Layout from "../components/Layout";

export default function Dashboard() {
  return (
    <Layout>
      <h2>📊 Dashboard</h2>
      <p>Welcome Admin 🚀</p>
    </Layout>
  );
}

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>Orders</h3>

      {orders.map((order) => (
        <div key={order._id}>
          <p>User: {order.user.name}</p>
          <p>Status: {order.status}</p>
          <p>Total: {order.totalAmount}</p>
        </div>
      ))}
    </div>
  );
}