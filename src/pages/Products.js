import React, { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    async function load() {
      const ps = await api.listProducts();
      setProducts(ps);
    }
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete product?")) return;
    await api.deleteProduct(id);
    setProducts(products.filter(p => p.id !== id));
  };

  const handleEdit = (product) => {
    const newName = prompt("Edit product name", product.name);
    if (!newName) return;
    api.updateProduct(product.id, { name: newName }).then(res => {
      setProducts(products.map(p => p.id === product.id ? res.product : p));
    });
  };

  return (
    <div className="container">
      <div className="card" style={{marginTop:20}}>
        <div className="header-row">
          <div>
            <h1 className="h1">Products & Services</h1>
            <div className="h2">Browse inventory</div>
          </div>

          {user?.role === "admin" && (
            <button
              className="btn"
              onClick={async () => {
                const name = prompt("Product name");
                if (!name) return;
                const category = prompt("Category", "Misc");
                const supplier = prompt("Supplier", "");
                const stock = Number(prompt("Initial stock", "0") || 0);
                const reorderPoint = Number(prompt("Reorder point", "5") || 5);
                const res = await api.createProduct({ name, category, stock, reorderPoint, supplier });
                if (res.success) setProducts([...products, res.product]);
              }}
            >
              Create Product
            </button>
          )}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:12}}>
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              showActions={user?.role === "admin"}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
