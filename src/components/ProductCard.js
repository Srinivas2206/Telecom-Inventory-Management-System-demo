import React from "react";

/*
Simple product card display. Expects product object.
*/
export default function ProductCard({ product, onEdit, onDelete, showActions = false }) {
  const low = product.stock <= product.reorderPoint;
  return (
    <div className="card">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontWeight:700}}>{product.name}</div>
          <div className="small">{product.category} • Supplier: {product.supplier}</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:18, fontWeight:700}}>{product.stock}</div>
          <div className={`badge ${low ? "low" : "ok"}`} style={{marginTop:8}}>{low ? "Low Stock" : "OK"}</div>
        </div>
      </div>

      {showActions && (
        <div style={{display:"flex",gap:8,marginTop:12}}>
          <button className="btn ghost" onClick={() => onEdit && onEdit(product)}>Edit</button>
          <button className="btn" onClick={() => onDelete && onDelete(product.id)}>Delete</button>
        </div>
      )}
    </div>
  );
}
