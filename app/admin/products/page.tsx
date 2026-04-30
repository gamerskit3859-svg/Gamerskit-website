"use client";
import { useState } from "react";
import { Plus, Edit2, Upload, Search } from "lucide-react";
import { products as initialProducts, formatBDT } from "@/lib/data";

const categories = ["All","Controllers","Headsets","Keyboards","Mice","Monitors","Accessories"];

const statusBadge = (s: string) => {
  const map: Record<string, { bg: string; color: string; text: string }> = {
    active: { bg: "#dcfce7", color: "#166534", text: "Active" },
    low_stock: { bg: "#fee2e2", color: "#991b1b", text: "Low Stock" },
    draft: { bg: "#f3f4f6", color: "#374151", text: "Draft" },
  };
  const style = map[s] || map.active;
  return <span style={{ ...style, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{style.text}</span>;
};

export default function AdminProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", category: "Controllers", price: "", cost: "", advance: "", stock: "", variants: "", description: "", brand: "" });

  const filtered = products.filter(p => {
    const matchCat = filter === "All" || p.category === filter || (filter === "Low Stock" && p.stock <= p.reorderAt);
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleEdit = (p: typeof products[0]) => {
    setEditId(p.id);
    setForm({ name: p.name, category: p.category, price: String(p.price), cost: String(p.cost), advance: String(p.advance), stock: String(p.stock), variants: p.variants.join(", "), description: p.description, brand: p.brand });
    setShowForm(true);
    setTimeout(() => document.getElementById("product-form")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleSave = () => {
    if (editId) {
      setProducts(ps => ps.map(p => p.id === editId ? { ...p, ...form, price: Number(form.price), cost: Number(form.cost), advance: Number(form.advance), stock: Number(form.stock), variants: form.variants.split(",").map(v => v.trim()) } : p));
    }
    setShowForm(false);
    setEditId(null);
    setForm({ name: "", category: "Controllers", price: "", cost: "", advance: "", stock: "", variants: "", description: "", brand: "" });
  };

  const inp = (label: string, key: string, placeholder?: string, type = "text") => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: "#555" }}>{label}</label>
      <input type={type} value={form[key as keyof typeof form]} onChange={e => update(key, e.target.value)} placeholder={placeholder} style={{ padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, background: "#fafafa", color: "#111", outline: "none" }} />
    </div>
  );

  const profit = Number(form.price) - Number(form.cost);
  const margin = Number(form.cost) > 0 ? ((profit / Number(form.price)) * 100).toFixed(1) : "0";

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Product Management</h1>
          <p style={{ fontSize: 14, color: "#888" }}>{products.length} products total</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "#fff", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", color: "#555" }}>
            <Upload size={14} /> Bulk CSV Upload
          </button>
          <button onClick={() => { setShowForm(true); setEditId(null); setForm({ name: "", category: "Controllers", price: "", cost: "", advance: "", stock: "", variants: "", description: "", brand: "" }); setTimeout(() => document.getElementById("product-form")?.scrollIntoView({ behavior: "smooth" }), 100); }} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#F5C518", color: "#111", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Syne'" }}>
            <Plus size={14} /> Add Product
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
        {[...categories, "Low Stock"].map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{ padding: "5px 14px", borderRadius: 20, border: `1px solid ${filter === c ? (c === "Low Stock" ? "#dc2626" : "#111") : "#e5e5e5"}`, background: filter === c ? (c === "Low Stock" ? "#dc2626" : "#111") : "#fff", color: filter === c ? "#fff" : "#555", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
            {c}
          </button>
        ))}
        <div style={{ marginLeft: "auto", position: "relative" }}>
          <Search size={13} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#999" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ padding: "7px 12px 7px 30px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, background: "#fff", color: "#111", outline: "none", width: 200 }} />
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, overflow: "hidden", marginBottom: 24 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa" }}>
              {["Product", "SKU", "Category", "Sell Price", "Cost", "Profit", "Stock", "Status", "Action"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#888", whiteSpace: "nowrap", borderBottom: "1px solid #eee" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => {
              const profit = p.price - p.cost;
              return (
                <tr key={p.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, background: "#f5f5f5", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{p.images[0]}</div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "#111" }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "#999" }}>{p.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "10px 14px", fontSize: 12, fontFamily: "monospace", color: "#888" }}>{p.sku}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, color: "#444" }}>{p.category}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, color: "#111" }}>{formatBDT(p.price)}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, color: "#666" }}>{formatBDT(p.cost)}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, color: "#16a34a" }}>{formatBDT(profit)}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, color: p.stock <= 2 ? "#dc2626" : p.stock <= p.reorderAt ? "#d97706" : "#16a34a" }}>
                    {p.stock} {p.stock <= p.reorderAt && "⚠"}
                  </td>
                  <td style={{ padding: "10px 14px" }}>{statusBadge(p.status)}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <button onClick={() => handleEdit(p)} style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "5px 10px", background: "#f5f5f5", border: "1px solid #e5e5e5", borderRadius: 6, fontSize: 11, cursor: "pointer", fontWeight: 500, color: "#555" }}>
                      <Edit2 size={11} /> Edit
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div id="product-form" style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 18, color: "#111" }}>{editId ? "Edit Product" : "Add New Product"}</h2>
            <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#888" }}>×</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            {inp("Product Name", "name", "e.g. PS5 DualSense Controller")}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#555" }}>Category</label>
              <select value={form.category} onChange={e => update("category", e.target.value)} style={{ padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, background: "#fafafa", color: "#111" }}>
                {categories.slice(1).map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            {inp("Selling Price (৳)", "price", "e.g. 5500", "number")}
            {inp("Cost Price (৳)", "cost", "e.g. 4200 — private", "number")}
            {inp("Min Advance (৳)", "advance", "e.g. 500", "number")}
            {inp("Stock Qty", "stock", "e.g. 12", "number")}
            {inp("Brand", "brand", "e.g. Sony")}
            {inp("Variants", "variants", "White, Black, Red — comma separated")}
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 4 }}>Description</label>
            <textarea value={form.description} onChange={e => update("description", e.target.value)} rows={3} style={{ width: "100%", padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, background: "#fafafa", color: "#111", resize: "vertical", outline: "none" }} />
          </div>
          {Number(form.price) > 0 && Number(form.cost) > 0 && (
            <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, padding: "10px 14px", marginBottom: 14 }}>
              <span style={{ fontSize: 13, color: "#166534" }}>
                Profit: <strong>{formatBDT(profit)}</strong> · Margin: <strong>{margin}%</strong>
              </span>
            </div>
          )}
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={handleSave} style={{ background: "#F5C518", color: "#111", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Syne'" }}>✓ Save Product</button>
            <button onClick={() => setShowForm(false)} style={{ background: "#f5f5f5", color: "#555", border: "1px solid #e5e5e5", borderRadius: 8, padding: "10px 16px", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
