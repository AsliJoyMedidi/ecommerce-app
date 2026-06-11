import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";

export default function Products() {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: "",
  });

  // 🔄 Fetch products
  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ➕ Add product
  const addProduct = async () => {
    try {
      await API.post("/products", form);
      alert("Product added!");
      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        image: "",
      });
      fetchProducts();
    } catch (err) {
      alert("Error adding product");
    }
  };

  // ❌ Delete product
  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert("Error deleting product");
    }
  };
  return (
  <Layout>
    {/* your existing product UI here */}
  </Layout>
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>📦 Product Admin Panel</h2>

      {/* ADD PRODUCT FORM */}
      <div style={{ marginBottom: 20 }}>
        <h3>Add Product</h3>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <br />

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
        <br />

        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <br />

        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />
        <br />

        <input
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />
        <br />

        <button onClick={addProduct}>➕ Add Product</button>
      </div>

      <hr />

      {/* PRODUCT LIST */}
      <h3>All Products</h3>

      {products.map((p) => (
        <div
          key={p._id}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 10,
          }}
        >
          <h4>{p.name}</h4>
          <p>{p.description}</p>
          <p>₹ {p.price}</p>
          <p>Category: {p.category}</p>

          <button onClick={() => deleteProduct(p._id)}>
            ❌ Delete
          </button>
        </div>
      ))}
    </div>
  );
}