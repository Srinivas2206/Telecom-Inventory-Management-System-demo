import React, { useState } from "react";

/*
StockTable shows a list of products and provides add/remove stock controls when allowEdit is true.
*/
export default function StockTable({ products = [], allowEdit = false, onAdd, onRemove }) {
  const [selected, setSelected] = useState(products[0]?.id || "");
  const [qty, setQty] = useState(1);

  React.useEffect(() => {
    if (products.length && !products.find(p => p.id === selected)) {
      setSelected(products[0].id);
    }
  }, [products, selected]);

  return (
    <div className="card">
      <div className="header-row">
        <div>
          <div className="h1">Stock</div>
          <div className="h2">Manage product stock levels</div>
        </div>
        <div className="small">Total products: {products.length}</div>
      </div>

      <table className="table" style={{marginTop:8}}>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Category</th><th>Stock</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td className="small">{p.category}</td>
              <td>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {allowEdit && (
        <>
          <div style={{display:"flex",gap:8,marginTop:12,alignItems:"center"}}>
            <select value={selected} onChange={e => setSelected(e.target.value)} className="input" style={{minWidth:260}}>
              {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
            </select>
            <input className="input" type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value))} style={{width:120}} />
            <button className="btn" onClick={() => onAdd && onAdd(selected, qty)}>Add</button>
            <button className="btn danger" onClick={() => onRemove && onRemove(selected, qty)}>Remove</button>
          </div>
        </>
      )}
    </div>
  );
}
