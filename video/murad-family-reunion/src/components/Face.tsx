import React, { useId } from "react";

/**
 * Shared stylized face rig (original design, soft "3D animated film" shading).
 * Centered at (0,0); about 190 wide × 215 tall. Used for Murad and his family so the
 * whole cast shares one consistent visual language.
 */
export type Expression = {
  smile?: number; // -1 (sad) … 1 (big smile)
  mouthOpen?: number; // 0 … 1
  browRaise?: number; // -1 (frown) … 1 (raised)
  browSad?: number; // 0 … 1 (inner ends up = worried / sad)
  lid?: number; // 0 open … 1 closed (upper eyelid)
  eyeX?: number; // gaze -1 … 1
  eyeY?: number; // gaze -1 … 1
};

export type HairStyle = "murad" | "woman" | "child";

export const SKIN = {
  murad: { base: "#E9B48D", shade: "#B97A55", blush: "#E0896F" },
  woman: { base: "#F0C3A0", shade: "#C48A66", blush: "#E99282" },
  child: { base: "#F3C9A6", shade: "#C99070", blush: "#EF9585" },
};

const HAIR = { murad: "#2B1D16", woman: "#3A241A", child: "#3B2619" };

export const Face: React.FC<{
  hair: HairStyle;
  turn?: number; // -1 … 1 (head turned to viewer's left / right)
  expr?: Expression;
  back?: boolean; // seen from behind
  stubble?: boolean;
}> = ({ hair, turn = 0, expr = {}, back = false, stubble = false }) => {
  const id = useId().replace(/:/g, "");
  const skin = SKIN[hair];
  const hc = HAIR[hair];
  const {
    smile = 0.1,
    mouthOpen = 0,
    browRaise = 0,
    browSad = 0,
    lid = 0.12,
    eyeX = 0,
    eyeY = 0,
  } = expr;
  const tx = turn * 30;
  const faceScaleX = 1 - 0.07 * Math.abs(turn);
  const isChild = hair === "child";
  const headPath =
    "M -90 -18 C -94 -118, 94 -118, 90 -18 C 88 52, 52 104, 0 108 C -52 104, -88 52, -90 -18 Z";
  const childPath =
    "M -92 -10 C -96 -118, 96 -118, 92 -10 C 90 58, 50 100, 0 102 C -50 100, -90 58, -92 -10 Z";

  if (back) {
    return (
      <g>
        <defs>
          <radialGradient id={`hb${id}`} cx="45%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#4A372C" />
            <stop offset="100%" stopColor={hc} />
          </radialGradient>
        </defs>
        <ellipse cx={-92} cy={0} rx={14} ry={24} fill={skin.shade} />
        <ellipse cx={92} cy={0} rx={14} ry={24} fill={skin.shade} />
        <path d={headPath} fill={skin.shade} />
        <path
          d="M -92 -10 C -100 -125, 100 -125, 92 -10 C 92 30, 70 60, 40 70 C 20 74, -20 74, -40 70 C -70 60, -92 30, -92 -10 Z"
          fill={`url(#hb${id})`}
        />
        <path d="M -60 -70 C -20 -95, 30 -95, 60 -70" stroke="#5A4436" strokeWidth={5} fill="none" opacity={0.5} />
      </g>
    );
  }

  const eye = (side: -1 | 1) => {
    const far = (turn > 0 && side === -1) || (turn < 0 && side === 1);
    const squash = far ? 1 - 0.35 * Math.abs(turn) : 1;
    const ex = side * 38 * (1 - 0.15 * Math.abs(turn)) + tx * (far ? 0.8 : 1.1);
    const ey = isChild ? 2 : -6;
    const rx = (isChild ? 19 : 17) * squash;
    const ry = isChild ? 22 : 19;
    const gx = eyeX * 6 * squash;
    const gy = eyeY * 5;
    const lidY = -ry + 2 * ry * Math.min(1, Math.max(0, lid));
    return (
      <g transform={`translate(${ex} ${ey})`}>
        <clipPath id={`ec${id}${side}`}>
          <ellipse rx={rx} ry={ry} />
        </clipPath>
        <ellipse rx={rx} ry={ry} fill="#FBF7F2" />
        <g clipPath={`url(#ec${id}${side})`}>
          <ellipse rx={rx} ry={ry} fill="url(#scl)" opacity={0.25} />
          <circle cx={gx} cy={gy} r={12 * Math.max(squash, 0.8)} fill={`url(#ir${id})`} />
          <circle cx={gx} cy={gy} r={6.2} fill="#120B08" />
          <circle cx={gx + 4} cy={gy - 5} r={3.6} fill="#fff" />
          <circle cx={gx - 4} cy={gy + 4} r={1.6} fill="#fff" opacity={0.8} />
          {/* upper eyelid */}
          <rect x={-rx - 2} y={-ry - 30} width={rx * 2 + 4} height={30 + lidY + ry} fill={skin.base} />
          <rect x={-rx - 2} y={-ry - 30} width={rx * 2 + 4} height={30 + lidY + ry} fill={skin.shade} opacity={0.25} />
        </g>
        {/* lash line */}
        <path
          d={`M ${-rx - 1} ${Math.max(lidY - 2, -ry * 0.6)} Q 0 ${lidY - 6 - (1 - lid) * 6} ${rx + 1} ${Math.max(lidY - 2, -ry * 0.6)}`}
          stroke="#2A1A12"
          strokeWidth={hair === "woman" ? 4.5 : 3.2}
          fill="none"
          strokeLinecap="round"
        />
        <ellipse rx={rx} ry={ry} fill="none" stroke={skin.shade} strokeWidth={1.2} opacity={0.5} />
      </g>
    );
  };

  const brow = (side: -1 | 1) => {
    const far = (turn > 0 && side === -1) || (turn < 0 && side === 1);
    const squash = far ? 1 - 0.35 * Math.abs(turn) : 1;
    const bx = side * 38 * (1 - 0.15 * Math.abs(turn)) + tx * (far ? 0.8 : 1.1);
    const by = (isChild ? -26 : -36) - browRaise * 8;
    const rot = side * (-browSad * 14 + browRaise * -3);
    const thick = hair === "murad" ? 8 : 5;
    return (
      <g transform={`translate(${bx} ${by}) rotate(${rot}) scale(${squash} 1)`}>
        <path
          d={`M -20 3 Q 0 ${-6} 20 1`}
          stroke={hc}
          strokeWidth={thick}
          strokeLinecap="round"
          fill="none"
        />
      </g>
    );
  };

  const mouthY = isChild ? 52 : 56;
  const mw = (isChild ? 18 : 22) + smile * 4;
  const curve = smile * 14;
  const mo = mouthOpen * 14;
  const mx = tx * 1.05;

  return (
    <g>
      <defs>
        <radialGradient id={`sk${id}`} cx={`${42 + turn * 10}%`} cy="38%" r="72%">
          <stop offset="0%" stopColor={skin.base} />
          <stop offset="70%" stopColor={skin.base} />
          <stop offset="100%" stopColor={skin.shade} />
        </radialGradient>
        <radialGradient id={`ir${id}`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#9A6A42" />
          <stop offset="65%" stopColor="#5A3820" />
          <stop offset="100%" stopColor="#2E1C10" />
        </radialGradient>
        <linearGradient id={`hr${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4B382D" />
          <stop offset="100%" stopColor={hc} />
        </linearGradient>
        <clipPath id={`fc${id}`}>
          <path d={isChild ? childPath : headPath} />
        </clipPath>
      </defs>

      {/* long hair behind head */}
      {hair === "woman" && (
        <path
          d={`M ${-100 + tx * 0.3} -40 C -120 60, -110 150, -80 190 L 80 190 C 110 150, 120 60, ${100 + tx * 0.3} -40 Z`}
          fill={`url(#hr${id})`}
        />
      )}
      {hair === "child" && (
        <>
          <circle cx={-98 + tx * 0.3} cy={-30} r={26} fill={hc} />
          <circle cx={98 + tx * 0.3} cy={-30} r={26} fill={hc} />
        </>
      )}

      {/* hair volume behind the face (prevents gaps) */}
      {hair === "murad" && <ellipse cx={-tx * 0.15} cy={-52} rx={95} ry={80} fill={hc} />}
      {hair === "child" && <ellipse cx={-tx * 0.15} cy={-48} rx={95} ry={78} fill={hc} />}

      {/* ears */}
      {turn < 0.45 && (
        <g transform={`translate(${90 - Math.max(turn, 0) * 20} 4)`}>
          <ellipse rx={15} ry={24} fill={skin.shade} />
          <ellipse rx={8} ry={15} cx={-2} fill={skin.base} opacity={0.7} />
        </g>
      )}
      {turn > -0.45 && (
        <g transform={`translate(${-90 - Math.min(turn, 0) * 20} 4)`}>
          <ellipse rx={15} ry={24} fill={skin.shade} />
          <ellipse rx={8} ry={15} cx={2} fill={skin.base} opacity={0.7} />
        </g>
      )}

      <g transform={`scale(${faceScaleX} 1)`}>
        <path d={isChild ? childPath : headPath} fill={`url(#sk${id})`} />
        <g clipPath={`url(#fc${id})`}>
          {/* rim light + side shadow for volume */}
          <ellipse cx={-120 + turn * 20} cy={0} rx={50} ry={150} fill="#fff" opacity={0.05} />
          <ellipse cx={135 + turn * 30} cy={10} rx={75} ry={160} fill={skin.shade} opacity={0.18} />
          {/* cheeks */}
          <ellipse cx={-52 + tx} cy={26} rx={18} ry={11} fill={skin.blush} opacity={0.16 + Math.max(0, smile) * 0.15} />
          <ellipse cx={52 + tx} cy={26} rx={18} ry={11} fill={skin.blush} opacity={0.16 + Math.max(0, smile) * 0.15} />
          {stubble && (
            <path d="M -82 36 C -64 108, 64 108, 82 36 C 56 84, -56 84, -82 36 Z" fill="#3A2A20" opacity={0.08} />
          )}
          {stubble && (
            <path d={`M ${-30 + mx} ${mouthY - 14} Q ${mx} ${mouthY - 22} ${30 + mx} ${mouthY - 14} L ${30 + mx} ${mouthY - 8} Q ${mx} ${mouthY - 14} ${-30 + mx} ${mouthY - 8} Z`} fill="#3A2A20" opacity={0.1} />
          )}
        </g>
      </g>


      {eye(-1)}
      {eye(1)}
      {brow(-1)}
      {brow(1)}

      {/* nose */}
      <path
        d={`M ${tx * 1.3 - 4} 0 Q ${tx * 1.3 + 2 + turn * 10} 26 ${tx * 1.3 + 10 * (turn >= 0 ? 1 : -1)} 30`}
        stroke={skin.shade}
        strokeWidth={3.5}
        fill="none"
        strokeLinecap="round"
        opacity={0.75}
      />
      <ellipse cx={tx * 1.3} cy={isChild ? 26 : 30} rx={isChild ? 9 : 12} ry={7} fill={skin.shade} opacity={0.35} />
      <ellipse cx={tx * 1.3 - 3} cy={isChild ? 22 : 25} rx={4} ry={3} fill="#fff" opacity={0.35} />

      {/* mouth */}
      {mo > 1 ? (
        <path
          d={`M ${mx - mw} ${mouthY - curve * 0.2} Q ${mx} ${mouthY + curve + mo} ${mx + mw} ${mouthY - curve * 0.2} Q ${mx} ${mouthY + curve * 0.3} ${mx - mw} ${mouthY - curve * 0.2} Z`}
          fill="#7A2E2A"
        />
      ) : null}
      <path
        d={`M ${mx - mw} ${mouthY - curve * 0.25} Q ${mx} ${mouthY + curve} ${mx + mw} ${mouthY - curve * 0.25}`}
        stroke="#8E4436"
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      {hair === "woman" && (
        <path
          d={`M ${mx - mw + 4} ${mouthY + 4 + curve * 0.4} Q ${mx} ${mouthY + 12 + curve * 0.6} ${mx + mw - 4} ${mouthY + 4 + curve * 0.4}`}
          stroke="#C96B66"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
          opacity={0.5}
        />
      )}

      {/* hair on top */}
      {hair === "murad" && (
        <g transform={`translate(${-tx * 0.15} 0) scale(${faceScaleX} 1)`}>
          <path
            d="M -94 -14 C -104 -96, -60 -132, 0 -132 C 60 -132, 104 -100, 94 -14 C 90 -40, 82 -62, 56 -74 C 30 -66, -10 -86, -40 -74 C -60 -66, -84 -52, -94 -14 Z"
            fill={`url(#hr${id})`}
          />
          <path d="M -50 -110 C -20 -124, 30 -124, 60 -104" stroke="#6B5345" strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />
          <path d="M -40 -74 C -20 -82, 10 -78, 30 -70" stroke="#1B120D" strokeWidth={3} fill="none" opacity={0.5} />
        </g>
      )}
      {hair === "woman" && (
        <g transform={`translate(${-tx * 0.15} 0) scale(${faceScaleX} 1)`}>
          <path
            d="M -100 10 C -110 -100, -60 -134, 0 -134 C 70 -134, 110 -96, 100 10 C 92 -40, 70 -70, 40 -82 C 0 -64, -50 -70, -80 -46 C -92 -30, -98 -10, -100 10 Z"
            fill={`url(#hr${id})`}
          />
          <path d="M -30 -118 C 10 -128, 50 -116, 76 -92" stroke="#6E4C3A" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
        </g>
      )}
      {hair === "child" && (
        <g transform={`translate(${-tx * 0.15} 0) scale(${faceScaleX} 1)`}>
          <path
            d="M -96 -4 C -104 -100, -56 -126, 0 -126 C 56 -126, 104 -100, 96 -4 C 86 -56, 60 -78, 20 -74 C -10 -60, -50 -74, -78 -50 C -90 -36, -94 -20, -96 -4 Z"
            fill={`url(#hr${id})`}
          />
          <circle cx={-84} cy={-64} r={9} fill="#E32636" />
          <circle cx={84} cy={-64} r={9} fill="#E32636" />
        </g>
      )}
    </g>
  );
};
