import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Camera, Grade, Vignette } from "../components/Camera";
import { Murad } from "../components/Murad";
import { Caret, Logo, typed } from "../components/Overlay";
import { SCREEN_H, SCREEN_W } from "../components/Phone";
import { PhoneShot } from "../components/PhoneShot";
import { FamilyPhoto, FLOOR_Y, Room, ROOM_W, SofaBack, SofaFront } from "../components/Sets";
import { ENDING } from "../content";
import { BRAND, FONT, kf, prog } from "../theme";

/** 54.6–64.6 s: hope (no promised result) → AZPOL.PL brand ending. */
export const Scene06_Ending: React.FC = () => {
  const f = useCurrentFrame();
  const quoteIn = prog(f, 4, 12) * (1 - prog(f, 166, 176));
  const brandIn = prog(f, 166, 180);

  const quote = (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 1330,
          left: 70,
          right: 150,
          opacity: quoteIn,
          transform: `scale(${1.08 - 0.08 * prog(f, 4, 16)})`,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 50,
          lineHeight: 1.25,
          color: "#fff",
          textAlign: "center",
          textShadow: "0 3px 14px rgba(0,0,0,0.6)",
          background: "rgba(16,44,80,0.72)",
          borderRadius: 22,
          padding: "22px 28px",
        }}
      >
        {(() => {
          const q = typed(ENDING.quote, f, 8, 30);
          const key = "düzgün məlumat";
          const i = ENDING.quote.indexOf(key);
          const a = q.slice(0, i), b = q.slice(i, i + key.length), c = q.slice(i + key.length);
          return (
            <>
              {a}
              <span style={{ color: "#FF4A58" }}>{b}</span>
              {c}
              {q.length < ENDING.quote.length && <Caret frame={f} color="#fff" />}
            </>
          );
        })()}
      </div>
    </AbsoluteFill>
  );

  let shot: React.ReactNode;
  if (f < 60) {
    // A: the family photo on his phone
    shot = (
      <AbsoluteFill>
        <Camera focusX={540} focusY={kf(f, [[0, 860], [60, 820]])} zoom={kf(f, [[0, 1.05], [60, 1.18]])}>
          <PhoneShot frame={f} glare={kf(f, [[0, 0.2], [60, 0.55]])} tilt={-2}>
            <div style={{ position: "absolute", inset: 0 }}>
              <FamilyPhoto w={SCREEN_W} h={SCREEN_H} />
            </div>
          </PhoneShot>
        </Camera>
        <Grade warm={0.22} />
        <Vignette strength={0.5} />
      </AbsoluteFill>
    );
  } else {
    // B: smiles, puts the phone down on the side table, camera pulls back
    const g = f - 60;
    const down = prog(g, 18, 32);
    const phoneOnTable = g >= 30;
    shot = (
      <AbsoluteFill style={{ background: "#000" }}>
        <Camera focusX={kf(g, [[0, 1600], [90, 1560]])} focusY={kf(g, [[0, 860], [90, 960]])} zoom={kf(g, [[0, 2.5], [20, 2.4], [90, 1.0]])} width={ROOM_W}>
          <Room frame={f} lamp={1.1} />
          <svg width={ROOM_W} height={1920} style={{ position: "absolute", inset: 0 }}>
            {/* side table */}
            <rect x={1170} y={1290} width={150} height={16} rx={6} fill="#6A4A33" />
            <rect x={1185} y={1306} width={12} height={250} fill="#5A3E2B" />
            <rect x={1293} y={1306} width={12} height={250} fill="#5A3E2B" />
            {phoneOnTable && <rect x={1210} y={1278} width={70} height={14} rx={5} fill="#111" />}
          </svg>
          <SofaBack />
          <svg width={ROOM_W} height={1920} style={{ position: "absolute", inset: 0 }}>
            <g transform={`translate(1560 ${FLOOR_Y}) scale(1.15)`}>
              <Murad
                pose="sit"
                turn={kf(g, [[0, 0.05], [20, -0.25], [40, 0]])}
                armR={{ sh: 22, el: 100 }}
                armL={{ sh: interpolate(down, [0, 1], [26, 62]), el: interpolate(down, [0, 1], [118, 20]) }}
                holding="none"
                expr={{ smile: kf(g, [[0, 0.6], [40, 0.85]]), lid: 0.2, browRaise: 0.25, eyeY: kf(g, [[0, 0.5], [40, 0]]), eyeX: kf(g, [[0, 0], [20, -0.5], [40, 0]]) }}
                breathe={f}
              />
              {!phoneOnTable && (
                <g transform={`translate(${interpolate(down, [0, 1], [-60, -300])} ${interpolate(down, [0, 1], [-430, -235])})`}>
                  <rect x={-24} y={-44} width={48} height={88} rx={8} fill="#111" />
                  <rect x={-20} y={-40} width={40} height={80} rx={6} fill="#F6D8A8" opacity={0.9} />
                </g>
              )}
            </g>
          </svg>
          <SofaFront />
        </Camera>
        <Grade warm={0.22} />
        <Vignette strength={0.5} />
      </AbsoluteFill>
    );
  }

  const logoReveal = prog(f, 176, 200);
  const sloganIn = prog(f, 234, 248);
  return (
    <AbsoluteFill>
      {shot}
      {quote}
      {/* brand card */}
      <AbsoluteFill style={{ opacity: brandIn, background: `radial-gradient(ellipse 80% 60% at 50% 42%, #1A3D68 0%, ${BRAND.navy} 70%)` }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: 14, width: `${prog(f, 166, 194) * 100}%`, background: BRAND.red }} />
        <div style={{ position: "absolute", top: 640, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${0.94 + 0.06 * logoReveal})` }}>
          <Logo size={170} reveal={logoReveal} />
        </div>
        <div style={{ position: "absolute", top: 930, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 56, color: "#fff", opacity: sloganIn, transform: `translateY(${(1 - sloganIn) * 16}px)` }}>
          {ENDING.slogan}
        </div>
        <div style={{ position: "absolute", top: 1060, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 500, fontSize: 32, color: "rgba(255,255,255,0.75)", opacity: sloganIn }}>
          azpol.pl
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
