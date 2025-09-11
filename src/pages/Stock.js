import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import StockTable from "../components/StockTable";

export default function Stock() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const ps = await api.listProducts();
    setProducts(ps);
  }

  const handleAdd = async (productId, qty) => {
    setMessage("");
    const res = await api.addStock({ productId, qty, byUser: user?.username || "unknown" });
    if (!res.success) {
      setMessage(res.message || "Failed to add");
      return;
    }
    await load();
    setMessage(`Added ${qty} to ${res.product.name}`);
  };

  const handleRemove = async (productId, qty) => {
    setMessage("");
    const res = await api.removeStock({ productId, qty, byUser: user?.username || "unknown" });
    if (!res.success) {
      setMessage(res.message || "Failed to remove");
      return;
    }
    await load();
    setMessage(`Removed ${qty} from ${res.product.name}`);
  };

  return (
    <div className="container">
      <div className="card" style={{marginTop:20}}>
        <div className="header-row">
          <div>
            <h1 className="h1">Stock Management</h1>
            <div className="h2">Use this page to perform stock in/out operations</div>
          </div>
          <div className="small">You are signed in as {user?.username} ({user?.role})</div>
        </div>

        <StockTable products={products} allowEdit={true} onAdd={handleAdd} onRemove={handleRemove} />

        {message && <div style={{marginTop:12}} className="card"><div className="small">{message}</div></div>}
      </div>
    </div>
  );
}
