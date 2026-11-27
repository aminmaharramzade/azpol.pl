import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Camera, Grade, Vignette } from "../components/Camera";
import { Murad } from "../components/Murad";
import { Exterior, FLOOR_Y, Room, ROOM_W, SofaBack, SofaFront } from "../components/Sets";
import { kf, prog } from "../theme";

/** 0–14 s: Murad comes home tired. Exterior establishing → living room → close-up. */
export const Scene01_Introduction: React.FC = () => {
  const f = useCurrentFrame();

  // ---- A: exterior (0–140)
  if (f < 140) {
    const walkX = kf(f, [[0, -60], [108, 520], [126, 540]]);
    const walkY = kf(f, [[0, 1660], [108, 1650], [126, 1570]]);
    const sc = kf(f, [[0, 0.42], [108, 0.42], [126, 0.3]]);
    const op = 1 - prog(f, 116, 128);
    const zoom = kf(f, [[0, 1.0], [60, 1.05], [140, 1.9]]);
    const fx = kf(f, [[0, 540], [60, 540], [140, 596]]);
    const fy = kf(f, [[0, 1000], [60, 1000], [140, 1080]]);
    return (
      <AbsoluteFill style={{ background: "#111" }}>
        <Camera focusX={fx} focusY={fy} zoom={zoom}>
          <Exterior frame={f} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <g transform={`translate(${walkX} ${walkY}) scale(${sc})`} opacity={op}>
              <Murad
                jacket={1}
                turn={0.55}
                walk={f / 4.2}
                armL={{ sh: 6 + Math.sin(f / 4.2) * 14, el: 8 }}
                armR={{ sh: 6 - Math.sin(f / 4.2) * 14, el: 8 }}
                expr={{ smile: -0.1, lid: 0.35, browSad: 0.3 }}
                slump={0.5}
                breathe={f}
              />
            </g>
          </svg>
        </Camera>
        <Vignette strength={0.6} />
      </AbsoluteFill>
    );
  }

  // ---- B/C: interior
  const g = f;
  const standOp = 1 - prog(g, 248, 260);
  const sitOp = prog(g, 254, 266);
  const standX = kf(g, [[132, 430], [172, 700]]);
  const walking = g < 172;
  // keys (6.2 s → frame 186)
  const keyArm = kf(g, [[170, 6], [182, 42], [192, 42], [204, 8]]);
  const keyEl = kf(g, [[170, 4], [182, 50], [192, 46], [204, 4]]);
  const keysOnTable = g >= 187;
  // jacket off (205–245)
  const jacket = 1 - prog(g, 210, 238);
  const jacketOnHook = prog(g, 222, 242);
  const jArm = kf(g, [[205, 6], [218, 35], [238, 35], [246, 6]]);

  // camera: wide room → pan to sofa → close-up on tired face
  const fx = kf(g, [[132, 760], [245, 760], [272, 1640], [306, 1690], [330, 1700]]);
  const fy = kf(g, [[132, 960], [245, 960], [272, 960], [306, 960], [330, 860], [420, 830]]);
  const zoom = kf(g, [[132, 1.0], [245, 1.0], [272, 1.02], [306, 1.12], [330, 2.4], [420, 2.75]]);

  const sitX = 1700;
  const sitScale = 1.15;
  const blink = g > 362 && g < 368 ? 1 : 0;
  const phoneGlow = prog(g, 275, 300);
  const slump = kf(g, [[300, 0.3], [340, 0.3], [352, 0.9], [420, 0.8]]);

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Camera focusX={fx} focusY={fy} zoom={zoom} width={ROOM_W}>
        <Room frame={g} />
        {/* jacket hanging on hook */}
        <svg width={ROOM_W} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g opacity={jacketOnHook} transform="translate(488 760)">
            <path d="M -60 10 C -80 40, -90 200, -80 330 L 80 330 C 90 200, 80 40, 60 10 L 20 0 L 0 30 L -20 0 Z" fill="#6B5038" />
            <path d="M -20 0 L 0 30 L 20 0 L 8 330 L -8 330 Z" fill="#4E3926" />
          </g>
          {keysOnTable && (
            <g transform="translate(700 1112)">
              <circle r={10} fill="none" stroke="#C9CDD2" strokeWidth={4} />
              <rect x={6} y={-4} width={30} height={8} rx={3} fill="#D7B56A" />
              <rect x={-30} y={-3} width={24} height={7} rx={3} fill="#AEB4BA" />
            </g>
          )}
          {/* standing Murad */}
          <g opacity={standOp} transform={`translate(${standX} ${FLOOR_Y}) scale(1.15)`}>
            <Murad
              jacket={jacket}
              turn={walking ? 0.6 : 0.25}
              walk={walking ? g / 4.2 : undefined}
              armR={{ sh: Math.max(keyArm, jArm), el: Math.max(keyEl, jArm * 0.8) }}
              armL={{ sh: jArm || 6, el: jArm ? jArm * 0.8 : 4 }}
              holding={g < 187 ? "keys" : "none"}
              expr={{ smile: -0.1, lid: 0.4, browSad: 0.35, eyeY: 0.4 }}
              slump={0.4}
              breathe={g}
            />
          </g>
        </svg>
        <SofaBack />
        <svg width={ROOM_W} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="phoneLight">
              <stop offset="0%" stopColor="#9CC2FF" stopOpacity={0.18} />
              <stop offset="100%" stopColor="#9CC2FF" stopOpacity={0} />
            </radialGradient>
          </defs>
          <g opacity={sitOp} transform={`translate(${sitX} ${FLOOR_Y}) scale(${sitScale})`}>
            <Murad
              pose="sit"
              turn={0.1}
              armR={{ sh: 28, el: 118 }}
              armL={{ sh: 22, el: 100 }}
              holding="phone"
              phoneGlow={phoneGlow}
              expr={{ smile: -0.15, lid: Math.max(0.45, blink), browSad: 0.45, eyeY: 0.75, eyeX: 0.1 }}
              headNod={kf(g, [[260, 0], [300, 8]])}
              slump={slump}
              breathe={g}
            />
          </g>
          <circle cx={sitX + 10} cy={FLOOR_Y - 760} r={150} fill="url(#phoneLight)" opacity={phoneGlow * sitOp} />
        </svg>
        <SofaFront />
      </Camera>
      <Grade warm={0.16} />
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
