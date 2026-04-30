"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Star, Shield, Truck, RefreshCw, ArrowLeft, MessageCircle, ChevronRight } from "lucide-react";
import { products, formatBDT } from "@/lib/data";

export default function ProductPage() {
  const params = useParams();
  const product = products.find(p => p.id === Number(params.id));
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) return (
    <div style={{ background: "var(--background)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", color: "var(--text-primary)" }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🎮</div>
        <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 8 }}>Product not found</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>The product you're looking for doesn't exist.</p>
        <Link href="/" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 6 }}>
          <ArrowLeft size={16} /> Back to store
        </Link>
      </div>
    </div>
  );

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div style={{ background: "var(--background)", minHeight: "100vh", color: "var(--text-primary)", fontFamily: "var(--font-body)" }}>
      <nav style={{ background: "var(--surface)", borderBottom: "1px solid rgba(0,0,0,0.06)", padding: "0 24px", height: 54, display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 50 }}>
        <Link href="/" style={{ color: "var(--text-secondary)", fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 6, transition: "color 0.2s" }}>
          <ArrowLeft size={16} /> Back
        </Link>
        <span style={{ color: "rgba(0,0,0,0.2)", fontSize: 13 }}>/</span>
        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{product.name}</span>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          {/* Product image */}
          <div>
            <div style={{ background: "var(--surface-secondary)", borderRadius: 24, padding: "100px 40px", textAlign: "center", fontSize: 140, marginBottom: 20 }}>
              {product.images[0]}
            </div>
          </div>

          {/* Product info */}
          <div>
            <div style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>{product.brand} · {product.category}</div>
            <h1 style={{ fontWeight: 700, fontSize: 40, lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>{product.name}</h1>

            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
              <div style={{ display: "flex", gap: 3 }}>
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < Math.floor(product.rating) ? "#FFB800" : "none"} 
                    stroke={i < Math.floor(product.rating) ? "#FFB800" : "var(--text-tertiary)"} 
                  />
                ))}
              </div>
              <span style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>{product.rating}</span>
              <span style={{ color: "var(--text-tertiary)", fontSize: 14 }}>({product.reviews} reviews)</span>
              <span style={{ color: "var(--text-tertiary)", fontSize: 14 }}>· {product.sold} sold</span>
            </div>

            <div style={{ marginBottom: 28 }}>
              <div style={{ color: "var(--accent)", fontWeight: 700, fontSize: 40, marginBottom: 8 }}>{formatBDT(product.price)}</div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <span style={{ background: "rgba(0,113,227,0.1)", borderRadius: 8, padding: "5px 12px", fontSize: 13, color: "var(--accent)", fontWeight: 500 }}>
                  Advance: {formatBDT(product.advance)}
                </span>
                <span style={{ background: "var(--surface-secondary)", borderRadius: 8, padding: "5px 12px", fontSize: 13, color: "var(--text-secondary)" }}>
                  Remaining: {formatBDT(product.price - product.advance)}
                </span>
              </div>
            </div>

            {/* Stock */}
            <div style={{ marginBottom: 28 }}>
              {product.stock === 0 ? (
                <span style={{ background: "#fee2e2", color: "#991b1b", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>Out of Stock</span>
              ) : product.stock <= 3 ? (
                <span style={{ background: "#ffedd5", color: "#9a3412", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>Only {product.stock} units left!</span>
              ) : (
                <span style={{ background: "#dcfce7", color: "#166534", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>✓ In Stock ({product.stock} available)</span>
              )}
            </div>

            {/* Variants */}
            {product.variants.length > 0 && (
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: "var(--text-primary)" }}>Color / Variant</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {product.variants.map((v, i) => (
                    <button 
                      key={v} 
                      onClick={() => setSelectedVariant(i)} 
                      style={{ 
                        padding: "8px 18px", 
                        borderRadius: 980, 
                        border: `2px solid ${selectedVariant === i ? "var(--accent)" : "rgba(0,0,0,0.1)"}`, 
                        background: selectedVariant === i ? "var(--accent)" : "var(--surface)", 
                        color: selectedVariant === i ? "#fff" : "var(--text-secondary)", 
                        fontSize: 13, 
                        fontWeight: 500, 
                        cursor: "pointer", 
                        transition: "all 0.2s ease" 
                      }}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty */}
            <div style={{ marginBottom: 32, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>Quantity</div>
              <div style={{ display: "flex", alignItems: "center", gap: 0, background: "var(--surface-secondary)", borderRadius: 10, overflow: "hidden" }}>
                <button onClick={() => setQty(Math.max(1, qty-1))} style={{ width: 40, height: 40, background: "none", border: "none", color: "var(--text-primary)", fontSize: 18, cursor: "pointer" }}>−</button>
                <span style={{ width: 44, textAlign: "center", fontSize: 14, fontWeight: 600 }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty+1))} style={{ width: 40, height: 40, background: "none", border: "none", color: "var(--text-primary)", fontSize: 18, cursor: "pointer" }}>+</button>
              </div>
              <span style={{ color: "var(--text-secondary)", fontSize: 14 }}>Total: {formatBDT(product.price * qty)}</span>
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
              <Link 
                href="/checkout" 
                style={{ 
                  flex: 1, 
                  background: "var(--accent)", 
                  color: "#fff", 
                  border: "none", 
                  borderRadi