"use client";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid
} from "recharts";

const donutData = [
  { name: "Yangi (Lead)", value: 22, color: "#34d399" },
  { name: "Bog'lanilgan", value: 18, color: "#fbbf24" },
  { name: "Taklif", value: 20, color: "#a78bfa" },
  { name: "Faol", value: 28, color: "#4ade80" },
  { name: "Faol Emas", value: 12, color: "#f87171" },
];

const lineData = [
  { month: "Yan", value: 42 }, { month: "Fev", value: 68 },
  { month: "Mar", value: 55 }, { month: "Apr", value: 89 },
  { month: "May", value: 73 }, { month: "Iyn", value: 112 },
];

const barData = [
  { name: "Ko'ylaklar", value: 38 }, { name: "Shimlar", value: 25 },
  { name: "Kostyum", value: 18 }, { name: "Kurtaklar", value: 12 },
  { name: "Bolalar", value: 7 },
];

export function DonutChart() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <ResponsiveContainer width={180} height={180}>
        <PieChart>
          <Pie data={donutData} cx="50%" cy="50%" innerRadius={52} outerRadius={78} dataKey="value" stroke="none">
            {donutData.map((d, i) => <Cell key={i} fill={d.color} />)}
          </Pie>
          <Tooltip formatter={(v) => [`${v}%`]} contentStyle={{ background: "#0d1117", border: "1px solid #1a2535", borderRadius: 8, fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {donutData.map((d) => (
          <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text2)" }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: d.color, flexShrink: 0 }} />
            <span style={{ flex: 1 }}>{d.name}</span>
            <span style={{ fontWeight: 700, color: "var(--text)" }}>{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AreaChartComp() {
  return (
    <ResponsiveContainer width="100%" height={90}>
      <AreaChart data={lineData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#1a2535" strokeDasharray="3 3" />
        <XAxis dataKey="month" tick={{ fill: "var(--text3)", fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "var(--text3)", fontSize: 10 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid #1a2535", borderRadius: 8, fontSize: 12 }} />
        <Area type="monotone" dataKey="value" stroke="#34d399" strokeWidth={2} fill="url(#areaGrad)" dot={{ fill: "#34d399", r: 3 }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function CategoryBar() {
  const max = Math.max(...barData.map(d => d.value));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {barData.map((d) => (
        <div key={d.name}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text2)", marginBottom: 4 }}>
            <span>{d.name}</span><span style={{ color: "var(--text)", fontWeight: 600 }}>{d.value}%</span>
          </div>
          <div style={{ height: 6, background: "rgba(255,255,255,0.05)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 3,
              width: `${(d.value / max) * 100}%`,
              background: "linear-gradient(90deg, #34d399, #6ee7b7)",
              transition: "width 1s ease"
            }} />
          </div>
        </div>
      ))}
    </div>
  );
}
