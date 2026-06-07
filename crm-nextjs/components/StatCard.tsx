"use client";
import { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  label: string;
  value: string;
  sub: string;
  subUp?: boolean;
  accent: string;
  accentBg: string;
  topColor: string;
}

export default function StatCard({ icon: Icon, label, value, sub, subUp, accent, accentBg, topColor }: Props) {
  return (
    <div style={{
      background: "var(--bg-card)", border: "1px solid var(--border)",
      borderRadius: 16, padding: "20px 20px 18px", cursor: "pointer",
      transition: "border-color .2s, transform .15s", position: "relative", overflow: "hidden"
    }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border2)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: topColor, borderRadius: "16px 16px 0 0" }} />
      <div style={{ width: 40, height: 40, borderRadius: 11, background: accentBg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
        <Icon size={20} color={accent} />
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, color: "var(--text)", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12.5, color: "var(--text2)", marginTop: 6 }}>{label}</div>
      <div style={{ fontSize: 11, color: subUp ? "var(--accent2)" : "#f87171", marginTop: 8, display: "flex", alignItems: "center", gap: 4 }}>
        {subUp ? "↑" : "↓"} {sub}
      </div>
    </div>
  );
}
