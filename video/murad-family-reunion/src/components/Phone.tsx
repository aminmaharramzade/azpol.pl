import React from "react";
import { FONT } from "../theme";

/** Logical screen size (points) – content is laid out in these units and scaled. */
export const SCREEN_W = 390;
export const SCREEN_H = 844;

/**
 * Realistic smartphone frame (generic design, no brand marks).
 * `scale` converts logical points → px. Children render inside the 390×844 screen.
 */
export const Phone: React.FC<{
  scale: number;
  glare?: number; // 0…1 position of the moving reflection
  children: React.ReactNode;
  dark?: boolean;
}> = ({ scale, glare = 0.3, children, dark = true }) => {
  const bezel = 12;
  const W = SCREEN_W + bezel * 2;
  const Hh = SCREEN_H + bezel * 2;
  return (
    <div style={{ width: W * scale, height: Hh * scale, position: "relative" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: Hh,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
        }}
      >
        {/* side buttons */}
        <div style={{ position: "absolute", left: -3, top: 170, width: 4, height: 34, borderRadius: 2, background: "#3A3A3E" }} />
        <div style={{ position: "absolute", left: -3, top: 220, width: 4, height: 62, borderRadius: 2, background: "#3A3A3E" }} />
        <div style={{ position: "absolute", left: -3, top: 292, width: 4, height: 62, borderRadius: 2, background: "#3A3A3E" }} />
        <div style={{ position: "absolute", right: -3, top: 250, width: 4, height: 96, borderRadius: 2, background: "#3A3A3E" }} />
        {/* body */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 64,
            background: "linear-gradient(135deg,#5B5B60 0%,#2A2A2E 18%,#1C1C1F 50%,#2A2A2E 82%,#606066 100%)",
            boxShadow: "0 40px 90px rgba(0,0,0,0.55), 0 8px 20px rgba(0,0,0,0.35)",
          }}
        />
        <div style={{ position: "absolute", inset: 4, borderRadius: 60, background: "#050505" }} />
        {/* screen */}
        <div
          style={{
            position: "absolute",
            left: bezel,
            top: bezel,
            width: SCREEN_W,
            height: SCREEN_H,
            borderRadius: 52,
            overflow: "hidden",
            background: dark ? "#000" : "#fff",
            fontFamily: FONT,
          }}
        >
          {children}
          {/* dynamic island */}
          <div style={{ position: "absolute", left: SCREEN_W / 2 - 62, top: 11, width: 124, height: 36, borderRadius: 18, background: "#000", zIndex: 50 }} />
          {/* glass reflection */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 60,
              pointerEvents: "none",
              background: `linear-gradient(115deg, rgba(255,255,255,0) ${glare * 100 - 22}%, rgba(255,255,255,0.10) ${glare * 100 - 8}%, rgba(255,255,255,0.03) ${glare * 100}%, rgba(255,255,255,0) ${glare * 100 + 10}%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const StatusBar: React.FC<{ time?: string; light?: boolean }> = ({ time = "21:47", light = true }) => {
  const c = light ? "#fff" : "#000";
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 54, zIndex: 40, color: c }}>
      <div style={{ position: "absolute", left: 44, top: 17, fontWeight: 600, fontSize: 16 }}>{time}</div>
      <svg style={{ position: "absolute", right: 30, top: 21 }} width={80} height={14} viewBox="0 0 80 14">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={i * 5} y={10 - i * 3} width={3.4} height={4 + i * 3} rx={1} fill={c} />
        ))}
        <path d="M 30 5 Q 38 -1 46 5 L 44 7 Q 38 2.5 32 7 Z M 34 9 Q 38 6 42 9 L 38 13 Z" fill={c} />
        <rect x={52} y={1} width={24} height={12} rx={3.5} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1} />
        <rect x={54} y={3} width={17} height={8} rx={2} fill={c} />
        <rect x={77} y={5} width={2} height={4} rx={1} fill={c} opacity={0.5} />
      </svg>
    </div>
  );
};
