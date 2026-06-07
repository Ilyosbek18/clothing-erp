"use client";
import { useState, useEffect } from "react";
import { Users, UserCheck, Briefcase, Cloud, TrendingUp, Database, Bell } from "lucide-react";
import Sidebar from "./Sidebar";
import StatCard from "./StatCard";
import { DonutChart, AreaChartComp, CategoryBar } from "./Charts";

const clients = [
  { name: "Alisher Toshmatov", cat: "Ko'ylaklar", value: "2 450 000", status: "Faol", statusColor: "#34d399", statusBg: "rgba(52,211,153,0.1)" },
  { name: "Malika Yusupova",   cat: "Bolalar",    value: "1 890 000", status: "Yangi", statusColor: "#60a5fa", statusBg: "rgba(96,165,250,0.1)" },
  { name: "Bobur Xasanov",     cat: "Shimlar",    value: "3 200 000", status: "Taklif", statusColor: "#a78bfa", statusBg: "rgba(167,139,250,0.1)" },
  { name: "Feruza Karimova",   cat: "Kostyumlar", value: "4 750 000", status: "Faol", statusColor: "#34d399", statusBg: "rgba(52,211,153,0.1)" },
  { name: "Jasur Mirzayev",    cat: "Kurtaklar",  value: "980 000",   status: "Nofaol", statusColor: "#f87171", statusBg: "rgba(248,113,113,0.1)" },
];

const activities = [
  { icon: "👤", label: "Yangi mijoz: Alisher T.", time: "2 daqiqa avval", color: "rgba(52,211,153,0.12)", text: "#34d399" },
  { icon: "✅", label: "Buyurtma #1248 tasdiqlandi", time: "15 daqiqa avval", color: "rgba(96,165,250,0.12)", text: "#60a5fa" },
  { icon: "📄", label: "Taklif yuborildi: Bobur X.", time: "1 soat avval", color: "rgba(167,139,250,0.12)", text: "#a78bfa" },
  { icon: "⚠️", label: "Ombor: Jakket kam qoldi", time: "3 soat avval", color: "rgba(251,191,36,0.12)", text: "#fbbf24" },
  { icon: "❌", label: "Buyurtma #1241 bekor qilindi", time: "5 soat avval", color: "rgba(248,113,113,0.12)", text: "#f87171" },
];

const cpuKeys = ["barW", "barD", "barC", "barQ"];
const cpuData = {
  barW: [8, 12, 15, 10, 18, 12], barD: [22, 28, 31, 25, 35, 28],
  barC: [7, 9, 11, 8, 13, 9], barQ: [38, 45, 52, 42, 58, 45],
};
const cpuLabels = { barW: "Web Server", barD: "DB (RDS)", barC: "Redis Cache", barQ: "SQS Queue" };
const cpuColors = { barW: "#34d399", barD: "#60a5fa", barC: "#a78bfa", barQ: "#fbbf24" };

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [active, setActive] = useState("dashboard");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(p => p + 1), 2000);
    return () => clearInterval(t);
  }, []);

  const cpuIdx = tick % 6;

  return (
    <div className="slide-left" style={{ display: "flex", minHeight: "100vh", background: "var(--bg-base)" }}>
      <Sidebar active={active} setActive={setActive} onLogout={onLogout} />

      <main style={{ flex: 1, overflow: "auto" }}>
        {/* Topbar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 28px", borderBottom: "1px solid var(--border)",
          background: "var(--bg-base)", position: "sticky", top: 0, zIndex: 10
        }}>
          <div>
            <h1 style={{ fontSize: 21, fontWeight: 800, color: "var(--text)", letterSpacing: -0.4 }}>Boshqaruv Paneli</h1>
            <p style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>
              Salom, <span style={{ color: "var(--accent2)", fontWeight: 600 }}>Ilyosbek</span>! — Real-vaqt statistikasi
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {[
              { icon: <span className="pulse-dot" style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent2)", display: "inline-block" }} />, text: "VPC: Faol" },
              { icon: <Database size={13} color="var(--accent2)" />, text: "PostgreSQL: OK" },
            ].map((chip, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 6,
                background: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: 20, padding: "5px 13px", fontSize: 12, color: "var(--text2)"
              }}>
                {chip.icon} {chip.text}
              </div>
            ))}
            <div style={{
              background: "var(--bg-card)", border: "1px solid var(--border)",
              borderRadius: 20, padding: "5px 10px", cursor: "pointer"
            }}>
              <Bell size={14} color="var(--text2)" />
            </div>
          </div>
        </div>

        <div style={{ padding: "24px 28px" }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
            <StatCard icon={Users} label="Jami Mijozlar" value="1 248" sub="+12.4% bu oy" subUp accent="#34d399" accentBg="rgba(52,211,153,0.1)" topColor="#34d399" />
            <StatCard icon={UserCheck} label="Faol Hamkorlar" value="87" sub="+26.7% faol" subUp accent="#60a5fa" accentBg="rgba(96,165,250,0.1)" topColor="#60a5fa" />
            <StatCard icon={Briefcase} label="Muzokaralar" value="34" sub="-3 bu hafta" accent="#a78bfa" accentBg="rgba(167,139,250,0.1)" topColor="#a78bfa" />
            <StatCard icon={Cloud} label="Bulut Instance" value="3" sub="Auto-Scaling faol" subUp accent="#fbbf24" accentBg="rgba(251,191,36,0.1)" topColor="#fbbf24" />
          </div>

          {/* Charts row */}
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 14, marginBottom: 22 }}>
            {/* Donut */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>Mijozlar Statusi Tahlili</span>
                <span style={{ fontSize: 11, background: "rgba(52,211,153,0.12)", color: "#34d399", padding: "3px 9px", borderRadius: 8, fontWeight: 600 }}>Real-vaqt</span>
              </div>
              <DonutChart />
            </div>

            {/* CPU + area */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>Real-time Bulut CPU</span>
                <span style={{
                  fontSize: 11, padding: "3px 9px", borderRadius: 8, fontWeight: 700,
                  background: cpuData.barW[cpuIdx] > 14 ? "rgba(251,191,36,0.12)" : "rgba(248,113,113,0.12)",
                  color: cpuData.barW[cpuIdx] > 14 ? "#fbbf24" : "#f87171"
                }}>
                  {cpuData.barW[cpuIdx]}% CPU
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
                {cpuKeys.map(k => (
                  <div key={k}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text2)", marginBottom: 4 }}>
                      <span>{cpuLabels[k as keyof typeof cpuLabels]}</span>
                      <span style={{ fontWeight: 600, color: "var(--text)" }}>{cpuData[k as keyof typeof cpuData][cpuIdx]}%</span>
                    </div>
                    <div style={{ height: 5, background: "rgba(255,255,255,0.04)", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 3,
                        width: `${cpuData[k as keyof typeof cpuData][cpuIdx]}%`,
                        background: cpuColors[k as keyof typeof cpuColors],
                        transition: "width .8s ease"
                      }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 8, fontWeight: 600 }}>Oylik buyurtmalar</div>
              <AreaChartComp />
            </div>
          </div>

          {/* Bottom row */}
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 0.8fr", gap: 14 }}>
            {/* Clients table */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>So'nggi Mijozlar</span>
                <span style={{ fontSize: 11, background: "rgba(52,211,153,0.12)", color: "#34d399", padding: "3px 9px", borderRadius: 8 }}>Yangilandi</span>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
                <thead>
                  <tr>
                    {["Mijoz", "Kategoriya", "Qiymat (so'm)", "Status"].map(h => (
                      <th key={h} style={{ textAlign: "left", color: "var(--text3)", fontWeight: 600, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8, padding: "6px 10px", borderBottom: "1px solid var(--border)" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c, i) => (
                    <tr key={i} style={{ cursor: "pointer" }}
                      onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = "rgba(255,255,255,0.02)"}
                      onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = "transparent"}
                    >
                      <td style={{ padding: "10px", color: "var(--text)", fontWeight: 500, borderBottom: "1px solid rgba(26,37,53,0.5)" }}>{c.name}</td>
                      <td style={{ padding: "10px", color: "var(--text2)", borderBottom: "1px solid rgba(26,37,53,0.5)" }}>{c.cat}</td>
                      <td style={{ padding: "10px", color: "var(--accent2)", fontWeight: 600, borderBottom: "1px solid rgba(26,37,53,0.5)" }}>{c.value}</td>
                      <td style={{ padding: "10px", borderBottom: "1px solid rgba(26,37,53,0.5)" }}>
                        <span style={{ background: c.statusBg, color: c.statusColor, fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 9 }}>{c.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Activity */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 16 }}>Oxirgi Faoliyat</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {activities.map((a, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "flex-start", gap: 10,
                    padding: 10, background: "rgba(255,255,255,0.02)",
                    borderRadius: 10, border: "1px solid var(--border)"
                  }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: a.color, display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 14, flexShrink: 0
                    }}>{a.icon}</div>
                    <div>
                      <div style={{ fontSize: 12, color: "var(--text)", fontWeight: 500 }}>{a.label}</div>
                      <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 2 }}>{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category bars */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>Kategoriyalar</span>
                <TrendingUp size={14} color="var(--accent2)" />
              </div>
              <CategoryBar />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
