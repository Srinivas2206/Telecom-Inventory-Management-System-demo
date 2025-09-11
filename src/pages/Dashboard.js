import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Dashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    async function load() {
      const ps = await api.listProducts();
      setProducts(ps);
      const tx = await api.listTransactions();
      setTransactions(tx.slice(0,6)); // latest few
    }
    load();
  }, []);

  return (
    <div className="container">
      <div className="row" style={{marginTop:20}}>
        <div className="col">
          <div className="card">
            <div className="header-row">
              <div>
                <h1 className="h1">Dashboard</h1>
                <div className="h2">Welcome back{user ? `, ${user.username}` : ""}.</div>
              </div>
              <div className="small">Role: {user?.role}</div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:12}}>
              {products.slice(0,4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="header-row">
              <div>
                <h2 className="h1">Recent Transactions</h2>
                <div className="h2">Latest stock ins/outs</div>
              </div>
            </div>

            {transactions.length === 0 ? (
              <div className="small">No recent transactions</div>
            ) : (
              <table className="table">
                <thead><tr><th>ID</th><th>Product</th><th>Type</th><th>Qty</th><th>Date</th></tr></thead>
                <tbody>
                  {transactions.map(t => (
                    <tr key={t.id}>
                      <td>{t.id}</td>
                      <td>{t.productId}</td>
                      <td>{t.type}</td>
                      <td>{t.qty}</td>
                      <td className="small">{new Date(t.date).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="card mt">
            <h3>Quick actions</h3>
            <div className="mt">
              <div className="small">Use the Stock page to add/remove items (staff/admin).</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
