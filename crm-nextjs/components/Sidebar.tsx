"use client";
import {
  LayoutDashboard, Users, Briefcase, ShoppingCart, Package,
  Truck, BarChart3, Wifi, UsersRound, Settings, ShoppingBag, LogOut
} from "lucide-react";

interface Props { active: string; setActive: (s: string) => void; onLogout: () => void; }

const sections = [
  {
    label: "Asosiy",
    items: [
      { id: "dashboard", icon: LayoutDashboard, label: "Boshqaruv paneli" },
      { id: "clients", icon: Users, label: "Mijozlar", badge: "1248", badgeColor: "teal" },
      { id: "deals", icon: Briefcase, label: "Muzokaralar", badge: "34", badgeColor: "red" },
      { id: "orders", icon: ShoppingCart, label: "Buyurtmalar", badge: "12", badgeColor: "amber" },
    ]
  },
  {
    label: "Omborxona",
    items: [
      { id: "products", icon: Package, label: "Mahsulotlar" },
      { id: "delivery", icon: Truck, label: "Yetkazib berish" },
    ]
  },
  {
    label: "Tizim",
    items: [
      { id: "reports", icon: BarChart3, label: "Hisobotlar" },
      { id: "network", icon: Wifi, label: "Tarmoq Monitor", badge: "LIVE", badgeColor: "live" },
      { id: "staff", icon: UsersRound, label: "Xodimlar" },
      { id: "settings", icon: Settings, label: "Sozlamalar" },
    ]
  }
];

const badgeStyle: Record<string, React.CSSProperties> = {
  teal: { background: "rgba(52,211,153,0.12)", color: "#34d399" },
  red: { background: "rgba(239,68,68,0.12)", color: "#f87171" },
  amber: { background: "rgba(251,191,36,0.12)", color: "#fbbf24" },
  live: { background: "rgba(52,211,153,0.12)", color: "#34d399" },
};

export default function Sidebar({ active, setActive, onLogout }: Props) {
  return (
    <aside style={{
      width: 240, flexShrink: 0, background: "var(--bg-card)",
      borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column",
      position: "sticky", top: 0, height: "100vh", overflowY: "auto"
    }}>
      {/* Logo */}
      <div style={{ padding: "22px 18px 18px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 11,
            background: "var(--accent-muted)", border: "1px solid var(--accent2)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <ShoppingBag size={19} color="var(--accent2)" />
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "var(--text)", letterSpacing: -0.3 }}>
              UzCloth <span style={{ color: "var(--accent2)" }}>CRM</span>
            </div>
            <div style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: 1.5 }}>v2.0 Pro</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px" }}>
        {sections.map(sec => (
          <div key={sec.label} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: 1.5, padding: "6px 8px 4px", fontWeight: 600 }}>
              {sec.label}
            </div>
            {sec.items.map(item => {
              const isActive = active === item.id;
              return (
                <button key={item.id} onClick={() => setActive(item.id)} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10,
                  padding: "9px 10px", borderRadius: 10, cursor: "pointer",
                  background: isActive ? "var(--accent-muted)" : "transparent",
                  border: isActive ? "1px solid rgba(52,211,153,0.2)" : "1px solid transparent",
                  color: isActive ? "var(--accent2)" : "var(--text2)",
                  fontSize: 13.5, fontWeight: isActive ? 600 : 400,
                  transition: "all .15s", marginBottom: 1, textAlign: "left"
                }}
                  onMouseEnter={e => { if (!isActive) { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.03)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--text)"; } }}
                  onMouseLeave={e => { if (!isActive) { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "var(--text2)"; } }}
                >
                  <item.icon size={17} />
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 7, ...badgeStyle[item.badgeColor] }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div style={{ padding: "12px 10px", borderTop: "1px solid var(--border)" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
          borderRadius: 10, cursor: "pointer",
          transition: "background .15s"
        }}
          onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)"}
          onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "transparent"}
        >
          <div style={{
            width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
            background: "linear-gradient(135deg, #34d399, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 800, color: "#040f0a"
          }}>IR</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Rahimov Ilyosbek</div>
            <div style={{ fontSize: 10, color: "var(--accent2)", textTransform: "uppercase", letterSpacing: 0.8 }}>Super Admin</div>
          </div>
          <button onClick={onLogout} title="Chiqish" style={{
            background: "none", border: "none", cursor: "pointer", color: "var(--text3)",
            padding: 4, borderRadius: 6, transition: "color .15s", display: "flex"
          }}
            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.color = "#f87171"}
            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.color = "var(--text3)"}
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
