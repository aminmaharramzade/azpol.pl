import React from "react";
import { AbsoluteFill } from "remotion";
import { Phone, SCREEN_H, SCREEN_W } from "./Phone";
import { Room } from "./Sets";
import { SKIN } from "./Face";
import { MURAD_COLORS } from "./Murad";

export const PHONE_SCALE = 1.3;
export const PHONE_W = (SCREEN_W + 24) * PHONE_SCALE;
export const PHONE_H = (SCREEN_H + 24) * PHONE_SCALE;
export const PHONE_LEFT = (1080 - PHONE_W) / 2;
export const PHONE_TOP = 250;

/** Convert a point on the phone screen (logical pt) to world px in a PhoneShot. */
export const screenToWorld = (x: number, y: number) => ({
  x: PHONE_LEFT + (12 + x) * PHONE_SCALE,
  y: PHONE_TOP + (12 + y) * PHONE_SCALE,
});

/**
 * The phone held by Murad in his living room (blurred background, warm light),
 * with his hands (same rig colours) holding it — the realistic UI sits inside.
 */
export const PhoneShot: React.FC<{ frame: number; glare?: number; tilt?: number; noBg?: boolean; children: React.ReactNode }> = ({
  frame,
  glare = 0.3,
  tilt = 0,
  noBg = false,
  children,
}) => {
  const skin = SKIN.murad;
  const bob = Math.sin(frame / 35) * 4;
  return (
    <AbsoluteFill>
      {/* blurred room behind */}
      {!noBg && <PhoneShotBg frame={frame} />}
      <div style={{ position: "absolute", left: PHONE_LEFT, top: PHONE_TOP + bob, transform: `rotate(${tilt}deg)`, transformOrigin: "50% 80%" }}>
        {/* hand behind phone (palm + fingers on the left edge) */}
        <svg width={PHONE_W + 200} height={PHONE_H + 400} style={{ position: "absolute", left: -100, top: 0, overflow: "visible" }}>
          <rect x={PHONE_W + 40} y={PHONE_H - 120} width={210} height={560} rx={100} fill={MURAD_COLORS.sweater} transform={`rotate(-18 ${PHONE_W + 140} ${PHONE_H})`} />
          <ellipse cx={PHONE_W + 70} cy={PHONE_H - 40} rx={120} ry={150} fill={skin.base} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={70} y={PHONE_H * 0.55 + i * 70} width={70} height={52} rx={26} fill={skin.base} />
          ))}
        </svg>
        <Phone scale={PHONE_SCALE} glare={glare}>
          {children}
        </Phone>
        {/* thumb in front */}
        <svg width={PHONE_W + 200} height={PHONE_H + 200} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <ellipse cx={PHONE_W + 6} cy={PHONE_H * 0.78} rx={44} ry={86} fill={skin.base} transform={`rotate(28 ${PHONE_W + 6} ${PHONE_H * 0.78})`} />
          <ellipse cx={PHONE_W - 8} cy={PHONE_H * 0.74} rx={22} ry={30} fill="#F6CBA8" opacity={0.7} transform={`rotate(28 ${PHONE_W - 8} ${PHONE_H * 0.74})`} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/** Tap ripple drawn in world px */
export const Tap: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) =>
  t <= 0 || t >= 1 ? null : (
    <div
      style={{
        position: "absolute",
        left: x - 50,
        top: y - 50,
        width: 100,
        height: 100,
        borderRadius: 50,
        border: "4px solid rgba(255,255,255,0.85)",
        background: "rgba(255,255,255,0.25)",
        transform: `scale(${0.4 + t * 0.9})`,
        opacity: 1 - t,
      }}
    />
  );

/** The blurred living-room background used behind the hand-held phone. */
export const PhoneShotBg: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -900, top: -200, width: 2200, height: 1920, transform: "scale(1.2)", filter: "blur(18px) brightness(0.6)" }}>
      <Room frame={frame} />
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(120,160,255,0.18), rgba(0,0,0,0.35) 80%)" }} />
  </AbsoluteFill>
);
