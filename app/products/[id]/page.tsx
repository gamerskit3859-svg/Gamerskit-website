"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Star, Shield, Truck, RefreshCw, ArrowLeft, MessageCircle } from "lucide-react";
import { products, formatBDT } from "@/lib/data";

export default function ProductPage() {
  const params = useParams();
  const product = products.find(p => p.id === Number(params.id));
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) return (
    <div style={{ background: "#0D0D0D", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", color: "#fff" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎮</div>
        <p>Product not found</p>
        <Link href="/" style={{ color: "#F5C518", textDecoration: "none", marginTop: 12, display: "block" }}>← Back to store</Link>
      </div>
    </div>
  );

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div style={{ background: "#0D0D0D", minHeight: "100vh", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <nav style={{ background: "rgba(13,13,13,0.95)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(12px)" }}>
        <div style={{ width: 34, height: 34, background: "#F5C518", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne'", fontWeight: 800, fontSize: 14, color: "#111" }}>GK</div>
        <Link href="/" style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
          <ArrowLeft size={14} /> Back to Store
        </Link>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
          {/* Product image */}
          <div>
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "80px 40px", textAlign: "center", fontSize: 120, marginBottom: 16 }}>
              {product.images[0]}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {[...Array(4)].map((_, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${i === 0 ? "#F5C518" : "rgba(255,255,255,0.08)"}`, borderRadius: 10, padding: "20px 10px", textAlign: "center", fontSize: 28, cursor: "pointer" }}>
                  {product.images[0]}
                </div>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div>
            <div style={{ fontSize: 12, color: "#F5C518", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>{product.brand} · {product.category}</div>
            <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 32, lineHeight: 1.2, marginBottom: 16 }}>{product.name}</h1>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              <div style={{ display: "flex", gap: 2 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "#F5C518" : "none"} stroke={i < Math.floor(product.rating) ? "#F5C518" : "rgba(255,255,255,0.3)"} />)}
              </div>
              <span style={{ color: "#F5C518", fontWeight: 600, fontSize: 14 }}>{product.rating}</span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>({product.reviews} reviews)</span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>· {product.sold} sold</span>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div style={{ color: "#F5C518", fontFamily: "'Syne'", fontWeight: 700, fontSize: 36, marginBottom: 4 }}>{formatBDT(product.price)}</div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <span style={{ background: "rgba(245,197,24,0.12)", border: "1px solid rgba(245,197,24,0.25)", borderRadius: 6, padding: "4px 12px", fontSize: 13, color: "#F5C518" }}>
                  Advance: {formatBDT(product.advance)}
                </span>
                <span style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "4px 12px", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
                  Remaining: {formatBDT(product.price - product.advance)}
                </span>
              </div>
            </div>

            {/* Stock */}
            <div style={{ marginBottom: 24 }}>
              {product.stock === 0 ? (
                <span style={{ background: "#fee2e2", color: "#991b1b", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>Out of Stock</span>
              ) : product.stock <= 3 ? (
                <span style={{ background: "#fff7ed", color: "#9a3412", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>Only {product.stock} units left!</span>
              ) : (
                <span style={{ background: "rgba(22,163,74,0.15)", color: "#22c55e", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>✓ In Stock ({product.stock} available)</span>
              )}
            </div>

            {/* Variants */}
            {product.variants.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, color: "rgba(255,255,255,0.7)" }}>Color / Variant</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {product.variants.map((v, i) => (
                    <button key={v} onClick={() => setSelectedVariant(i)} style={{ padding: "7px 16px", borderRadius: 8, border: `2px solid ${selectedVariant === i ? "#F5C518" : "rgba(255,255,255,0.12)"}`, background: selectedVariant === i ? "rgba(245,197,24,0.12)" : "transparent", color: selectedVariant === i ? "#F5C518" : "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all .2s" }}>
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty */}
            <div style={{ marginBottom: 28, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>Quantity</div>
              <div style={{ display: "flex", alignItems: "center", gap: 0, background: "rgba(255,255,255,0.06)", borderRadius: 8, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
                <button onClick={() => setQty(Math.max(1, qty-1))} style={{ width: 36, height: 36, background: "none", border: "none", color: "#fff", fontSize: 16, cursor: "pointer" }}>−</button>
                <span style={{ width: 40, textAlign: "center", fontSize: 14, fontWeight: 600 }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty+1))} style={{ width: 36, height: 36, background: "none", border: "none", color: "#fff", fontSize: 16, cursor: "pointer" }}>+</button>
              </div>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>Total: {formatBDT(product.price * qty)}</span>
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
              <Link href="/checkout" style={{ flex: 1, background: "#F5C518", color: "#111", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Syne'", textAlign: "center", textDecoration: "none", display: "block" }}>
                Order Now ({formatBDT(product.advance)} advance)
              </Link>
              <a href={`https://wa.me/8801700000000?text=Hi! I want to order: ${product.name} (${product.variants[selectedVariant]})`} target="_blank" rel="noopener" style={{ padding: "14px 20px", background: "#25D366", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, textDecoration: "none" }}>
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>

            {/* Trust row */}
            <div style={{ display: "flex", gap: 20, padding: "16px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              {[{ icon: Shield, text: "100% Genuine" }, { icon: Truck, text: "Fast Delivery" }, { icon: RefreshCw, text: "Easy Return" }].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
                  <Icon size={14} style={{ color: "#F5C518" }} />{text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div style={{ marginTop: 60, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 40 }}>
          <h2 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 22, marginBottom: 16 }}>Product Description</h2>
          <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.8, fontSize: 15, maxWidth: 700 }}>{product.description}</p>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div style={{ marginTop: 60 }}>
            <h2 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 22, marginBottom: 24 }}>You may also like</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {related.map(p => (
                <Link key={p.id} href={`/products/${p.id}`} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 20, textDecoration: "none", color: "#fff", display: "block" }}>
                  <div style={{ fontSize: 40, textAlign: "center", marginBottom: 12 }}>{p.images[0]}</div>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6 }}>{p.name}</div>
                  <div style={{ color: "#F5C518", fontWeight: 700 }}>{formatBDT(p.price)}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
