import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import timeline from "../timeline.json";
import { BRAND, FONT, FONT_DISPLAY } from "../theme";
import { EMOJI_FONT, emojiFor } from "./Highlight";

/** Burned-in Azerbaijani subtitles (from timeline.json). Hidden while on-screen text covers the same line. */
export const Subtitles: React.FC<{ hideFrom?: number; y?: number; raiseUntil?: number }> = ({ hideFrom, y: baseY = 1420, raiseUntil = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (hideFrom !== undefined && t >= hideFrom) return null;
  const cue = timeline.subtitles.find((s) => t >= s.start && t < s.end);
  if (!cue) return null;
  const y = t < raiseUntil ? 1120 : baseY;
  const local = t - cue.start;
  const op = Math.min(1, local / 0.12, (cue.end - t) / 0.12);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 70, right: 150, top: y, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            opacity: op,
            transform: `translateY(${(1 - Math.min(1, local / 0.15)) * 8}px)`,
            background: "rgba(8,14,26,0.62)",
            borderRadius: 18,
            padding: "14px 26px 16px",
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 50,
            lineHeight: 1.22,
            color: BRAND.white,
            textAlign: "center",
            textShadow: "0 2px 6px rgba(0,0,0,0.55)",
            maxWidth: 860,
          }}
        >
          {cue.words.map((w, i) => (
            <span key={i} style={{ color: w.hl ? "#FF4A58" : undefined }}>
              {w.t.replace("...", "…")}
              {w.hl && emojiFor(w.t) ? <span style={{ fontFamily: EMOJI_FONT, marginLeft: 6 }}>{emojiFor(w.t)}</span> : null}
              {i < cue.words.length - 1 ? " " : ""}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Text-based AZPOL.PL logo (no official graphic logo was found in the repository). */
export const Logo: React.FC<{ size?: number; onDark?: boolean; reveal?: number }> = ({ size = 150, onDark = true, reveal = 1 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, letterSpacing: -size * 0.03, lineHeight: 1, display: "flex" }}>
      <span style={{ color: onDark ? BRAND.white : BRAND.navy, clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)` }}>AZPOL</span>
      <span style={{ color: BRAND.red, opacity: interpolate(reveal, [0.6, 1], [0, 1], { extrapolateLeft: "clamp" }) }}>.PL</span>
    </div>
    <div style={{ marginTop: size * 0.12, height: size * 0.07, width: size * 4.2 * reveal, background: BRAND.red, borderRadius: size * 0.035 }} />
  </div>
);

/** Small persistent label (e.g. reenactment disclosure, sponsored label). */
export const Pill: React.FC<{ text: string; top: number; opacity?: number; tone?: "dark" | "red" }> = ({ text, top, opacity = 1, tone = "dark" }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 30,
          color: "#fff",
          background: tone === "red" ? BRAND.red : "rgba(16,44,80,0.88)",
          padding: "10px 24px",
          borderRadius: 40,
          border: "2px solid rgba(255,255,255,0.25)",
        }}
      >
        {text}
      </div>
    </div>
  </AbsoluteFill>
);

/** Cross-fade wrapper used by each scene. */
export const FadeIn: React.FC<{ frames?: number; children: React.ReactNode; color?: string }> = ({ frames = 10, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [0, frames], [0, 1], { extrapolateRight: "clamp" }) }}>{children}</AbsoluteFill>;
};

/** Typewriter text: reveals characters from `start` at `cps` chars/sec, with blinking caret. */
export const typed = (text: string, frame: number, start: number, cps = 32, fps = 30) => {
  const n = Math.max(0, Math.floor(((frame - start) / fps) * cps));
  return text.slice(0, Math.min(text.length, n));
};

export const Caret: React.FC<{ frame: number; color?: string; show?: boolean }> = ({ frame, color = BRAND.red, show = true }) =>
  show ? <span style={{ display: "inline-block", width: "0.08em", height: "0.95em", marginLeft: "0.05em", verticalAlign: "-0.1em", background: color, opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0.2 }} /> : null;

/**
 * Scene entrance: quick punch-in (scale + blur) instead of a plain cross-fade, plus a
 * brand-coloured diagonal wipe that covers the cut.
 */
export const PunchIn: React.FC<{ children: React.ReactNode; frames?: number }> = ({ children, frames = 12 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, frames], [0, 1], { extrapolateRight: "clamp" });
  const e = 1 - Math.pow(1 - p, 3);
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p * 2.2), transform: `scale(${1.14 - 0.14 * e}) rotate(${(1 - e) * -1.2}deg)`, filter: p < 1 ? `blur(${(1 - e) * 10}px)` : undefined }}>
      {children}
    </AbsoluteFill>
  );
};

export const BrandWipe: React.FC = () => {
  const frame = useCurrentFrame(); // 0…16 around the cut (cut at 8)
  const bar = (delay: number, color: string, w: number) => {
    const x = interpolate(frame, [delay, delay + 14], [-1600, 1600], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return <div style={{ position: "absolute", top: -400, left: 0, width: w, height: 2800, background: color, transform: `translateX(${x}px) rotate(18deg)`, transformOrigin: "center" }} />;
  };
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {bar(0, BRAND.navy, 900)}
      {bar(2, BRAND.red, 120)}
      {bar(3, BRAND.white, 26)}
    </AbsoluteFill>
  );
};
