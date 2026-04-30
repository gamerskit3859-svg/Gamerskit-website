"use client";
import { useState } from "react";
import { AlertTriangle, Plus } from "lucide-react";
import { products as initialProducts, formatBDT } from "@/lib/data";

export default function AdminInventory() {
  const [products, setProducts] = useState(initialProducts);
  const [showAdjust, setShowAdjust] = useState<number | null>(null);
  const [adjustQty, setAdjustQty] = useState("");
  const [adjustNote, setAdjustNote] = useState("");

  const lowStock = products.filter(p => p.stock <= p.reorderAt);
  const restockHistory = [
    { product: "PS5 DualSense Controller", qty: 10, cost: 42000, supplier: "Import Direct", date: "Apr 20, 2026" },
    { product: "Keychron K8 Keyboard", qty: 15, cost: 72000, supplier: "Local Distributor", date: "Apr 18, 2026" },
    { product: "HyperX Cloud II Headset", qty: 5, cost: 14500, supplier: "Import Direct", date: "Mar 15, 2026" },
  ];

  const handleAdjust = (id: number) => {
    if (!adjustQty) return;
    setProducts(ps => ps.map(p => p.id === id ? { ...p, stock: p.stock + Number(adjustQty) } : p));
    setShowAdjust(null);
    setAdjustQty("");
    setAdjustNote("");
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Inventory & Stock</h1>
          <p style={{ fontSize: 14, color: "#888" }}>Track stock levels, set reorder points, record restocks</p>
        </div>
        <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#F5C518", color: "#111", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Syne'" }}>
          <Plus size={14} /> Record Restock
        </button>
      </div>

      {/* Alerts */}
      {lowStock.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#92400e", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
            <AlertTriangle size={14} style={{ color: "#d97706" }} /> Stock Alerts ({lowStock.length})
          </div>
          {lowStock.map(p => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: p.stock <= 2 ? "#fef2f2" : "#fff7ed", borderLeft: `3px solid ${p.stock <= 2 ? "#dc2626" : "#f97316"}`, borderRadius: "0 8px 8px 0", marginBottom: 6 }}>
              <span style={{ fontSize: 22 }}>{p.images[0]}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>{p.name}</div>
                <div style={{ fontSize: 12, color: p.stock <= 2 ? "#dc2626" : "#d97706" }}>
                  {p.stock} units remaining — reorder point: {p.reorderAt}
                </div>
                <div style={{ height: 4, background: "#e5e5e5", borderRadius: 2, marginTop: 5, width: 120, overflow: "hidden" }}>
                  <div style={{ height: "100%", background: p.stock <= 2 ? "#dc2626" : "#f97316", borderRadius: 2, width: `${Math.min(100, (p.stock / 10) * 100)}%` }} />
                </div>
              </div>
              <button onClick={() => setShowAdjust(p.id)} style={{ padding: "6px 14px", background: "#111", color: "#fff", border: "none", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Reorder</button>
            </div>
          ))}
        </div>
      )}

      {/* Full inventory table */}
      <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, overflow: "hidden", marginBottom: 24 }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid #eee", fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111" }}>Full Inventory</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa" }}>
              {["Product", "SKU", "In Stock", "Reserved", "Available", "Reorder At", "Last Restocked", "Action"].map(h => (
                <th key={h} style={{ padding: "9px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#888", borderBottom: "1px solid #eee" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map(p => {
              const reserved = Math.min(2, Math.floor(p.stock * 0.2));
              const available = p.stock - reserved;
              return (
                <tr key={p.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 20 }}>{p.images[0]}</span>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 14px", fontSize: 12, fontFamily: "monospace", color: "#888" }}>{p.sku}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, color: p.stock <= p.reorderAt ? (p.stock <= 2 ? "#dc2626" : "#d97706") : "#16a34a" }}>
                    {p.stock} {p.stock <= p.reorderAt ? "⚠" : ""}
                  </td>
                  <td style={{ padding: "10px 14px", fontSize: 13, color: "#666" }}>{reserved}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, color: available <= 2 ? "#dc2626" : "#16a34a" }}>{available}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, color: "#666" }}>{p.reorderAt}</td>
                  <td style={{ padding: "10px 14px", fontSize: 12, color: "#888" }}>Apr 20</td>
                  <td style={{ padding: "10px 14px" }}>
                    <button onClick={() => setShowAdjust(showAdjust === p.id ? null : p.id)} style={{ padding: "4px 10px", background: showAdjust === p.id ? "#111" : "#f5f5f5", color: showAdjust === p.id ? "#fff" : "#555", border: "1px solid #e5e5e5", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                      {showAdjust === p.id ? "Cancel" : "Adjust"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Adjust panel */}
      {showAdjust !== null && (
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 20, marginBottom: 24 }}>
          <h3 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, color: "#111", marginBottom: 16 }}>
            Adjust Stock — {products.find(p => p.id === showAdjust)?.name}
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: 10, alignItems: "end" }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 4 }}>Qty change (+ or -)</label>
              <input type="number" value={adjustQty} onChange={e => setAdjustQty(e.target.value)} placeholder="e.g. +10 or -2" style={{ width: "100%", padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, outline: "none" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 4 }}>Note (optional)</label>
              <input value={adjustNote} onChange={e => setAdjustNote(e.target.value)} placeholder="e.g. Restocked from supplier" style={{ width: "100%", padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, outline: "none" }} />
            </div>
            <button onClick={() => handleAdjust(showAdjust!)} style={{ padding: "9px 18px", background: "#F5C518", color: "#111", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Save</button>
          </div>
        </div>
      )}

      {/* Restock history */}
      <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 20 }}>
        <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111", marginBottom: 16 }}>Restock History</div>
        <div style={{ borderLeft: "2px solid #e5e5e5", paddingLeft: 20 }}>
          {restockHistory.map((r, i) => (
            <div key={i} style={{ position: "relative", marginBottom: 16 }}>
              <div style={{ position: "absolute", left: -25, top: 4, width: 8, height: 8, borderRadius: "50%", background: "#F5C518", border: "2px solid #fff", boxShadow: "0 0 0 1px #e5e5e5" }} />
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>{r.product} — +{r.qty} units</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{r.date} · Cost: {formatBDT(r.cost)} · Supplier: {r.supplier}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
