"use client";
import { useState } from "react";

export default function AdminSettings() {
  const [store, setStore] = useState({ name: "GamersKit", phone: "01700-000000", whatsapp: "8801700000000", address: "Dhaka, Bangladesh", fbPage: "gamerskitbd", instaHandle: "gamerskitbd" });
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const inp = (label: string, key: string, placeholder?: string) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: "#555" }}>{label}</label>
      <input value={store[key as keyof typeof store]} onChange={e => setStore(s => ({ ...s, [key]: e.target.value }))} placeholder={placeholder} style={{ padding: "9px 12px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, outline: "none", background: "#fafafa" }} />
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Settings</h1>
        <p style={{ fontSize: 14, color: "#888" }}>Store configuration and preferences</p>
      </div>

      <div style={{ display: "grid", gap: 20 }}>
        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 24 }}>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, color: "#111", marginBottom: 18 }}>Store Information</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            {inp("Store Name", "name")}
            {inp("Phone Number", "phone", "01XXXXXXXXX")}
            {inp("WhatsApp (with country code)", "whatsapp", "8801XXXXXXXXX")}
            {inp("Business Address", "address")}
            {inp("Facebook Page", "fbPage", "facebook.com/yourpage")}
            {inp("Instagram Handle", "instaHandle", "@handle")}
          </div>
          <button onClick={handleSave} style={{ background: saved ? "#16a34a" : "#F5C518", color: saved ? "#fff" : "#111", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Syne'", transition: "all .3s" }}>
            {saved ? "✓ Saved!" : "Save Changes"}
          </button>
        </div>

        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 24 }}>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, color: "#111", marginBottom: 18 }}>Delivery Partners</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
            {["Pathao", "Steadfast", "RedX", "Paperfly", "Sundarban", "Other"].map(c => (
              <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", border: "1px solid #e5e5e5", borderRadius: 8 }}>
                <input type="checkbox" defaultChecked style={{ accentColor: "#F5C518" }} />
                <span style={{ fontSize: 13, fontWeight: 500 }}>{c}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 24 }}>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, color: "#111", marginBottom: 18 }}>Payment Methods</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
            {[{ name: "bKash", color: "#E2136E" }, { name: "Nagad", color: "#F7931E" }, { name: "Rocket", color: "#8B1C8C" }, { name: "Bank Transfer", color: "#1e3a5f" }, { name: "Cash on Delivery", color: "#16a34a" }, { name: "Advance Booking", color: "#111" }].map(p => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", border: "1px solid #e5e5e5", borderRadius: 8 }}>
                <input type="checkbox" defaultChecked style={{ accentColor: p.color }} />
                <span style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
