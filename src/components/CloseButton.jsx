import React, { useEffect, useState, useRef } from "react";
import { Html } from "@react-three/drei";
import { useThree } from "@react-three/fiber";

export function CloseButton({
  isActive,
  position,
  onClose,
  isDark = false,
}) {
  const { gl } = useThree();
  const [shouldShow, setShouldShow] = useState(false);
  const timerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    canvasRef.current = gl.domElement;
  }, [gl]);

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (!isActive) {
      timerRef.current = setTimeout(() => {
        setShouldShow(false);
      }, 0);
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
    timerRef.current = setTimeout(() => {
      setShouldShow(true);
    }, 250);
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isActive]);

  if (!isActive) return null;

  const [x, y, z] = position;
  const borderColor = isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.8)";
  const strokeColor = isDark ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.8)";
  const bgHover = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)";

  return (
    <Html
      position={[x, y, z]}
      center
      style={{ pointerEvents: "auto", transform: "translate(-50%, -150%)" }}
      occlude
    >
      <style>{`
        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.015); }
        }
      `}</style>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        onMouseEnter={(e) => {
          if (canvasRef.current) canvasRef.current.style.cursor = "pointer";
          e.currentTarget.style.background = bgHover;
        }}
        onMouseLeave={(e) => {
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
          e.currentTarget.style.background = "transparent";
        }}
        style={{
          width: "32px",
          height: "32px",
          border: `1px solid ${borderColor}`,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          padding: 0,
          opacity: shouldShow ? 0.85 : 0,
          animation: shouldShow ? "breathe 3.14s ease-in-out infinite" : "none",
          transform: shouldShow ? "scale(1)" : "scale(0.8)",
          transition: "opacity 0.2s ease, background 0.2s ease",
          background: "transparent",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.opacity = "1";
        }}
        onMouseOut={(e) => {
          if (shouldShow) e.currentTarget.style.opacity = "0.85";
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </Html>
  );
}