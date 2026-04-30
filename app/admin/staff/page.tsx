"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { staff as initialStaff } from "@/lib/data";

const roles = [
  { value: "super_admin", label: "Super Admin", desc: "Full access to all features", color: "#111", textColor: "#F5C518" },
  { value: "order_manager", label: "Order Manager", desc: "Manage orders, update status, assign couriers", color: "#dbeafe", textColor: "#1e40af" },
  { value: "viewer", label: "Viewer", desc: "View orders and customers only", color: "#dcfce7", textColor: "#166534" },
];

const permissions = [
  { label: "View all orders", super_admin: true, order_manager: true, viewer: true },
  { label: "Update order status", super_admin: true, order_manager: true, viewer: false },
  { label: "Assign courier", super_admin: true, order_manager: true, viewer: false },
  { label: "Add / edit products", super_admin: true, order_manager: false, viewer: false },
  { label: "View cost prices & profits", super_admin: true, order_manager: false, viewer: false },
  { label: "View reports & revenue", super_admin: true, order_manager: false, viewer: false },
  { label: "Create coupons", super_admin: true, order_manager: false, viewer: false },
  { label: "Manage staff", super_admin: true, order_manager: false, viewer: false },
  { label: "Adjust inventory", super_admin: true, order_manager: "view", viewer: false },
];

export default function AdminStaff() {
  const [staff, setStaff] = useState(initialStaff);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", role: "viewer" });

  const handleAdd = () => {
    setStaff(s => [...s, { id: s.length + 1, name: form.name, phone: form.phone, role: form.role, since: "Apr 2026" }]);
    setShowForm(false);
    setForm({ name: "", phone: "", role: "viewer" });
  };

  const handleRemove = (id: number) => {
    setStaff(s => s.filter(m => m.id !== id));
  };

  const getRoleStyle = (role: string) => roles.find(r => r.value === role) || roles[2];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Staff & Access</h1>
          <p style={{ fontSize: 14, color: "#888" }}>Manage team members and their permissions</p>
        </div>
        <button onClick={() => setShowForm(true)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#F5C518", color: "#111", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
          <Plus size={14} /> Invite Staff
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Team Members</div>
          {staff.map(m => {
            const rs = getRoleStyle(m.role);
            return (
              <div key={m.id} style={{ background: "#fff", border: `1px solid ${m.role === "super_admin" ? "#F5C518" : "#eee"}`, borderRadius: 12, padding: "16px 18px", marginBottom: 10, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: rs.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: rs.textColor, flexShrink: 0 }}>
                  {m.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#111" }}>{m.name} {m.role === "super_admin" && <span style={{ fontSize: 11, color: "#888" }}>(You)</span>}</div>
                  <div style={{ fontSize: 12, color: "#888" }}>{m.phone} · Since {m.since}</div>
                  <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{rs.desc}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <span style={{ background: rs.color, color: rs.textColor, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>{rs.label}</span>
                  {m.role !== "super_admin" && (
                    <button onClick={() => handleRemove(m.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#dc2626", display: "flex", alignItems: "center", gap: 3, fontSize: 11 }}>
                      <Trash2 size={11} /> Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {showForm && (
            <div style={{ background: "#fff", border: "2px dashed #e5e5e5", borderRadius: 12, padding: 20, marginTop: 10 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111", marginBottom: 14 }}>Invite Staff Member</div>
              {[{ label: "Name", key: "name", placeholder: "Full name" }, { label: "Phone", key: "phone", placeholder: "01XXXXXXXXX" }].map(({ label, key, placeholder }) => (
                <div key={key} style={{ marginBottom: 10 }}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 4 }}>{label}</label>
                  <input value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={placeholder} style={{ width: "100%", padding: "8px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, outline: "none" }} />
                </div>
              ))}
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 4 }}>Role</label>
                <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} style={{ width: "100%", padding: "8px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, outline: "none" }}>
                  <option value="order_manager">Order Manager</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={handleAdd} style={{ background: "#F5C518", color: "#111", border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Add Member</button>
                <button onClick={() => setShowForm(false)} style={{ background: "#f5f5f5", color: "#555", border: "1px solid #e5e5e5", borderRadius: 8, padding: "8px 14px", fontSize: 13, cursor: "pointer" }}>Cancel</button>
              </div>
            </div>
          )}
        </div>

        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, overflow: "hidden", height: "fit-content" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid #eee", fontFamily: "'Syne'", fontWeight: 700, fontSize: 14, color: "#111" }}>Permission Matrix</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#fafafa" }}>
                <th style={{ padding: "8px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#888", borderBottom: "1px solid #eee" }}>Permission</th>
                <th style={{ padding: "8px 10px", textAlign: "center", fontSize: 11, fontWeight: 600, color: "#888", borderBottom: "1px solid #eee" }}>Super Admin</th>
                <th style={{ padding: "8px 10px", textAlign: "center", fontSize: 11, fontWeight: 600, color: "#888", borderBottom: "1px solid #eee" }}>Manager</th>
                <th style={{ padding: "8px 10px", textAlign: "center", fontSize: 11, fontWeight: 600, color: "#888", borderBottom: "1px solid #eee" }}>Viewer</th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((p, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "8px 14px", fontSize: 12, color: "#444" }}>{p.label}</td>
                  {(["super_admin", "order_manager", "viewer"] as const).map(role => (
                    <td key={role} style={{ padding: "8px 10px", textAlign: "center" }}>
                      {p[role] === true ? <span style={{ color: "#16a34a", fontWeight: 700 }}>✓</span>
                        : p[role] === "view" ? <span style={{ color: "#d97706", fontSize: 11, fontWeight: 600 }}>View</span>
                        : <span style={{ color: "#dc2626", fontWeight: 700 }}>✗</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
