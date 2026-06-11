import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  // 📦 Fetch products
  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ➕ Add product
  const addProduct = async () => {
    try {
      await API.post("/products", form);
      alert("Product added successfully 🚀");
      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
      });
      fetchProducts();
    } catch (err) {
      alert("Error adding product");
      console.log(err);
    }
  };

  // ❌ Delete product
  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      alert("Product deleted");
      fetchProducts();
    } catch (err) {
      alert("Error deleting product");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={styles.main}>
        <h1>📦 Products Management</h1>

        {/* ADD PRODUCT FORM */}
        <div style={styles.form}>
          <h3>Add Product</h3>

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <input
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />

          <button onClick={addProduct}>➕ Add Product</button>
        </div>

        {/* PRODUCT LIST */}
        <div style={styles.list}>
          <h3>All Products</h3>

          {products.length === 0 ? (
            <p>No products found</p>
          ) : (
            products.map((p) => (
              <div key={p._id} style={styles.card}>
                <div>
                  <h4>{p.name}</h4>
                  <p>{p.description}</p>
                  <p>₹{p.price}</p>
                  <p>{p.category}</p>
                  <p>Stock: {p.stock}</p>
                </div>

                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteProduct(p._id)}
                >
                  ❌ Delete
                </button>
              </div>
            ))
          )}
        </div>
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

  form: {
    background: "#f5f5f5",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  list: {
    marginTop: "20px",
  },

  card: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "white",
    marginBottom: "10px",
    borderRadius: "8px",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
  },

  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "10px",
    cursor: "pointer",
  },
};