"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle, ArrowLeft, ChevronRight } from "lucide-react";
import { products, formatBDT } from "@/lib/data";

const steps = ["Your Info", "Payment", "Confirm"];

export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", address: "", area: "Dhaka", coupon: "", payment: "bkash" });
  const [ordered, setOrdered] = useState(false);
  const product = products[0]; // demo product

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  if (ordered) return (
    <div style={{ background: "#0D0D0D", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ textAlign: "center", maxWidth: 400, padding: 32 }}>
        <CheckCircle size={64} style={{ color: "#22c55e", margin: "0 auto 20px" }} />
        <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 28, marginBottom: 12 }}>Order Placed! 🎉</h1>
        <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: 8 }}>
          Order #1043 confirmed for <strong style={{ color: "#fff" }}>{form.name}</strong>
        </p>
        <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: 28 }}>
          We&apos;ll WhatsApp you at <strong style={{ color: "#fff" }}>{form.phone}</strong> once your order is confirmed. Expected delivery: 2–5 business days.
        </p>
        <div style={{ background: "rgba(245,197,24,0.12)", border: "1px solid rgba(245,197,24,0.25)", borderRadius: 12, padding: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 4 }}>Your Order ID</div>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#F5C518" }}>#1043</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/track" style={{ flex: 1, background: "#F5C518", color: "#111", borderRadius: 10, padding: "12px", fontWeight: 700, fontSize: 14, textDecoration: "none", textAlign: "center", fontFamily: "'Syne'" }}>Track Order</Link>
          <Link href="/" style={{ flex: 1, background: "rgba(255,255,255,0.08)", color: "#fff", borderRadius: 10, padding: "12px", fontWeight: 600, fontSize: 14, textDecoration: "none", textAlign: "center", border: "1px solid rgba(255,255,255,0.12)" }}>Continue Shopping</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: "#0D0D0D", minHeight: "100vh", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <nav style={{ background: "rgba(13,13,13,0.95)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ width: 34, height: 34, background: "#F5C518", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne'", fontWeight: 800, fontSize: 14, color: "#111" }}>GK</div>
        <Link href="/" style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}><ArrowLeft size={14} />Back</Link>
        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>/</span>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Checkout</span>
      </nav>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px" }}>
        {/* Progress */}
        <div style={{ display: "flex", justifyContent: "center", gap: 0, marginBottom: 48 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: i <= step ? "#F5C518" : "rgba(255,255,255,0.08)", border: `2px solid ${i <= step ? "#F5C518" : "rgba(255,255,255,0.15)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: i <= step ? "#111" : "rgba(255,255,255,0.4)", transition: "all .3s" }}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span style={{ fontSize: 12, color: i <= step ? "#F5C518" : "rgba(255,255,255,0.4)", fontWeight: i === step ? 600 : 400 }}>{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div style={{ width: 80, height: 2, background: i < step ? "#F5C518" : "rgba(255,255,255,0.1)", margin: "0 8px", marginBottom: 20, transition: "all .3s" }} />
              )}
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32 }}>
          <div>
            {step === 0 && (
              <div>
                <h2 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Your Information</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                  {[{ label: "Full Name", key: "name", placeholder: "Your name" }, { label: "Phone Number", key: "phone", placeholder: "01XXXXXXXXX" }].map(({ label, key, placeholder }) => (
                    <div key={key}>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "rgba(255,255,255,0.7)" }}>{label}</label>
                      <input value={form[key as keyof typeof form]} onChange={e => update(key, e.target.value)} placeholder={placeholder} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "12px 14px", color: "#fff", fontSize: 14, outline: "none" }} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "rgba(255,255,255,0.7)" }}>Delivery Address</label>
                  <textarea value={form.address} onChange={e => update("address", e.target.value)} placeholder="House/Flat, Road, Area..." rows={3} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "12px 14px", color: "#fff", fontSize: 14, outline: "none", resize: "none" }} />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "rgba(255,255,255,0.7)" }}>City / Area</label>
                  <select value={form.area} onChange={e => update("area", e.target.value)} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "12px 14px", color: "#fff", fontSize: 14, outline: "none" }}>
                    {["Dhaka","Chittagong","Sylhet","Rajshahi","Khulna","Barishal","Mymensingh","Rangpur"].map(c => <option key={c} value={c} style={{ background: "#1a1a1a" }}>{c}</option>)}
                  </select>
                </div>
                <button onClick={() => setStep(1)} disabled={!form.name || !form.phone || !form.address} style={{ width: "100%", background: "#F5C518", color: "#111", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Syne'", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, opacity: (!form.name || !form.phone || !form.address) ? 0.5 : 1 }}>
                  Continue to Payment <ChevronRight size={16} />
                </button>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Payment Method</h2>
                {[{ id: "bkash", label: "bKash", color: "#E2136E", detail: "Send to: 01700-000000 (Personal)", prefix: "BK" }, { id: "nagad", label: "Nagad", color: "#F7931E", detail: "Send to: 01700-000000 (Personal)", prefix: "NG" }, { id: "cod", label: "Cash on Delivery", color: "#16a34a", detail: "Pay full amount on delivery (available in Dhaka only)", prefix: "💵" }].map(p => (
                  <div key={p.id} onClick={() => update("payment", p.id)} style={{ background: form.payment === p.id ? "rgba(245,197,24,0.08)" : "rgba(255,255,255,0.04)", border: `2px solid ${form.payment === p.id ? "#F5C518" : "rgba(255,255,255,0.08)"}`, borderRadius: 12, padding: "16px 20px", marginBottom: 12, cursor: "pointer", transition: "all .2s" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, background: p.color, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 13 }}>{p.prefix}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 15 }}>{p.label}</div>
                        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 2 }}>{p.detail}</div>
                      </div>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${form.payment === p.id ? "#F5C518" : "rgba(255,255,255,0.2)"}`, background: form.payment === p.id ? "#F5C518" : "transparent" }} />
                    </div>
                    {form.payment === p.id && p.id !== "cod" && (
                      <div style={{ marginTop: 16, background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: 14 }}>
                        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
                          1. Open {p.label} and go to <strong>Send Money</strong><br />
                          2. Enter number: <strong style={{ color: "#F5C518" }}>01700-000000</strong><br />
                          3. Amount: <strong style={{ color: "#F5C518" }}>{formatBDT(product.advance)}</strong> (advance)<br />
                          4. Reference: your phone number<br />
                          5. Take a screenshot and send to our WhatsApp
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <div style={{ marginBottom: 20, marginTop: 20 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8, color: "rgba(255,255,255,0.7)" }}>Coupon Code (optional)</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input value={form.coupon} onChange={e => update("coupon", e.target.value.toUpperCase())} placeholder="e.g. EID2026" style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "12px 14px", color: "#fff", fontSize: 14, outline: "none", fontFamily: "monospace", letterSpacing: "2px" }} />
                    <button style={{ background: "rgba(245,197,24,0.15)", color: "#F5C518", border: "1px solid rgba(245,197,24,0.3)", borderRadius: 10, padding: "12px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Apply</button>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => setStep(0)} style={{ flex: 1, background: "rgba(255,255,255,0.06)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "14px", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>← Back</button>
                  <button onClick={() => setStep(2)} style={{ flex: 2, background: "#F5C518", color: "#111", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Syne'" }}>Review Order <ChevronRight size={16} /></button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Confirm Order</h2>
                {[{ label: "Name", value: form.name }, { label: "Phone", value: form.phone }, { label: "Address", value: `${form.address}, ${form.area}` }, { label: "Payment", value: form.payment.toUpperCase() }, { label: "Advance to pay", value: formatBDT(product.advance) }, { label: "Remaining on delivery", value: formatBDT(product.price - product.advance) }].map(({ label, value }) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", fontSize: 14 }}>
                    <span style={{ color: "rgba(255,255,255,0.5)" }}>{label}</span>
                    <span style={{ fontWeight: 600, maxWidth: "60%", textAlign: "right" }}>{value}</span>
                  </div>
                ))}
                <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
                  <button onClick={() => setStep(1)} style={{ flex: 1, background: "rgba(255,255,255,0.06)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "14px", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>← Back</button>
                  <button onClick={() => setOrdered(true)} style={{ flex: 2, background: "#22c55e", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Syne'" }}>✓ Place Order</button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 24, height: "fit-content", position: "sticky", top: 80 }}>
            <h3 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Order Summary</h3>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ width: 60, height: 60, background: "rgba(255,255,255,0.06)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{product.images[0]}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.4 }}>{product.name}</div>
                <div style={{ color: "#F5C518", fontWeight: 700, fontSize: 16, marginTop: 4 }}>{formatBDT(product.price)}</div>
              </div>
            </div>
            {[{ label: "Subtotal", value: formatBDT(product.price) }, { label: "Delivery", value: "Free" }, { label: "Advance required", value: formatBDT(product.advance), highlight: true }].map(({ label, value, highlight }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 }}>
                <span style={{ color: "rgba(255,255,255,0.5)" }}>{label}</span>
                <span style={{ fontWeight: 600, color: highlight ? "#F5C518" : "#fff" }}>{value}</span>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 12, marginTop: 4, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: 700 }}>Total</span>
              <span style={{ fontWeight: 700, fontSize: 18, color: "#F5C518" }}>{formatBDT(product.price)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
