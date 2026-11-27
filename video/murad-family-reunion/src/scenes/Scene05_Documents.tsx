import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Camera, Grade, Vignette } from "../components/Camera";
import { Face, SKIN } from "../components/Face";
import { DirectThread } from "../components/instagram/Direct";
import { MURAD_COLORS } from "../components/Murad";
import { Phone } from "../components/Phone";
import { DeskTopDown, Room } from "../components/Sets";
import { CHECKLIST } from "../content";
import { DM_SCHEDULE } from "./Scene04_InstagramDM";
import { FONT, kf, prog } from "../theme";

const Hand: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-48} y={0} width={96} height={700} rx={46} fill={MURAD_COLORS.sweater} />
    <rect x={-46} y={-6} width={92} height={26} rx={12} fill={MURAD_COLORS.sweaterShade} />
    <ellipse cx={0} cy={-40} rx={52} ry={60} fill={SKIN.murad.base} />
    <ellipse cx={-40} cy={-60} rx={18} ry={30} fill={SKIN.murad.base} transform="rotate(-30 -40 -60)" />
    <ellipse cx={10} cy={-30} rx={30} ry={32} fill={SKIN.murad.shade} opacity={0.2} />
  </g>
);

/** 46.6–54.6 s: learning, organizing (generic) documents, reviewing the chat. */
export const Scene05_Documents: React.FC = () => {
  const f = useCurrentFrame();

  // A: top-down desk (0–90)
  if (f < 90) {
    const arrange = prog(f, 14, 80);
    const hy = kf(f, [[0, 1900], [16, 1420], [40, 1380], [60, 1330], [80, 1400], [90, 1600]]);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Camera focusX={540} focusY={1000} zoom={kf(f, [[0, 1.12], [90, 1.02]])} rotate={kf(f, [[0, -3], [90, 0]])}>
          <DeskTopDown frame={f} arrange={arrange} checks={1} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <Hand x={kf(f, [[0, 560], [60, 640]])} y={hy} rot={-12} />
            <Hand x={kf(f, [[0, 960], [60, 880]])} y={hy + 40} rot={14} />
          </svg>
        </Camera>
        <Grade warm={0.2} />
        <Vignette strength={0.5} />
      </AbsoluteFill>
    );
  }

  // B: over-the-shoulder at the laptop (90–168)
  if (f < 168) {
    const g = f - 90;
    const checks = g > 26 ? 2 : 1;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Camera focusX={540} focusY={kf(g, [[0, 900], [78, 860]])} zoom={kf(g, [[0, 1.0], [78, 1.1]])}>
          <div style={{ position: "absolute", left: -1300, top: -300, width: 2200, height: 1920, transform: "scale(1.3)", filter: "blur(14px) brightness(0.55)" }}>
            <Room frame={f} />
          </div>
          {/* desk */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 1240, height: 680, background: "linear-gradient(180deg,#7E5234,#5A3A25)" }} />
          {/* laptop */}
          <div style={{ position: "absolute", left: 150, top: 470, width: 780, height: 500, borderRadius: 22, background: "#2B2E35", padding: 22, boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}>
            <div style={{ width: "100%", height: "100%", borderRadius: 8, background: "#F7F8FA", padding: "30px 34px", fontFamily: FONT, boxSizing: "border-box" }}>
              <div style={{ fontWeight: 800, fontSize: 36, color: "#102C50" }}>{CHECKLIST.title}</div>
              {CHECKLIST.items.map((t, i) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 22, fontSize: 28, color: "#1F2937", fontWeight: 500 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: i < checks ? "#2E9E5B" : "#fff", border: "2px solid #9AA3AF", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 24 }}>
                    {i < checks ? "✓" : ""}
                  </div>
                  {t}
                </div>
              ))}
              <div style={{ marginTop: 24, fontSize: 22, color: "#6B7280" }}>{CHECKLIST.footer}</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 110, top: 968, width: 860, height: 40, borderRadius: "0 0 30px 30px", background: "#3A3E47" }} />
          {/* Murad from behind (same rig) */}
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path d="M -120 1920 C -100 1420, 520 1360, 560 1920 Z" fill={MURAD_COLORS.sweater} />
            <path d="M 300 1920 C 380 1600, 520 1560, 560 1920 Z" fill={MURAD_COLORS.sweaterShade} opacity={0.5} />
            <rect x={175} y={1250} width={110} height={160} rx={40} fill={SKIN.murad.shade} />
            <g transform={`translate(230 ${1130 + Math.sin(f / 20) * 3}) scale(1.85)`}>
              <Face hair="murad" back />
            </g>
          </svg>
        </Camera>
        <Grade warm={0.15} />
        <Vignette strength={0.55} />
      </AbsoluteFill>
    );
  }

  // C: phone on the desk showing the conversation (168–240)
  const g = f - 168;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Camera focusX={540} focusY={kf(g, [[0, 960], [72, 900]])} zoom={kf(g, [[0, 1.0], [72, 1.12]])}>
        <DeskTopDown frame={f} arrange={1} checks={2} />
        <div style={{ position: "absolute", left: 250, top: 560, transform: "rotate(-6deg)" }}>
          <Phone scale={1.3} glare={kf(g, [[0, 0.2], [72, 0.6]])}>
            <DirectThread frame={400} schedule={DM_SCHEDULE} />
          </Phone>
        </div>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Hand x={kf(g, [[0, 980], [30, 880], [50, 860], [72, 900]])} y={kf(g, [[0, 1900], [30, 1430], [50, 1415], [72, 1500]])} rot={18} />
        </svg>
      </Camera>
      <Grade warm={0.2} />
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
