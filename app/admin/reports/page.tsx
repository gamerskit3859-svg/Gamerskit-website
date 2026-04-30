"use client";
import { orders, products, revenueData, formatBDT } from "@/lib/data";

const maxRev = Math.max(...revenueData.map(d => d.revenue));

export default function AdminReports() {
  const delivered = orders.filter(o => o.status === "delivered");
  const totalRevenue = delivered.reduce((a, o) => a + o.total, 0);
  const totalAdvance = orders.reduce((a, o) => a + o.advance, 0);
  const pendingCollection = orders.filter(o => o.status === "pending" || o.status === "processing").reduce((a, o) => a + o.remaining, 0);
  const cancelledValue = orders.filter(o => o.status === "cancelled").reduce((a, o) => a + o.advance, 0);

  const productStats = products.map(p => ({
    ...p,
    revenue: p.price * p.sold,
    profit: (p.price - p.cost) * p.sold,
  })).sort((a, b) => b.sold - a.sold);

  const grossProfit = revenueData[revenueData.length - 1].revenue - revenueData[revenueData.length - 1].cost;
  const margin = ((grossProfit / revenueData[revenueData.length - 1].revenue) * 100).toFixed(1);

  const StatCard = ({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) => (
    <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "18px 20px" }}>
      <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "'Syne'", color: color || "#111" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "#888", marginTop: 3 }}>{sub}</div>}
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Reports & Analytics</h1>
          <p style={{ fontSize: 14, color: "#888" }}>April 2026 overview</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select style={{ padding: "7px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13 }}>
            <option>April 2026</option><option>March 2026</option>
          </select>
          <button style={{ padding: "7px 16px", background: "#111", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Export PDF</button>
          <button style={{ padding: "7px 16px", background: "#F5C518", color: "#111", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Syne'" }}>Export Excel</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
        <StatCard label="Gross Revenue" value={formatBDT(184200)} />
        <StatCard label="Cost of Goods" value={formatBDT(141000)} sub="total product cost" />
        <StatCard label="Gross Profit" value={formatBDT(grossProfit)} color="#16a34a" />
        <StatCard label="Profit Margin" value={`${margin}%`} color="#16a34a" sub="of total revenue" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
        <StatCard label="Advance Collected" value={formatBDT(totalAdvance)} color="#2563eb" />
        <StatCard label="Pending Collection" value={formatBDT(pendingCollection)} color="#dc2626" sub="from active orders" />
        <StatCard label="Cancelled (loss)" value={formatBDT(cancelledValue)} color="#d97706" sub="advance forfeited" />
        <StatCard label="Orders Delivered" value={String(delivered.length)} sub="this month" />
      </div>

      {/* Revenue chart */}
      <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "20px 24px", marginBottom: 20 }}>
        <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111", marginBottom: 20 }}>Monthly Revenue vs Cost</div>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 120 }}>
          {revenueData.map(d => (
            <div key={d.month} style={{ flex: 1, display: "flex", gap: 3, alignItems: "flex-end" }}>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", background: "#F5C518", borderRadius: "3px 3px 0 0", height: `${(d.revenue / maxRev) * 100}px`, opacity: d.month === "Apr" ? 1 : 0.7 }} />
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", background: "#e5e7eb", borderRadius: "3px 3px 0 0", height: `${(d.cost / maxRev) * 100}px` }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
          {revenueData.map(d => <div key={d.month} style={{ flex: 1, textAlign: "center", fontSize: 11, color: d.month === "Apr" ? "#111" : "#888", fontWeight: d.month === "Apr" ? 700 : 400 }}>{d.month}</div>)}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 12, height: 12, background: "#F5C518", borderRadius: 2 }} /><span style={{ fontSize: 12, color: "#666" }}>Revenue</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 12, height: 12, background: "#e5e7eb", borderRadius: 2 }} /><span style={{ fontSize: 12, color: "#666" }}>Cost</span></div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 20 }}>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111", marginBottom: 16 }}>Top Products by Units Sold</div>
          {productStats.slice(0, 6).map((p, i) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: "1px solid #f5f5f5" }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#888", width: 16 }}>#{i+1}</span>
              <span style={{ fontSize: 18 }}>{p.images[0]}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                <div style={{ height: 3, background: "#f0f0f0", borderRadius: 2, marginTop: 3 }}>
                  <div style={{ height: "100%", background: "#F5C518", borderRadius: 2, width: `${(p.sold / productStats[0].sold) * 100}%` }} />
                </div>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{p.sold} sold</span>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 20 }}>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111", marginBottom: 16 }}>Most Profitable Products</div>
          {[...productStats].sort((a, b) => b.profit - a.profit).slice(0, 6).map((p, i) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: "1px solid #f5f5f5" }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#888", width: 16 }}>#{i+1}</span>
              <span style={{ fontSize: 18 }}>{p.images[0]}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "#888" }}>{formatBDT(p.price - p.cost)} / unit margin</div>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#16a34a" }}>{formatBDT(p.profit)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
