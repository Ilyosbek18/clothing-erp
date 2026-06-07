"use client";
import { useState, KeyboardEvent } from "react";
import { Eye, EyeOff, ShoppingBag, AlertCircle } from "lucide-react";

interface Props { onLogin: () => void; }

export default function LoginPage({ onLogin }: Props) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    if ((user === "admin" || user === "ilyosbek") && pass === "1234") {
      onLogin();
    } else {
      setError(true);
      setPass("");
      setTimeout(() => setError(false), 3000);
    }
    setLoading(false);
  };

  const onKey = (e: KeyboardEvent) => { if (e.key === "Enter") login(); };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--bg-base)", position: "relative", overflow: "hidden"
    }}>
      {/* Animated background */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `
          radial-gradient(ellipse 55% 45% at 15% 60%, rgba(52,211,153,0.06) 0%, transparent 65%),
          radial-gradient(ellipse 40% 35% at 85% 20%, rgba(99,102,241,0.05) 0%, transparent 65%)
        `
      }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
        backgroundSize: "64px 64px", opacity: 0.25
      }} />

      <div className="fade-in" style={{
        position: "relative", width: 400,
        background: "var(--bg-card)",
        border: "1px solid var(--border2)",
        borderRadius: 24, padding: "44px 40px",
        boxShadow: "0 0 80px rgba(52,211,153,0.07), 0 40px 80px rgba(0,0,0,0.6)"
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            width: 64, height: 64, margin: "0 auto 16px",
            background: "var(--accent-muted)", border: "1px solid var(--accent2)",
            borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <ShoppingBag size={28} color="var(--accent2)" />
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", letterSpacing: -0.5 }}>
            UzCloth <span style={{ color: "var(--accent2)" }}>CRM</span>
          </h1>
          <p style={{ fontSize: 11, color: "var(--text3)", marginTop: 5, textTransform: "uppercase", letterSpacing: 2 }}>
            Boshqaruv tizimi · v2.0
          </p>
        </div>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ fontSize: 11, color: "var(--text3)" }}>Tizimga kiring</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        {/* Error */}
        {error && (
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#f87171"
          }}>
            <AlertCircle size={15} /> Login yoki parol noto'g'ri!
          </div>
        )}

        {/* Username */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 11, color: "var(--text2)", marginBottom: 7, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>
            Foydalanuvchi
          </label>
          <input
            value={user} onChange={e => setUser(e.target.value)} onKeyDown={onKey}
            placeholder="ilyosbek"
            style={{
              width: "100%", padding: "11px 14px",
              background: "var(--bg-card2)", border: `1px solid ${error ? "rgba(239,68,68,0.4)" : "var(--border)"}`,
              borderRadius: 12, color: "var(--text)", fontSize: 14, outline: "none",
              transition: "border-color .2s"
            }}
            onFocus={e => e.target.style.borderColor = "var(--accent2)"}
            onBlur={e => e.target.style.borderColor = "var(--border)"}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontSize: 11, color: "var(--text2)", marginBottom: 7, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>
            Parol
          </label>
          <div style={{ position: "relative" }}>
            <input
              type={show ? "text" : "password"}
              value={pass} onChange={e => setPass(e.target.value)} onKeyDown={onKey}
              placeholder="••••••••"
              style={{
                width: "100%", padding: "11px 42px 11px 14px",
                background: "var(--bg-card2)", border: `1px solid ${error ? "rgba(239,68,68,0.4)" : "var(--border)"}`,
                borderRadius: 12, color: "var(--text)", fontSize: 14, outline: "none",
                transition: "border-color .2s"
              }}
              onFocus={e => e.target.style.borderColor = "var(--accent2)"}
              onBlur={e => e.target.style.borderColor = "var(--border)"}
            />
            <button onClick={() => setShow(!show)} style={{
              position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", cursor: "pointer", color: "var(--text3)", padding: 2
            }}>
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Button */}
        <button onClick={login} disabled={loading} style={{
          width: "100%", padding: "13px",
          background: loading ? "var(--accent-muted)" : "var(--accent2)",
          border: "none", borderRadius: 12, cursor: loading ? "wait" : "pointer",
          color: loading ? "var(--accent2)" : "#040f0a",
          fontSize: 15, fontWeight: 700, letterSpacing: 0.3,
          transition: "all .15s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8
        }}>
          {loading ? (
            <><span style={{ width: 16, height: 16, border: "2px solid var(--accent2)", borderTopColor: "transparent", borderRadius: "50%", display: "inline-block", animation: "spin 0.6s linear infinite" }} /> Kirilmoqda...</>
          ) : "Kirish →"}
        </button>

        <p style={{ textAlign: "center", marginTop: 18, fontSize: 12, color: "var(--text3)" }}>
          Demo: <span style={{ color: "var(--accent2)", fontWeight: 600 }}>ilyosbek</span> / <span style={{ color: "var(--accent2)", fontWeight: 600 }}>1234</span>
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
