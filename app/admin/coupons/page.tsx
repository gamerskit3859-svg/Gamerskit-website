"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { coupons as initialCoupons, formatBDT } from "@/lib/data";

type Coupon = { id: number; code: string; type: string; value: number; minOrder: number; used: number; maxUses: number | null; expiry: string | null; status: string; appliesTo: string; };

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons as Coupon[]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ code: "", type: "fixed", value: "", minOrder: "", maxUses: "", expiry: "", appliesTo: "all" });
  const u = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleCreate = () => {
    setCoupons(cs => [...cs, { id: cs.length + 1, code: form.code.toUpperCase(), type: form.type, value: Number(form.value), minOrder: Number(form.minOrder), used: 0, maxUses: form.maxUses ? Number(form.maxUses) : null, expiry: form.expiry || null, status: "active", appliesTo: form.appliesTo }]);
    setShowForm(false);
    setForm({ code: "", type: "fixed", value: "", minOrder: "", maxUses: "", expiry: "", appliesTo: "all" });
  };

  const toggleStatus = (id: number) => {
    setCoupons(cs => cs.map(c => c.id === id ? { ...c, status: c.status === "active" ? "disabled" : "active" } : c));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Coupons & Discounts</h1>
          <p style={{ fontSize: 14, color: "#888" }}>{coupons.filter(c => c.status === "active").length} active coupons</p>
        </div>
        <button onClick={() => setShowForm(true)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#F5C518", color: "#111", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Syne'" }}>
          <Plus size={14} /> Create Coupon
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
        {coupons.map(c => (
          <div key={c.id} style={{ background: "#fff", border: `2px dashed ${c.status === "active" ? "#e5e5e5" : "#f0f0f0"}`, borderRadius: 12, padding: 20, opacity: c.status === "expired" ? 0.6 : 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 22, letterSpacing: "3px", color: "#111" }}>{c.code}</div>
                <div style={{ fontSize: 13, color: "#555", marginTop: 6 }}>
                  {c.type === "fixed" ? formatBDT(c.value) : `${c.value}%`} off
                  {c.minOrder > 0 ? ` on orders above ${formatBDT(c.minOrder)}` : ""}
                </div>
                <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
                  Used {c.used}{c.maxUses ? `/${c.maxUses}` : ""} times
                  {c.expiry ? ` · Expires ${c.expiry}` : " · No expiry"}
                </div>
                {c.maxUses && (
                  <div style={{ height: 3, background: "#f0f0f0", borderRadius: 2, width: 140, marginTop: 8 }}>
                    <div style={{ height: "100%", background: "#F5C518", borderRadius: 2, width: `${Math.min(100, (c.used / c.maxUses) * 100)}%` }} />
                  </div>
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <span style={{ background: c.status === "active" ? "#dcfce7" : c.status === "expired" ? "#fee2e2" : "#f3f4f6", color: c.status === "active" ? "#166534" : c.status === "expired" ? "#991b1b" : "#374151", padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{c.status}</span>
                {c.status !== "expired" && (
                  <button onClick={() => toggleStatus(c.id)} style={{ fontSize: 11, padding: "3px 10px", background: "#f5f5f5", border: "1px solid #e5e5e5", borderRadius: 6, cursor: "pointer", color: "#555", fontWeight: 600 }}>
                    {c.status === "active" ? "Disable" : "Enable"}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 18, color: "#111" }}>Create New Coupon</h2>
            <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#888" }}>×</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            {[{ label: "Coupon Code", key: "code", placeholder: "e.g. EID2026" }].map(({ label, key, placeholder }) => (
              <div key={key} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#555" }}>{label}</label>
                <input value={form[key as keyof typeof form] || ""} onChange={e => u(key, e.target.value)} placeholder={placeholder} style={{ padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, fontFamily: "monospace", letterSpacing: "2px", fontWeight: 700, outline: "none" }} />
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#555" }}>Discount Type</label>
              <select value={form.type} onChange={e => u("type", e.target.value)} style={{ padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, outline: "none" }}>
                <option value="fixed">Fixed Amount (৳)</option>
                <option value="percent">Percentage (%)</option>
                <option value="free_delivery">Free Delivery</option>
              </select>
            </div>
            {[{ label: "Value", key: "value", placeholder: "e.g. 500 or 10" }, { label: "Min Order (৳)", key: "minOrder", placeholder: "0 = no minimum" }, { label: "Max Uses", key: "maxUses", placeholder: "blank = unlimited" }, { label: "Expiry Date", key: "expiry", placeholder: "YYYY-MM-DD" }].map(({ label, key, placeholder }) => (
              <div key={key} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#555" }}>{label}</label>
                <input value={form[key as keyof typeof form] || ""} onChange={e => u(key, e.target.value)} placeholder={placeholder} style={{ padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, outline: "none" }} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={handleCreate} disabled={!form.code || !form.value} style={{ background: "#F5C518", color: "#111", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Syne'", opacity: (!form.code || !form.value) ? 0.5 : 1 }}>Create Coupon</button>
            <button onClick={() => setShowForm(false)} style={{ background: "#f5f5f5", color: "#555", border: "1px solid #e5e5e5", borderRadius: 8, padding: "10px 16px", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
