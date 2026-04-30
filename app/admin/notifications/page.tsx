"use client";
import { useState } from "react";
import { notifications as initialNotifs } from "@/lib/data";

const iconMap: Record<string, { emoji: string; bg: string }> = {
  order: { emoji: "🛒", bg: "#dcfce7" },
  stock: { emoji: "📦", bg: "#fef9c3" },
  payment: { emoji: "💳", bg: "#fee2e2" },
  delivery: { emoji: "🚚", bg: "#dbeafe" },
};

const badgeMap: Record<string, { bg: string; color: string }> = {
  order: { bg: "#dbeafe", color: "#1e40af" },
  stock: { bg: "#fef9c3", color: "#854d0e" },
  payment: { bg: "#fee2e2", color: "#991b1b" },
  delivery: { bg: "#dcfce7", color: "#166534" },
};

export default function AdminNotifications() {
  const [notifs, setNotifs] = useState(initialNotifs);
  const [settings, setSettings] = useState({
    new_order: "SMS + Email + Browser",
    low_stock: "Email + Browser",
    overdue: "SMS + Email (daily)",
    daily_report: "Email at 9:00 PM",
    courier_update: "WhatsApp to customer",
  });

  const markRead = (id: number) => setNotifs(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = () => setNotifs(ns => ns.map(n => ({ ...n, read: true })));
  const unread = notifs.filter(n => !n.read).length;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 24, color: "#111", marginBottom: 4 }}>Notifications</h1>
          <p style={{ fontSize: 14, color: "#888" }}>{unread} unread · {notifs.length} total</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} style={{ padding: "7px 14px", background: "#fff", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", color: "#555" }}>
            Mark all read
          </button>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
        <div>
          <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, overflow: "hidden" }}>
            {notifs.map((n, i) => {
              const icon = iconMap[n.type] || iconMap.order;
              const badge = badgeMap[n.type] || badgeMap.order;
              return (
                <div key={n.id} onClick={() => markRead(n.id)} style={{ display: "flex", gap: 14, padding: "14px 20px", borderBottom: i < notifs.length - 1 ? "1px solid #f5f5f5" : "none", background: n.read ? "#fff" : "#fffbeb", cursor: "pointer", transition: "background .2s" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: icon.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ fontSize: 14, fontWeight: n.read ? 400 : 600, color: "#111" }}>{n.title}</div>
                      <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0, marginLeft: 12 }}>
                        {!n.read && <span style={{ background: badge.bg, color: badge.color, padding: "1px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700 }}>New</span>}
                        <span style={{ fontSize: 11, color: "#888" }}>{n.time}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 13, color: "#666", marginTop: 3 }}>{n.body}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 20, height: "fit-content" }}>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, color: "#111", marginBottom: 16 }}>Alert Preferences</div>
          {[
            { key: "new_order", label: "New order received", options: ["SMS + Email + Browser", "SMS only", "Email only", "Browser only"] },
            { key: "low_stock", label: "Low stock alert", options: ["Email + Browser", "SMS + Email", "Email only", "Disabled"] },
            { key: "overdue", label: "Overdue payment", options: ["SMS + Email (daily)", "SMS only", "Email only", "Disabled"] },
            { key: "daily_report", label: "Daily summary report", options: ["Email at 9:00 PM", "Email at 8:00 PM", "Disabled"] },
            { key: "courier_update", label: "Courier status update", options: ["WhatsApp to customer", "SMS to customer", "Disabled"] },
          ].map(({ key, label, options }) => (
            <div key={key} style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 5 }}>{label}</label>
              <select value={settings[key as keyof typeof settings]} onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))} style={{ width: "100%", padding: "8px 10px", border: "1px solid #e5e5e5", borderRadius: 8, fontSize: 12, outline: "none", background: "#fafafa" }}>
                {options.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
          <button style={{ width: "100%", background: "#F5C518", color: "#111", border: "none", borderRadius: 8, padding: "10px", fontWeight: 700, fontSize: 13, cursor: "pointer", marginTop: 4, fontFamily: "'Syne'" }}>
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
