"use client";
import Link from "next/link";
import { TrendingUp, ShoppingCart, Package, AlertTriangle, ChevronRight, Eye } from "lucide-react";
import { orders, products, revenueData, formatBDT } from "@/lib/data";

const StatCard = ({ label, value, change, changeType, icon: Icon, color }: { label: string; value: string; change: string; changeType: "up"|"down"|"warn"; icon: React.ElementType; color: string }) => (
  <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "18px 20px", display: "flex", gap: 14 }}>
    <div style={{ width: 44, height: 44, background: color, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Icon size={20} color="#fff" />
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 12, color: "#888", marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Syne'", color: "#111", lineHeight: 1.2 }}>{value}</div>
      <div style={{ fontSize: 12, marginTop: 3, color: changeType === "up" ? "#16a34a" : changeType === "down" ? "#dc2626" : "#d97706", fontWeight: 500 }}>{change}</div>
    </div>
  </div>
);

const statusBadge = (s: string) => {
  const map: Record<string, { bg: string; color: string }> = {
    pending: { bg: "#fef9c3", color: "#854d0e" },
    processing: { bg: "#dbeafe", color: "#1e40af" },
    delivered: { bg: "#dcfce7", color: "#166534" },
    cancelled: { bg: "#fee2e2", color: "#991b1b" },
    returned: { bg: "#f3f4f6", color: "#374151" },
  };
  const style = map[s] || map.pending;
  return <span style={{ ...style, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{s}</span>;
};

const maxRevenue = Math.max(...revenueData.map(d => d.revenue));

export default function AdminDashboard() {
  const totalRevenue = orders.filter(o => o.status === "delivered").reduce((a, o) => a + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === "pending");
  const pendingCollection = pendingOrders.reduce((a, o) => a + o.remaining, 0);
  const lowStock = products.filter(p => p.stock <= p.reorderAt);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Good morning, Owner 👋</h1>
          <p style={{ fontSize: 14, color: "#888" }}>Here&apos;s what&apos;s happening with your store today.</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select style={{ padding: "7px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, background: "#fff", color: "#111" }}>
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>This month</option>
          </select>
          <Link href="/admin/orders" style={{ background: "#F5C518", color: "#111", border: "none", borderRadius: 8, padding: "7px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer", textDecoration: "none", display: "inline-block" }}>+ Add Order</Link>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        <StatCard label="Total Revenue" value={formatBDT(totalRevenue)} change="↑ +12% this month" changeType="up" icon={TrendingUp} color="#111" />
        <StatCard label="Pending Collection" value={formatBDT(pendingCollection)} change={`${pendingOrders.length} orders pending`} changeType="warn" icon={ShoppingCart} color="#f97316" />
        <StatCard label="Products Sold" value="87" change="↑ +8 vs last month" changeType="up" icon={Package} color="#2563eb" />
        <StatCard label="Low Stock Items" value={String(lowStock.length)} change="⚠ Restock needed" changeType="down" icon={AlertTriangle} color="#dc2626" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, marginBottom: 20 }}>
        {/* Revenue chart */}
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "20px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111" }}>Revenue trend</div>
            <span style={{ fontSize: 12, color: "#888" }}>Last 6 months</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 100 }}>
            {revenueData.map(d => (
              <div key={d.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 10, color: "#888", fontWeight: 500 }}>{formatBDT(d.revenue / 1000)}k</span>
                <div style={{ width: "100%", background: "#F5C518", borderRadius: "4px 4px 0 0", height: `${(d.revenue / maxRevenue) * 70}px`, opacity: d.month === "Apr" ? 1 : 0.6, transition: "all .3s" }} />
                <span style={{ fontSize: 11, color: d.month === "Apr" ? "#111" : "#999", fontWeight: d.month === "Apr" ? 700 : 400 }}>{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Order breakdown */}
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "20px 24px" }}>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111", marginBottom: 16 }}>Orders by status</div>
          {[
            { label: "Pending", count: 24, color: "#854d0e", bg: "#fef9c3" },
            { label: "Processing", count: 11, color: "#1e40af", bg: "#dbeafe" },
            { label: "Delivered", count: 142, color: "#166534", bg: "#dcfce7" },
            { label: "Cancelled", count: 8, color: "#991b1b", bg: "#fee2e2" },
            { label: "Returned", count: 5, color: "#374151", bg: "#f3f4f6" },
          ].map(s => (
            <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid #f5f5f5" }}>
              <span style={{ fontSize: 13, color: "#444" }}>{s.label}</span>
              <span style={{ background: s.bg, color: s.color, padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{s.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Low stock alerts */}
      {lowStock.length > 0 && (
        <div style={{ background: "#fff", border: "1px solid #fde68a", borderRadius: 12, padding: "16px 20px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Syne'", fontWeight: 700, fontSize: 14, color: "#92400e" }}>
              <AlertTriangle size={16} style={{ color: "#d97706" }} /> Low Stock Alerts
            </div>
            <Link href="/admin/inventory" style={{ fontSize: 12, color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>Manage inventory →</Link>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {lowStock.map(p => (
              <div key={p.id} style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 8, padding: "6px 12px", fontSize: 13 }}>
                <span style={{ fontWeight: 600, color: "#111" }}>{p.name}</span>
                <span style={{ color: p.stock <= 2 ? "#dc2626" : "#d97706", marginLeft: 6, fontWeight: 700 }}>{p.stock} left</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent orders */}
      <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111" }}>Recent Orders</div>
          <Link href="/admin/orders" style={{ fontSize: 13, color: "#2563eb", textDecoration: "none", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>View all <ChevronRight size={14} /></Link>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa" }}>
              {["#", "Customer", "Product", "Advance", "Remaining", "Courier", "Status", "Action"].map(h => (
                <th key={h} style={{ padding: "9px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#888", whiteSpace: "nowrap", borderBottom: "1px solid #eee" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.slice(0, 5).map(o => (
              <tr key={o.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, color: "#111" }}>#{o.id}</td>
                <td style={{ padding: "10px 14px", fontSize: 13 }}>
                  <div style={{ fontWeight: 500 }}>{o.customer}</div>
                  <div style={{ fontSize: 11, color: "#888" }}>{o.phone}</div>
                </td>
                <td style={{ padding: "10px 14px", fontSize: 13 }}>{o.product}</td>
                <td style={{ padding: "10px 14px", fontSize: 13, color: "#16a34a", fontWeight: 600 }}>{formatBDT(o.advance)}</td>
                <td style={{ padding: "10px 14px", fontSize: 13, color: o.remaining > 0 ? "#dc2626" : "#16a34a", fontWeight: 600 }}>
                  {o.remaining > 0 ? formatBDT(o.remaining) : "Paid ✓"}
                </td>
                <td style={{ padding: "10px 14px", fontSize: 12, color: "#666" }}>{o.courier}</td>
                <td style={{ padding: "10px 14px" }}>{statusBadge(o.status)}</td>
                <td style={{ padding: "10px 14px" }}>
                  <Link href="/admin/orders" style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", background: "#f5f5f5", border: "1px solid #e5e5e5", borderRadius: 6, fontSize: 11, color: "#555", textDecoration: "none", fontWeight: 500 }}>
                    <Eye size={11} /> View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
