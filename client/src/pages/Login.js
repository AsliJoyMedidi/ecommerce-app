import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const login = async () => {
  try {
    const res = await API.post("/auth/login", {
      email,
      password,
    });

    // 🔐 Save token
    localStorage.setItem("token", res.data.token);

    // 💡 Optional: save user info
    localStorage.setItem("user", JSON.stringify(res.data.user));

    alert("Login successful");

    // 🚀 redirect to dashboard
    window.location.href = "/dashboard";
  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
  }
};

return (
  <Layout>
    {/* orders UI */}
  </Layout>
);

  return (
    <div style={{ padding: 50 }}>
      <h2>Admin Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button onClick={login}>Login</button>
    </div>
  );
}