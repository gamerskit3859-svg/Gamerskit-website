"use client";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Search, ChevronRight, Star, Shield, Truck, RefreshCw, MessageCircle, Zap, Clock } from "lucide-react";
import { products, formatBDT } from "@/lib/data";

const categories = ["All","Controllers","Headsets","Keyboards","Mice","Monitors","Accessories"];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = products.slice(0, 4);

  return (
    <div className="min-h-screen" style={{ background: "#0D0D0D", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      {/* NAV */}
      <nav style={{ background: "rgba(13,13,13,0.95)", borderBottom: "1px solid rgba(255,255,255,0.06)", position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 60, gap: 24 }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 34, height: 34, background: "#F5C518", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 14, color: "#111" }}>GK</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>GamersKit</span>
          </Link>

          <div style={{ flex: 1, display: "flex", gap: 24, justifyContent: "center" }}>
            {categories.slice(1).map(c => (
              <button key={c} onClick={() => setActiveCategory(c)} style={{ background: "none", border: "none", color: activeCategory === c ? "#F5C518" : "rgba(255,255,255,0.55)", fontSize: 13, cursor: "pointer", fontWeight: 500, padding: "4px 0", borderBottom: activeCategory === c ? "2px solid #F5C518" : "2px solid transparent", transition: "all .2s" }}>
                {c}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)" }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "7px 12px 7px 32px", color: "#fff", fontSize: 13, width: 200, outline: "none" }} />
            </div>
            <Link href="/admin" style={{ padding: "7px 14px", background: "#F5C518", color: "#111", borderRadius: 8, fontSize: 12, fontWeight: 700, textDecoration: "none", fontFamily: "'Syne', sans-serif" }}>Admin</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg, #0D0D0D 0%, #1a1a0a 50%, #0D0D0D 100%)", padding: "80px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse 60% 80% at 70% 50%, rgba(245,197,24,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(245,197,24,0.12)", border: "1px solid rgba(245,197,24,0.3)", borderRadius: 20, padding: "4px 12px", marginBottom: 20 }}>
              <Zap size={12} style={{ color: "#F5C518" }} />
              <span style={{ color: "#F5C518", fontSize: 12, fontWeight: 600 }}>Flash Sale — Eid Special</span>
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 52, lineHeight: 1.1, marginBottom: 20 }}>
              Bangladesh&apos;s<br />
              <span style={{ color: "#F5C518" }}>#1 Gaming</span><br />
              Store
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, lineHeight: 1.7, marginBottom: 32, maxWidth: 420 }}>
              100% genuine products. Controllers, headsets, keyboards & more — delivered across Bangladesh with advance booking.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} style={{ background: "#F5C518", color: "#111", border: "none", borderRadius: 10, padding: "14px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Syne', sans-serif", display: "flex", alignItems: "center", gap: 8 }}>
                <ShoppingBag size={16} /> Browse Products
              </button>
              <a href="https://wa.me/8801700000000?text=Hi+GamersKit!+I'm+interested+in+your+products" target="_blank" rel="noopener" style={{ background: "#25D366", color: "#fff", border: "none", borderRadius: 10, padding: "14px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
                <MessageCircle size={16} /> WhatsApp Order
              </a>
            </div>
            {/* Trust badges */}
            <div style={{ display: "flex", gap: 24, marginTop: 36, flexWrap: "wrap" }}>
              {[{ icon: Shield, text: "100% Genuine" }, { icon: Truck, text: "Fast Delivery" }, { icon: RefreshCw, text: "Easy Return" }, { icon: Clock, text: "Advance Booking" }].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.55)", fontSize: 13 }}>
                  <Icon size={14} style={{ color: "#F5C518" }} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero product grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {featured.map((p, i) => (
              <Link key={p.id} href={`/products/${p.id}`} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 20, textDecoration: "none", color: "#fff", transition: "all .2s", display: "block" }}>
                <div style={{ fontSize: 40, marginBottom: 10, textAlign: "center" }}>{p.images[0]}</div>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{p.name}</div>
                <div style={{ color: "#F5C518", fontWeight: 700, fontSize: 14 }}>{formatBDT(p.price)}</div>
                {p.stock <= 3 && <div style={{ color: "#ef4444", fontSize: 11, marginTop: 3 }}>Only {p.stock} left!</div>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FLASH SALE BANNER */}
      <div style={{ background: "#F5C518", padding: "12px 24px", textAlign: "center" }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "#111" }}>
          🔥 Eid Special: Use code <strong>EID2026</strong> for ৳500 off on orders above ৳5,000 — Limited time!
        </span>
      </div>

      {/* PRODUCTS */}
      <section id="products" style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 32, marginBottom: 6 }}>All Products</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>{filtered.length} products available</p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map(c => (
              <button key={c} onClick={() => setActiveCategory(c)} style={{ padding: "6px 16px", borderRadius: 20, border: `1px solid ${activeCategory === c ? "#F5C518" : "rgba(255,255,255,0.12)"}`, background: activeCategory === c ? "#F5C518" : "transparent", color: activeCategory === c ? "#111" : "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all .2s" }}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
          {filtered.map(p => (
            <Link key={p.id} href={`/products/${p.id}`} style={{ textDecoration: "none", color: "#fff" }}>
              <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, overflow: "hidden", transition: "all .2s", cursor: "pointer" }}>
                <div style={{ padding: "32px 24px", background: "rgba(255,255,255,0.02)", textAlign: "center", fontSize: 64 }}>
                  {p.images[0]}
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ fontSize: 11, color: "#F5C518", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>{p.category}</div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8, lineHeight: 1.4 }}>{p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 12 }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < Math.floor(p.rating) ? "#F5C518" : "none"} stroke={i < Math.floor(p.rating) ? "#F5C518" : "rgba(255,255,255,0.3)"} />)}
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginLeft: 4 }}>({p.reviews})</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ color: "#F5C518", fontWeight: 700, fontSize: 18 }}>{formatBDT(p.price)}</div>
                      <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12 }}>Advance: {formatBDT(p.advance)}</div>
                    </div>
                    <div>
                      {p.stock === 0 ? <span style={{ color: "#ef4444", fontSize: 12, fontWeight: 600 }}>Out of stock</span>
                        : p.stock <= 3 ? <span style={{ color: "#f97316", fontSize: 12, fontWeight: 600 }}>Only {p.stock} left!</span>
                        : <span style={{ color: "#22c55e", fontSize: 12, fontWeight: 600 }}>In stock ✓</span>}
                    </div>
                  </div>
                  <button style={{ width: "100%", marginTop: 14, background: "#F5C518", color: "#111", border: "none", borderRadius: 8, padding: "10px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "'Syne', sans-serif" }}>
                    Order Now
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PAYMENT METHODS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 60px" }}>
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "32px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
          <div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 6 }}>We accept</h3>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Pay with your preferred method</p>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[{ name: "bKash", color: "#E2136E", text: "#fff" }, { name: "Nagad", color: "#F7931E", text: "#fff" }, { name: "Rocket", color: "#8B1C8C", text: "#fff" }, { name: "Bank", color: "#1e3a5f", text: "#fff" }, { name: "COD", color: "#16a34a", text: "#fff" }].map(p => (
              <div key={p.name} style={{ background: p.color, color: p.text, padding: "8px 18px", borderRadius: 8, fontWeight: 700, fontSize: 13 }}>{p.name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER TRACKING CTA */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 60px" }}>
        <div style={{ background: "linear-gradient(135deg, rgba(245,197,24,0.12), rgba(245,197,24,0.05))", border: "1px solid rgba(245,197,24,0.2)", borderRadius: 16, padding: "40px", textAlign: "center" }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 24, marginBottom: 10 }}>Track your order</h3>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 15, marginBottom: 24 }}>Enter your phone number to see your order status</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", maxWidth: 400, margin: "0 auto" }}>
            <input placeholder="Your phone number..." style={{ flex: 1, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: "12px 16px", color: "#fff", fontSize: 14, outline: "none" }} />
            <Link href="/track" style={{ background: "#F5C518", color: "#111", border: "none", borderRadius: 10, padding: "12px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
              Track <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "40px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 30, height: 30, background: "#F5C518", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne'", fontWeight: 800, fontSize: 13, color: "#111" }}>GK</div>
            <span style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16 }}>GamersKit</span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>Bangladesh&apos;s #1 gaming store — 100% genuine products, fast delivery, easy returns</p>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 16 }}>
            <a href="https://wa.me/8801700000000" target="_blank" rel="noopener" style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, textDecoration: "none" }}>WhatsApp</a>
            <Link href="/track" style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, textDecoration: "none" }}>Track Order</Link>
            <Link href="/admin" style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, textDecoration: "none" }}>Admin Panel</Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href="https://wa.me/8801700000000?text=Hi+GamersKit!+I+want+to+order" target="_blank" rel="noopener" style={{ position: "fixed", bottom: 24, right: 24, width: 56, height: 56, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,0.4)", zIndex: 100, textDecoration: "none", fontSize: 24 }}>
        💬
      </a>
    </div>
  );
}
