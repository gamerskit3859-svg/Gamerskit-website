"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Clock, BarChart3, Users, TrendingUp, Tag, Users2, Bell, Settings, LogOut, AlertTriangle } from "lucide-react";

const navItems = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard, section: "main" },
  { label: "Products", href: "/admin/products", icon: Package, section: "main" },
  { label: "All Orders", href: "/admin/orders", icon: ShoppingCart, section: "main" },
  { label: "Pending Orders", href: "/admin/orders?status=pending", icon: Clock, section: "main" },
  { label: "Inventory", href: "/admin/inventory", icon: BarChart3, section: "main" },
  { label: "Customers", href: "/admin/customers", icon: Users, section: "customers" },
  { label: "Reports", href: "/admin/reports", icon: TrendingUp, section: "customers" },
  { label: "Coupons", href: "/admin/coupons", icon: Tag, section: "settings" },
  { label: "Staff", href: "/admin/staff", icon: Users2, section: "settings" },
  { label: "Notifications", href: "/admin/notifications", icon: Bell, section: "settings", badge: 3 },
  { label: "Settings", href: "/admin/settings", icon: Settings, section: "settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F5F5F2", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Sidebar */}
      <aside style={{ width: 200, background: "#111", position: "fixed", top: 0, left: 0, bottom: 0, display: "flex", flexDirection: "column", zIndex: 50 }}>
        <div style={{ padding: "18px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, background: "#F5C518", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne'", fontWeight: 800, fontSize: 13, color: "#111" }}>GK</div>
            <div>
              <div style={{ color: "#fff", fontFamily: "'Syne'", fontWeight: 700, fontSize: 14, lineHeight: 1.2 }}>GamersKit</div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11 }}>Admin Panel</div>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "10px 0", overflowY: "auto" }}>
          {["main", "customers", "settings"].map(section => {
            const items = navItems.filter(n => n.section === section);
            const sectionLabel = { main: "MAIN", customers: "ANALYTICS", settings: "SETTINGS" }[section];
            return (
              <div key={section}>
                <div style={{ padding: "12px 16px 4px", fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em" }}>{sectionLabel}</div>
                {items.map(item => {
                  const Icon = item.icon;
                  const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href.split("?")[0]));
                  return (
                    <Link key={item.href} href={item.href} style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 14px", color: active ? "#F5C518" : "rgba(255,255,255,0.5)", textDecoration: "none", background: active ? "rgba(245,197,24,0.08)" : "transparent", borderLeft: `2px solid ${active ? "#F5C518" : "transparent"}`, fontSize: 13, fontWeight: active ? 600 : 400, transition: "all .15s" }}>
                      <Icon size={15} />
                      <span style={{ flex: 1 }}>{item.label}</span>
                      {item.badge && <span style={{ background: "#ef4444", color: "#fff", borderRadius: 10, fontSize: 10, padding: "1px 6px", fontWeight: 700 }}>{item.badge}</span>}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 28, height: 28, background: "#F5C518", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 11, color: "#111" }}>OW</div>
            <div>
              <div style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>Owner</div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10 }}>Super Admin</div>
            </div>
          </div>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.4)", fontSize: 12, textDecoration: "none" }}>
            <LogOut size={13} /> View Store
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main style={{ marginLeft: 200, flex: 1, minHeight: "100vh" }}>
        {/* Top bar */}
        <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 28px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 40 }}>
          <div style={{ fontSize: 12, color: "#999" }}>
            {pathname === "/admin" ? "Dashboard" : pathname.split("/admin/")[1]?.replace(/\//g, " › ") || "Dashboard"}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff7ed", border: "1px solid #fde68a", borderRadius: 8, padding: "4px 10px" }}>
              <AlertTriangle size={12} style={{ color: "#d97706" }} />
              <span style={{ fontSize: 12, color: "#92400e", fontWeight: 600 }}>6 low stock</span>
            </div>
            <Link href="/admin/notifications" style={{ position: "relative", color: "#666", textDecoration: "none" }}>
              <Bell size={18} />
              <span style={{ position: "absolute", top: -4, right: -4, background: "#ef4444", color: "#fff", borderRadius: "50%", width: 14, height: 14, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>3</span>
            </Link>
          </div>
        </div>
        <div style={{ padding: 28 }}>
          {children}
        </div>
      </main>
    </div>
  );
}
