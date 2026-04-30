"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Package, CheckCircle, Truck, Home } from "lucide-react";
import { orders } from "@/lib/data";

const statusSteps = [
  { key: "placed", label: "Order Placed", icon: Package },
  { key: "confirmed", label: "Confirmed", icon: CheckCircle },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Home },
];

const getStatusStep = (status: string) => {
  if (status === "delivered") return 4;
  if (status === "processing") return 2;
  if (status === "pending") return 1;
  return 0;
};

export default function TrackPage() {
  const [phone, setPhone] = useState("");
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState<typeof orders>([]);

  const handleSearch = () => {
    const found = orders.filter(o => o.phone.replace(/-/g, "").includes(phone.replace(/-/g, "")));
    setResults(found);
    setSearched(true);
  };

  return (
    <div style={{ background: "#0D0D0D", minHeight: "100vh", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <nav style={{ background: "rgba(13,13,13,0.95)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", gap: 16 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 34, height: 34, background: "#F5C518", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne'", fontWeight: 800, fontSize: 14, color: "#111" }}>GK</div>
          <span style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, color: "#fff" }}>GamersKit</span>
        </Link>
        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>/</span>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Order Tracking</span>
      </nav>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>📦</div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 36, marginBottom: 12 }}>Track Your Order</h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16 }}>Enter your phone number to see your order status</p>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 40 }}>
          <div style={{ position: "relative", flex: 1 }}>
            <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)" }} />
            <input value={phone} onChange={e => setPhone(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()} placeholder="Enter your phone number (e.g. 01711234567)" style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "14px 14px 14px 44px", color: "#fff", fontSize: 15, outline: "none" }} />
          </div>
          <button onClick={handleSearch} style={{ background: "#F5C518", color: "#111", border: "none", borderRadius: 12, padding: "14px 24px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Syne'" }}>Track</button>
        </div>

        {searched && results.length === 0 && (
          <div style={{ textAlign: "center", padding: "48px 0", color: "rgba(255,255,255,0.5)" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 16 }}>No orders found for this phone number.</p>
            <p style={{ fontSize: 14, marginTop: 8 }}>Try: 01711-234567 or 01812-345678</p>
          </div>
        )}

        {results.map(order => {
          const stepIndex = getStatusStep(order.status);
          return (
            <div key={order.id} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 28, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <div>
                  <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 20, marginBottom: 4 }}>Order #{order.id}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>{order.product} × {order.qty}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginTop: 2 }}>Placed: {order.date}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "#F5C518", fontWeight: 700, fontSize: 18 }}>৳{order.total.toLocaleString()}</div>
                  {order.remaining > 0 ? (
                    <div style={{ color: "#ef4444", fontSize: 13, marginTop: 2 }}>৳{order.remaining.toLocaleString()} remaining</div>
                  ) : (
                    <div style={{ color: "#22c55e", fontSize: 13, marginTop: 2 }}>✓ Fully paid</div>
                  )}
                </div>
              </div>

              {/* Status timeline */}
              <div style={{ display: "flex", justifyContent: "space-between", position: "relative", marginBottom: 28 }}>
                <div style={{ position: "absolute", top: 18, left: "8%", right: "8%", height: 2, background: "rgba(255,255,255,0.08)" }} />
                <div style={{ position: "absolute", top: 18, left: "8%", height: 2, background: "#F5C518", width: `${Math.min(100, (stepIndex / 3) * 84)}%`, transition: "width 1s ease" }} />
                {statusSteps.map((s, i) => {
                  const Icon = s.icon;
                  const done = i < stepIndex;
                  const active = i === stepIndex;
                  return (
                    <div key={s.key} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 1 }}>
                      <div style={{ width: 38, height: 38, borderRadius: "50%", background: done || active ? "#F5C518" : "rgba(255,255,255,0.08)", border: `2px solid ${done || active ? "#F5C518" : "rgba(255,255,255,0.15)"}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all .3s" }}>
                        {done ? <span style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>✓</span> : <Icon size={16} style={{ color: active ? "#111" : "rgba(255,255,255,0.4)" }} />}
                      </div>
                      <span style={{ fontSize: 11, color: done || active ? "#F5C518" : "rgba(255,255,255,0.35)", fontWeight: 600, textAlign: "center" }}>{s.label}</span>
                    </div>
                  );
                })}
              </div>

              {order.courier && order.trackingId && (
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 2 }}>Courier</div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{order.courier} — {order.trackingId}</div>
                  </div>
                  <span style={{ background: "rgba(245,197,24,0.12)", color: "#F5C518", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>Track on {order.courier}</span>
                </div>
              )}
            </div>
          );
        })}

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 12 }}>Need help with your order?</p>
          <a href="https://wa.me/8801700000000" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#25D366", color: "#fff", padding: "10px 24px", borderRadius: 10, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
            💬 WhatsApp Support
          </a>
        </div>
      </div>
    </div>
  );
}
