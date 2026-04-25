import React from "react";

export default function Header({ isDark }) {
  const textColor = isDark ? "#f0f0f0" : "#000";
  const subColor = isDark ? "#888" : "#999";
  const dividerColor = isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)";

  return (
    <header
      className="site-header"
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        padding: "20px 32px", display: "flex",
        justifyContent: "space-between", alignItems: "center",
        pointerEvents: "none",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", pointerEvents: "auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: "15px", fontWeight: "700", letterSpacing: "0.12em",
              color: textColor, textTransform: "uppercase",
              transition: "color 0.4s ease",
            }}>Three</span>
            <span style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: "15px", fontWeight: "300", letterSpacing: "0.12em",
              color: textColor, textTransform: "uppercase",
              transition: "color 0.4s ease",
            }}>Ai</span>
          </div>
          <span style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: "8px", fontWeight: "400", letterSpacing: "0.2em",
            color: subColor, textTransform: "uppercase", marginTop: "-1px",
            transition: "color 0.4s ease",
          }}>Est. 2026</span>
        </div>
      </div>

      {/* Nav */}
      <div className="header-nav" style={{ display: "flex", alignItems: "center", gap: "24px", pointerEvents: "auto" }}>
        <NavItem label="BROWSE" number="01" textColor={textColor} subColor={subColor} />
        <NavItem label="COLLECT" number="02" textColor={textColor} subColor={subColor} />
        <Divider color={dividerColor} />
        <QuoteText text="FOOTWEAR" color={subColor} />
      </div>

      <style>{`
        @media (max-width: 600px) {
          .site-header { padding: 16px 20px !important; }
          .header-nav { display: none !important; }
        }
      `}</style>
    </header>
  );
}

function NavItem({ label, number, textColor, subColor }) {
  return (
    <div
      style={{ display: "flex", alignItems: "baseline", gap: "6px", cursor: "pointer", opacity: 0.6, transition: "opacity 0.2s ease" }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = 0.6)}
    >
      <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: "9px", fontWeight: "400", color: subColor, transition: "color 0.4s ease" }}>
        {number}
      </span>
      <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: "11px", fontWeight: "500", letterSpacing: "0.08em", color: textColor, transition: "color 0.4s ease" }}>
        {label}
      </span>
    </div>
  );
}

function Divider({ color }) {
  return <div style={{ width: "1px", height: "12px", background: color, transition: "background 0.4s ease" }} />;
}

function QuoteText({ text, color }) {
  return (
    <span style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: "11px", fontWeight: "400", letterSpacing: "0.05em", color: color, opacity: 0.7, transition: "color 0.4s ease" }}>
      "{text}"
    </span>
  );
}