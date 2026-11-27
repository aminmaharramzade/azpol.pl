import React from "react";
import { Face } from "./Face";

/** Deterministic pseudo-random */
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ------------------------------------------------------------------ EXTERIOR */
export const Exterior: React.FC<{ frame: number }> = ({ frame }) => {
  const floors = 6;
  const cols = 6;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141F3C" />
          <stop offset="45%" stopColor="#2E3D66" />
          <stop offset="75%" stopColor="#B4687A" />
          <stop offset="100%" stopColor="#F0A46C" />
        </linearGradient>
        <linearGradient id="blok" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8C8A93" />
          <stop offset="60%" stopColor="#A9A3A0" />
          <stop offset="100%" stopColor="#77747E" />
        </linearGradient>
        <radialGradient id="lampGlow">
          <stop offset="0%" stopColor="#FFD9A0" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#FFD9A0" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="winGlow">
          <stop offset="0%" stopColor="#FFC27A" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#FFC27A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sky)" />
      {/* stars */}
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 99) * 500} r={1 + rnd(i + 7) * 1.6} fill="#fff" opacity={0.3 + 0.4 * Math.abs(Math.sin(frame / 20 + i))} />
      ))}
      {/* far city */}
      {Array.from({ length: 14 }).map((_, i) => {
        const w = 60 + rnd(i + 3) * 90;
        const h = 200 + rnd(i + 11) * 420;
        const x = i * 82 - 40;
        return <rect key={i} x={x} y={1450 - h} width={w} height={h} fill="#3A3F5E" opacity={0.75} />;
      })}
      {/* tree silhouettes */}
      {[60, 1010].map((x, i) => (
        <g key={i}>
          <rect x={x - 10} y={1250} width={20} height={300} fill="#1E2236" />
          <circle cx={x} cy={1230} r={110} fill="#232842" />
          <circle cx={x - 60} cy={1290} r={80} fill="#232842" />
          <circle cx={x + 60} cy={1290} r={80} fill="#232842" />
        </g>
      ))}
      {/* apartment block ("blok") */}
      <rect x={150} y={500} width={780} height={1060} fill="url(#blok)" />
      <rect x={150} y={490} width={780} height={22} fill="#6E6A72" />
      {Array.from({ length: floors }).map((_, f) =>
        Array.from({ length: cols }).map((_, c) => {
          const lit = rnd(f * 10 + c) > 0.45 || (f === 3 && c === 3);
          const x = 190 + c * 122;
          const y = 560 + f * 150;
          return (
            <g key={`${f}-${c}`}>
              {lit && <circle cx={x + 40} cy={y + 50} r={110} fill="url(#winGlow)" />}
              <rect x={x} y={y} width={80} height={100} rx={4} fill={lit ? "#FFC983" : "#2C3350"} />
              {lit && <rect x={x} y={y} width={80} height={100} rx={4} fill="#FF9F4A" opacity={0.25 + 0.05 * Math.sin(frame / 15 + f + c)} />}
              <rect x={x + 38} y={y} width={4} height={100} fill="#6B6670" />
              <rect x={x - 6} y={y + 100} width={92} height={10} fill="#6E6A72" />
            </g>
          );
        }),
      )}
      {/* entrance */}
      <rect x={470} y={1400} width={140} height={160} fill="#3B2F2A" />
      <rect x={480} y={1410} width={120} height={150} fill="#5C4638" />
      <rect x={455} y={1385} width={170} height={20} fill="#555" />
      <circle cx={540} cy={1395} r={70} fill="url(#lampGlow)" opacity={0.7} />
      {/* ground */}
      <rect x={0} y={1560} width={1080} height={360} fill="#3D3F4C" />
      <rect x={0} y={1560} width={1080} height={10} fill="#5B5D6A" />
      <path d="M 0 1720 L 1080 1690 L 1080 1920 L 0 1920 Z" fill="#30323D" />
      {/* street lamp */}
      <rect x={890} y={1060} width={14} height={520} fill="#22242E" />
      <rect x={860} y={1048} width={70} height={18} rx={6} fill="#22242E" />
      <circle cx={897} cy={1080} r={160} fill="url(#lampGlow)" />
      <ellipse cx={897} cy={1600} rx={150} ry={30} fill="#FFD9A0" opacity={0.18} />
    </svg>
  );
};

/* ------------------------------------------------------------------ ROOM (panorama 2200 wide) */
export const ROOM_W = 2200;
export const FLOOR_Y = 1560;

export const FamilyPhoto: React.FC<{ w: number; h: number; warm?: number }> = ({ w, h, warm = 1 }) => (
  <svg width={w} height={h} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="fpbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9FC7E8" />
        <stop offset="65%" stopColor="#F6D8A8" />
        <stop offset="100%" stopColor="#C9A27A" />
      </linearGradient>
    </defs>
    <rect width={400} height={300} fill="url(#fpbg)" />
    <circle cx={330} cy={70} r={34} fill="#FFF1C9" opacity={0.9} />
    <rect y={225} width={400} height={75} fill="#B98E64" opacity={0.6} />
    {/* wife */}
    <g transform="translate(150 175)">
      <path d="M -80 130 C -80 60, 80 60, 80 130 Z" fill="#B8475A" />
      <g transform="translate(0 -20) scale(0.55)">
        <Face hair="woman" expr={{ smile: 0.8, lid: 0.15 }} />
      </g>
    </g>
    {/* child */}
    <g transform="translate(265 205)">
      <path d="M -55 100 C -55 40, 55 40, 55 100 Z" fill="#F2B84B" />
      <g transform="translate(0 -12) scale(0.42)">
        <Face hair="child" expr={{ smile: 1, mouthOpen: 0.5, lid: 0.15 }} />
      </g>
    </g>
    <rect width={400} height={300} fill="#FFB060" opacity={0.08 * warm} />
  </svg>
);

export const Room: React.FC<{ frame: number; lamp?: number }> = ({ frame, lamp = 1 }) => (
  <svg width={ROOM_W} height={1920} viewBox={`0 0 ${ROOM_W} 1920`}>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C9AD8C" />
        <stop offset="100%" stopColor="#E3CBA9" />
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7B5236" />
        <stop offset="100%" stopColor="#5A3A25" />
      </linearGradient>
      <radialGradient id="lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFD69A" stopOpacity={0.75} />
        <stop offset="100%" stopColor="#FFD69A" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0E1530" />
        <stop offset="100%" stopColor="#2D3A66" />
      </linearGradient>
      <linearGradient id="sofa" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3F7F7C" />
        <stop offset="100%" stopColor="#2C5E5C" />
      </linearGradient>
    </defs>
    <rect width={ROOM_W} height={FLOOR_Y} fill="url(#wall)" />
    {/* wallpaper stripes */}
    {Array.from({ length: 44 }).map((_, i) => (
      <rect key={i} x={i * 50} y={0} width={2} height={FLOOR_Y} fill="#B8997A" opacity={0.25} />
    ))}
    <rect y={1300} width={ROOM_W} height={260} fill="#BFA07E" />
    <rect y={1292} width={ROOM_W} height={12} fill="#A88866" />
    <rect y={FLOOR_Y} width={ROOM_W} height={360} fill="url(#floor)" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={0} y={FLOOR_Y + 20 + i * 32} width={ROOM_W} height={2} fill="#3E2716" opacity={0.35} />
    ))}

    {/* door */}
    <rect x={120} y={600} width={290} height={960} fill="#7A5A41" />
    <rect x={140} y={620} width={250} height={940} fill="#94704F" />
    <rect x={165} y={650} width={200} height={380} rx={6} fill="#A07B59" />
    <rect x={165} y={1080} width={200} height={420} rx={6} fill="#A07B59" />
    <circle cx={360} cy={1090} r={12} fill="#D8B46A" />

    {/* coat hook */}
    <rect x={440} y={740} width={90} height={14} rx={6} fill="#5B4331" />
    <circle cx={470} cy={760} r={8} fill="#C9A35A" />
    <circle cx={505} cy={760} r={8} fill="#C9A35A" />

    {/* console table */}
    <rect x={560} y={1120} width={300} height={22} rx={6} fill="#6A4A33" />
    <rect x={575} y={1142} width={14} height={418} fill="#5A3E2B" />
    <rect x={830} y={1142} width={14} height={418} fill="#5A3E2B" />
    <ellipse cx={760} cy={1112} rx={50} ry={10} fill="#C9B79C" />
    <rect x={620} y={1060} width={46} height={60} rx={6} fill="#5E7E6A" />
    <path d="M 643 1060 C 620 1000, 600 990, 590 1000 M 643 1060 C 660 990, 690 980, 700 995" stroke="#4E8A55" strokeWidth={8} fill="none" />

    {/* window */}
    <rect x={900} y={470} width={380} height={580} fill="#EFE3D0" />
    <rect x={920} y={490} width={340} height={540} fill="url(#night)" />
    {Array.from({ length: 10 }).map((_, i) => (
      <rect key={i} x={920 + i * 36} y={720 + rnd(i) * 140} width={30} height={330} fill="#1C2546" />
    ))}
    {Array.from({ length: 30 }).map((_, i) => (
      <rect key={`w${i}`} x={925 + rnd(i + 5) * 320} y={760 + rnd(i + 50) * 250} width={6} height={8} fill="#FFCF84" opacity={0.6 + 0.4 * Math.sin(frame / 25 + i)} />
    ))}
    <rect x={1086} y={490} width={8} height={540} fill="#EFE3D0" />
    <rect x={920} y={750} width={340} height={8} fill="#EFE3D0" />
    <path d="M 880 450 L 960 450 C 940 700, 960 900, 930 1080 L 870 1080 Z" fill="#9E3B36" />
    <path d="M 1300 450 L 1220 450 C 1240 700, 1220 900, 1250 1080 L 1310 1080 Z" fill="#9E3B36" />
    <rect x={860} y={440} width={460} height={14} rx={6} fill="#5B4331" />

    {/* family photo frame above sofa */}
    <rect x={1560} y={640} width={280} height={210} rx={6} fill="#5B4331" />
    <foreignObject x={1575} y={655} width={250} height={180}>
      <FamilyPhoto w={250} h={180} />
    </foreignObject>

    {/* floor lamp */}
    <ellipse cx={2110} cy={760} rx={420} ry={420} fill="url(#lamp)" opacity={lamp} />
    <rect x={2104} y={790} width={12} height={770} fill="#3A2C22" />
    <ellipse cx={2110} cy={1558} rx={70} ry={14} fill="#3A2C22" />
    <path d="M 2040 700 L 2180 700 L 2210 800 L 2010 800 Z" fill="#F4D7A6" />
    <path d="M 2040 700 L 2180 700 L 2210 800 L 2010 800 Z" fill="#FFB766" opacity={0.25 * lamp} />

    {/* rug */}
    <ellipse cx={1700} cy={1700} rx={520} ry={110} fill="#8E3A3F" opacity={0.85} />
    <ellipse cx={1700} cy={1700} rx={470} ry={88} fill="none" stroke="#D9A85C" strokeWidth={6} opacity={0.6} />
  </svg>
);

/** Sofa drawn in two layers so Murad can sit between them. */
export const SofaBack: React.FC = () => (
  <svg width={ROOM_W} height={1920} viewBox={`0 0 ${ROOM_W} 1920`} style={{ position: "absolute", inset: 0 }}>
    <rect x={1340} y={990} width={740} height={300} rx={50} fill="url(#sofaB)" />
    <defs>
      <linearGradient id="sofaB" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#478B88" />
        <stop offset="100%" stopColor="#2F6462" />
      </linearGradient>
    </defs>
    <rect x={1370} y={1220} width={680} height={110} rx={30} fill="#3A7774" />
    <rect x={1360} y={1320} width={700} height={160} rx={20} fill="#2C5E5C" />
    <rect x={1380} y={1480} width={20} height={70} fill="#2A1E16" />
    <rect x={2020} y={1480} width={20} height={70} fill="#2A1E16" />
  </svg>
);
export const SofaFront: React.FC = () => (
  <svg width={ROOM_W} height={1920} viewBox={`0 0 ${ROOM_W} 1920`} style={{ position: "absolute", inset: 0 }}>
    <rect x={1300} y={1130} width={110} height={360} rx={40} fill="#356F6C" />
    <rect x={2020} y={1130} width={110} height={360} rx={40} fill="#2F6462" />
  </svg>
);

/* ------------------------------------------------------------------ DESK (top-down) */
export const DeskTopDown: React.FC<{ frame: number; arrange: number; checks: number }> = ({ frame, arrange, checks }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8A5B3A" />
        <stop offset="100%" stopColor="#6B4329" />
      </linearGradient>
      <radialGradient id="deskLamp" cx="30%" cy="25%" r="80%">
        <stop offset="0%" stopColor="#FFE2B0" stopOpacity={0.45} />
        <stop offset="100%" stopColor="#FFE2B0" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#wood)" />
    {Array.from({ length: 26 }).map((_, i) => (
      <path key={i} d={`M 0 ${i * 78 + 20} C 300 ${i * 78 + 5}, 700 ${i * 78 + 40}, 1080 ${i * 78 + 18}`} stroke="#5C3820" strokeWidth={2} opacity={0.35} fill="none" />
    ))}
    {/* laptop (top-down) */}
    <g transform="translate(160 260)">
      <rect x={0} y={0} width={760} height={470} rx={20} fill="#2B2E35" />
      <rect x={20} y={18} width={720} height={432} rx={8} fill="#F7F8FA" />
      <text x={50} y={78} fontFamily="Inter" fontWeight={800} fontSize={34} fill="#102C50">Mənim qeydlərim</text>
      {["Yaşayış statusumu dəqiqləşdirmək", "Rəsmi mənbələri oxumaq", "Lazımi sənədlərin siyahısını hazırlamaq", "Suallarımı qeyd etmək"].map((t, i) => (
        <g key={i} transform={`translate(50 ${130 + i * 70})`}>
          <rect width={36} height={36} rx={8} fill={i < checks ? "#2E9E5B" : "#fff"} stroke="#9AA3AF" strokeWidth={2} />
          {i < checks && <path d="M 8 18 L 15 26 L 29 10" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <text x={54} y={27} fontFamily="Inter" fontWeight={500} fontSize={27} fill="#1F2937">{t}</text>
        </g>
      ))}
      <rect x={0} y={470} width={760} height={360} rx={20} fill="#3A3E47" />
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 12 }).map((_, c) => (
          <rect key={`${r}-${c}`} x={40 + c * 57} y={500 + r * 56} width={48} height={46} rx={7} fill="#2A2D34" />
        )),
      )}
      <rect x={260} y={730} width={240} height={80} rx={10} fill="#2F333B" />
    </g>
    {/* folder */}
    <g transform={`translate(${120 + (1 - arrange) * -60} ${1180 + (1 - arrange) * 40}) rotate(${-8 + arrange * 6})`}>
      <rect x={0} y={0} width={420} height={300} rx={12} fill="#E3B04B" />
      <rect x={0} y={-22} width={160} height={40} rx={10} fill="#E3B04B" />
      <rect x={30} y={40} width={200} height={44} rx={6} fill="#fff" opacity={0.9} />
      <text x={46} y={72} fontFamily="Inter" fontWeight={700} fontSize={26} fill="#102C50">Sənədlər</text>
    </g>
    {/* generic papers — intentionally blank, no official marks */}
    {[0, 1, 2].map((i) => {
      const sx = 600 + i * 22 * (1 - arrange) + rnd(i) * 140 * (1 - arrange);
      const sy = 1110 + i * 14 * (1 - arrange) + rnd(i + 3) * 120 * (1 - arrange);
      const rot = (rnd(i + 9) - 0.5) * 40 * (1 - arrange) + i * 1.5;
      return (
        <g key={i} transform={`translate(${sx} ${sy}) rotate(${rot})`}>
          <rect x={0} y={0} width={330} height={440} rx={6} fill="#FBFAF7" />
          <rect x={30} y={36} width={150} height={16} rx={6} fill="#C9CED6" />
          {Array.from({ length: 9 }).map((_, l) => (
            <rect key={l} x={30} y={84 + l * 34} width={270 - (l % 3) * 40} height={9} rx={4} fill="#DDE1E6" />
          ))}
        </g>
      );
    })}
    {/* mug */}
    <g transform="translate(900 1600)">
      <circle r={70} fill="#E9E4DA" />
      <circle r={56} fill="#5A3721" />
      <ellipse cx={-16} cy={-18} rx={18} ry={9} fill="#7A5236" opacity={0.6} />
      <rect x={60} y={-14} width={50} height={28} rx={14} fill="#E9E4DA" />
    </g>
    {/* pen */}
    <g transform="translate(560 1640) rotate(-28)">
      <rect width={230} height={16} rx={8} fill="#102C50" />
      <rect x={200} width={30} height={16} rx={8} fill="#E32636" />
    </g>
    <rect width={1080} height={1920} fill="url(#deskLamp)" />
    <rect width={1080} height={1920} fill="#000" opacity={0.04 + 0.02 * Math.sin(frame / 40)} />
  </svg>
);
