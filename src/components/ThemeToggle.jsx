import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      setIsDark(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <div
      onClick={toggle}
      style={{
        position: "fixed",
        bottom: "28px",
        left: "28px",
        zIndex: 100,
        cursor: "pointer",
        width: "100px",
        height: "44px",
        borderRadius: "999px",
        background: isDark ? "#111111" : "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: isDark
          ? "0 2px 16px rgba(0,0,0,0.4)"
          : "0 2px 16px rgba(0,0,0,0.10)",
        border: isDark
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid rgba(0,0,0,0.08)",
        display: "flex",
        alignItems: "center",
        padding: "4px",
        transition: "background 0.4s ease, box-shadow 0.4s ease",
        userSelect: "none",
      }}
    >
      {/* Label */}
      <span
        style={{
          position: "absolute",
          left: isDark ? "16px" : "auto",
          right: isDark ? "auto" : "14px",
          fontSize: "13px",
          fontWeight: "600",
          color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)",
          fontFamily: "Arial, sans-serif",
          transition: "all 0.4s ease",
          pointerEvents: "none",
        }}
      >
        {isDark ? "Dark" : "Light"}
      </span>

      {/* Sliding knob */}
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          background: isDark ? "#ffffff" : "#111111",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          marginLeft: isDark ? "56px" : "0px",
          transition: "margin-left 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.4s ease",
          boxShadow: isDark
            ? "0 2px 8px rgba(0,0,0,0.5)"
            : "0 2px 8px rgba(0,0,0,0.2)",
        }}
      >
        {isDark ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#111111"/>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="5" fill="white"/>
            <line x1="12" y1="1" x2="12" y2="3" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="12" y1="21" x2="12" y2="23" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="1" y1="12" x2="3" y2="12" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="21" y1="12" x2="23" y2="12" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
        )}
      </div>
    </div>
  );
}