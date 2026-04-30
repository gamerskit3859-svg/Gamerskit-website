"use client";
import { useState } from "react";
import { Search, Download } from "lucide-react";
import { orders as initialOrders, formatBDT } from "@/lib/data";

type Order = typeof initialOrders[0];
const statuses = ["All", "pending", "processing", "delivered", "cancelled", "returned"];
const couriers = ["Pathao", "Steadfast", "RedX", "Paperfly", "Sundarban", "Other"];

const badge = (s: string) => {
  const m: Record<string, [string, string]> = {
    pending: ["#fef9c3", "#854d0e"],
    processing: ["#dbeafe", "#1e40af"],
    delivered: ["#dcfce7", "#166534"],
    cancelled: ["#fee2e2", "#991b1b"],
    returned: ["#f3f4f6", "#374151"],
  };
  const [bg, color] = m[s] || m.pending;
  return <span style={{ background: bg, color, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{s}</span>;
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = orders.filter(o => {
    const matchStatus = filter === "All" || o.status === filter;
    const q = search.toLowerCase();
    const matchSearch = o.customer.toLowerCase().includes(q) || o.phone.includes(q) || String(o.id).includes(q) || o.product.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const updateStatus = (id: number, status: string) => {
    setOrders(os => os.map(o => o.id === id ? { ...o, status } : o));
    if (selectedOrder?.id === id) setSelectedOrder(o => o ? { ...o, status } : o);
  };

  const updateCourier = (id: number, courier: string) => {
    setOrders(os => os.map(o => o.id === id ? { ...o, courier } : o));
  };

  const counts = statuses.slice(1).reduce((acc, s) => ({ ...acc, [s]: orders.filter(o => o.status === s).length }), {} as Record<string, number>);

  return (
    <div style={{ display: "grid", gridTemplateColumns: selectedOrder ? "1fr 320px" : "1fr", gap: 20 }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>All Orders</h1>
            <p style={{ fontSize: 14, color: "#888" }}>{filtered.length} orders shown</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ position: "relative" }}>
              <Search size={13} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#999" }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Name, phone, #..." style={{ padding: "8px 12px 8px 30px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, background: "#fff", color: "#111", outline: "none", width: 200 }} />
            </div>
            <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "#F5C518", color: "#111", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
              <Download size={14} /> CSV
            </button>
          </div>
        </div>

        {/* Status filter */}
        <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{ padding: "5px 14px", borderRadius: 20, border: `1px solid ${filter === s ? "#111" : "#e5e5e5"}`, background: filter === s ? "#111" : "#fff", color: filter === s ? "#fff" : "#555", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {s === "All" ? `All (${orders.length})` : `${s} (${counts[s] || 0})`}
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#fafafa" }}>
                {["#", "Date", "Customer", "Product", "Total", "Advance", "Remaining", "Courier", "Status", "Actions"].map(h => (
                  <th key={h} style={{ padding: "9px 12px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#888", whiteSpace: "nowrap", borderBottom: "1px solid #eee" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id} onClick={() => setSelectedOrder(o)} style={{ borderBottom: "1px solid #f5f5f5", cursor: "pointer", background: selectedOrder?.id === o.id ? "#fffbeb" : undefined }}>
                  <td style={{ padding: "9px 12px", fontSize: 13, fontWeight: 600, color: "#111" }}>#{o.id}</td>
                  <td style={{ padding: "9px 12px", fontSize: 12, color: "#666" }}>{o.date.slice(5)}</td>
                  <td style={{ padding: "9px 12px" }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{o.customer}</div>
                    <div style={{ fontSize: 11, color: "#888" }}>{o.phone}</div>
                  </td>
                  <td style={{ padding: "9px 12px", fontSize: 12, color: "#444", maxWidth: 130 }}>{o.product} ×{o.qty}</td>
                  <td style={{ padding: "9px 12px", fontSize: 13, fontWeight: 600 }}>{formatBDT(o.total)}</td>
                  <td style={{ padding: "9px 12px", fontSize: 13, color: "#16a34a", fontWeight: 600 }}>{formatBDT(o.advance)}</td>
                  <td style={{ padding: "9px 12px", fontSize: 13, fontWeight: 600, color: o.remaining > 0 ? "#dc2626" : "#16a34a" }}>
                    {o.remaining > 0 ? formatBDT(o.remaining) : "✓ Paid"}
                  </td>
                  <td style={{ padding: "9px 12px" }} onClick={e => e.stopPropagation()}>
                    <select value={o.courier} onChange={e => updateCourier(o.id, e.target.value)} style={{ fontSize: 11, padding: "3px 6px", border: "1px solid #e5e5e5", borderRadius: 5, background: "#fafafa", color: "#444" }}>
                      {couriers.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: "9px 12px" }}>{badge(o.status)}</td>
                  <td style={{ padding: "9px 12px" }} onClick={e => e.stopPropagation()}>
                    <div style={{ display: "flex", gap: 4 }}>
                      {o.status === "pending" && (
                        <button onClick={() => updateStatus(o.id, "processing")} style={{ padding: "3px 8px", background: "#dbeafe", color: "#1e40af", border: "none", borderRadius: 5, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Process</button>
                      )}
                      {o.status === "processing" && (
                        <button onClick={() => updateStatus(o.id, "delivered")} style={{ padding: "3px 8px", background: "#dcfce7", color: "#166534", border: "none", borderRadius: 5, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>✓ Deliver</button>
                      )}
                      {(o.status === "pending" || o.status === "processing") && (
                        <button onClick={() => updateStatus(o.id, "cancelled")} style={{ padding: "3px 8px", background: "#fee2e2", color: "#991b1b", border: "none", borderRadius: 5, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order detail panel */}
      {selectedOrder && (
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 20, height: "fit-content", position: "sticky", top: 80 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, color: "#111" }}>Order #{selectedOrder.id}</div>
            <button onClick={() => setSelectedOrder(null)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#888" }}>×</button>
          </div>
          {badge(selectedOrder.status)}
          <div style={{ marginTop: 16 }}>
            {[
              ["Customer", selectedOrder.customer],
              ["Phone", selectedOrder.phone],
              ["Area", selectedOrder.area],
              ["Product", `${selectedOrder.product} ×${selectedOrder.qty}`],
              ["Order Date", selectedOrder.date],
              ["Total", formatBDT(selectedOrder.total)],
              ["Advance Paid", formatBDT(selectedOrder.advance)],
              ["Remaining", formatBDT(selectedOrder.remaining)],
              ["Courier", selectedOrder.courier],
              ["Tracking #", selectedOrder.trackingId || "Not assigned yet"],
            ].map(([label, value]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #f5f5f5", fontSize: 13 }}>
                <span style={{ color: "#888" }}>{label}</span>
                <span style={{ fontWeight: 500, textAlign: "right", maxWidth: "60%" }}>{value}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#888", marginBottom: 8 }}>Update Status</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {statuses.slice(1).map(s => (
                <button key={s} onClick={() => updateStatus(selectedOrder.id, s)} style={{ padding: "5px 10px", border: `1px solid ${selectedOrder.status === s ? "#111" : "#e5e5e5"}`, borderRadius: 6, background: selectedOrder.status === s ? "#111" : "#fff", color: selectedOrder.status === s ? "#fff" : "#555", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <a href={`https://wa.me/${selectedOrder.phone.replace(/-/g, "").replace("0", "880")}`} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, background: "#25D366", color: "#fff", borderRadius: 8, padding: "10px", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
            💬 WhatsApp {selectedOrder.customer}
          </a>
        </div>
      )}
    </div>
  );
}
