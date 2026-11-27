import React from "react";
import { AbsoluteFill } from "remotion";
import { Face, Expression } from "./components/Face";
import { Murad } from "./components/Murad";
import { BRAND, FONT, FONT_DISPLAY } from "./theme";

const EXPRESSIONS: [string, Expression][] = [
  ["Yorğun", { smile: -0.15, lid: 0.45, browSad: 0.4, eyeY: 0.5 }],
  ["Darıxır", { smile: 0.25, lid: 0.3, browSad: 0.8, eyeY: 0.3 }],
  ["Maraq", { smile: 0.05, lid: 0.02, browRaise: 0.8, eyeX: 0.2 }],
  ["Ümid", { smile: 0.55, lid: 0.12, browRaise: 0.35, browSad: 0.15 }],
  ["Gülümsəyir", { smile: 1, mouthOpen: 0.5, lid: 0.25, browRaise: 0.3 }],
];

export const CharacterSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#F4F1EC,#E6E1D9)", fontFamily: FONT }}>
    <div style={{ position: "absolute", left: 80, top: 50, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 64, color: BRAND.navy }}>
      MURAD — personaj vərəqi
    </div>
    <div style={{ position: "absolute", left: 82, top: 130, fontSize: 28, color: "#555" }}>
      Uydurma personaj · eyni rig bütün səhnələrdə istifadə olunur · AZPOL.PL
    </div>
    <svg width={2400} height={1350} viewBox="0 0 2400 1350" style={{ position: "absolute", inset: 0 }}>
      {[
        ["Öndən", 0, 1, 0],
        ["3/4", 0.5, 1, 0],
        ["Yandan", 0.95, 1, 0],
        ["Arxadan", 0, 1, 1],
        ["Pencəkdə", 0.2, 1, 2],
      ].map(([label, turn, , mode], i) => (
        <g key={i} transform={`translate(${210 + i * 300} 1010) scale(0.95)`}>
          <Murad
            turn={turn as number}
            back={mode === 1}
            jacket={mode === 2 ? 1 : 0}
            expr={{ smile: 0.3 }}
          />
          <text x={0} y={80} textAnchor="middle" fontSize={34} fontFamily="Inter" fontWeight={600} fill={BRAND.navy}>
            {label as string}
          </text>
        </g>
      ))}
      {EXPRESSIONS.map(([label, e], i) => (
        <g key={label} transform={`translate(${1770 + (i % 2) * 300} ${330 + Math.floor(i / 2) * 330})`}>
          <circle r={150} fill="#fff" opacity={0.6} />
          <g transform="scale(1.15)">
            <Face hair="murad" expr={e} stubble turn={i === 2 ? 0.25 : 0} />
          </g>
          <text x={0} y={175} textAnchor="middle" fontSize={30} fontFamily="Inter" fontWeight={600} fill={BRAND.navy}>
            {label}
          </text>
        </g>
      ))}
      <g transform="translate(2070 1000)">
        <text x={-130} y={-60} fontSize={26} fontFamily="Inter" fill="#444">Ailə (uydurma)</text>
        <g transform="translate(-60 40) scale(0.6)"><Face hair="woman" expr={{ smile: 0.7 }} /></g>
        <g transform="translate(70 70) scale(0.45)"><Face hair="child" expr={{ smile: 0.9, mouthOpen: 0.4 }} /></g>
      </g>
    </svg>
  </AbsoluteFill>
);
