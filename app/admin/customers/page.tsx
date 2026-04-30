"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { customers, orders, formatBDT } from "@/lib/data";

export default function AdminCustomers() {
  const [selected, setSelected] = useState<typeof customers[0] | null>(null);
  const [search, setSearch] = useState("");

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );

  const customerOrders = selected ? orders.filter(o => o.customer === selected.name) : [];

  const badge = (s: string) => {
    const m: Record<string, [string, string]> = { pending: ["#fef9c3","#854d0e"], delivered: ["#dcfce7","#166534"], cancelled: ["#fee2e2","#991b1b"], processing: ["#dbeafe","#1e40af"], returned: ["#f3f4f6","#374151"] };
    const [bg, color] = m[s] || m.pending;
    return <span style={{ background: bg, color, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{s}</span>;
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Customers</h1>
          <p style={{ fontSize: 14, color: "#888" }}>{customers.length} customers · Click a row to view profile</p>
        </div>
        <div style={{ position: "relative" }}>
          <Search size={13} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#999" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or phone..." style={{ padding: "8px 12px 8px 30px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, outline: "none", width: 220 }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 340px" : "1fr", gap: 20 }}>
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#fafafa" }}>
                {["Customer", "Area", "Orders", "Total Spent", "Outstanding", "Tag"].map(h => (
                  <th key={h} style={{ padding: "9px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#888", borderBottom: "1px solid #eee" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} onClick={() => setSelected(c)} style={{ borderBottom: "1px solid #f5f5f5", cursor: "pointer", background: selected?.id === c.id ? "#fffbeb" : undefined }}>
                  <td style={{ padding: "11px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: "50%", background: c.tag === "VIP" ? "#111" : "#dbeafe", color: c.tag === "VIP" ? "#F5C518" : "#1e40af", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                        {c.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: "#888" }}>{c.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "11px 14px", fontSize: 13, color: "#666" }}>{c.area}</td>
                  <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 600 }}>{c.orders}</td>
                  <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 600 }}>{formatBDT(c.totalSpent)}</td>
                  <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 600, color: c.outstanding > 0 ? "#dc2626" : "#16a34a" }}>
                    {c.outstanding > 0 ? formatBDT(c.outstanding) : "✓ None"}
                  </td>
                  <td style={{ padding: "11px 14px" }}>
                    {c.tag && <span style={{ background: "#111", color: "#F5C518", padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>{c.tag}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selected && (
          <div>
            <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 20, marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: selected.tag === "VIP" ? "#111" : "#dbeafe", color: selected.tag === "VIP" ? "#F5C518" : "#1e40af", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>
                    {selected.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, color: "#111" }}>{selected.name}</div>
                    <div style={{ fontSize: 12, color: "#888" }}>Customer since {selected.since}</div>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#888" }}>×</button>
              </div>
              {[
                ["Phone", selected.phone],
                ["Area", selected.area],
                ["Total Orders", String(selected.orders)],
                ["Total Spent", formatBDT(selected.totalSpent)],
                ["Avg Order", formatBDT(Math.round(selected.totalSpent / selected.orders))],
                ["Outstanding", selected.outstanding > 0 ? formatBDT(selected.outstanding) : "None"],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #f8f8f8", fontSize: 13 }}>
                  <span style={{ color: "#888" }}>{label}</span>
                  <span style={{ fontWeight: 600, color: label === "Outstanding" && selected.outstanding > 0 ? "#dc2626" : "#111" }}>{value}</span>
                </div>
              ))}
              <a href={`https://wa.me/${selected.phone.replace(/-/g, "").replace("0", "880")}`} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, background: "#25D366", color: "#fff", borderRadius: 8, padding: "10px", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
                💬 WhatsApp {selected.name}
              </a>
            </div>

            <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 20 }}>
              <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 14, color: "#111", marginBottom: 12 }}>Order History</div>
              {customerOrders.length === 0 ? (
                <p style={{ fontSize: 13, color: "#888" }}>No orders found.</p>
              ) : customerOrders.map(o => (
                <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>#{o.id} — {o.product}</div>
                    <div style={{ fontSize: 11, color: "#888" }}>{o.date}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{formatBDT(o.total)}</div>
                    {badge(o.status)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
