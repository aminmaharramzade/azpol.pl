import React from "react";
import { Expression, Face, SKIN } from "./Face";

/**
 * MURAD — fictional main character (original design).
 * One rig used in every scene so face, hair, skin, proportions and clothing stay identical.
 * Origin (0,0) = between the feet. Height ≈ 740 units (head ≈ 215).
 *
 * Clothing continuity: brown jacket (outside / arrival) → blue-grey sweater with white
 * T-shirt collar, dark jeans, dark shoes for the rest of the film.
 */
export const MURAD_COLORS = {
  jacket: "#6B5038",
  jacketShade: "#4E3926",
  sweater: "#4F6A80",
  sweaterShade: "#3B5165",
  collar: "#F2EEE8",
  jeans: "#2F3B52",
  jeansShade: "#232D40",
  shoes: "#2A211C",
};

export type ArmPose = { sh: number; el: number }; // degrees; 0 = hanging down, + = forward/inward

export type MuradProps = {
  pose?: "stand" | "sit";
  expr?: Expression;
  turn?: number;
  headTilt?: number; // degrees
  headNod?: number; // px down
  armL?: ArmPose; // viewer's left
  armR?: ArmPose; // viewer's right
  jacket?: number; // 0 no jacket … 1 jacket on (fade for taking it off)
  holding?: "none" | "phone" | "keys";
  phoneGlow?: number;
  walk?: number; // walk cycle phase (radians); undefined = no walk
  breathe?: number; // frame for subtle idle motion
  slump?: number; // 0 … 1 shoulders drop (tiredness)
  back?: boolean;
};

const Arm: React.FC<{
  side: -1 | 1;
  pose: ArmPose;
  sleeve: string;
  sleeveShade: string;
  holding?: "none" | "phone" | "keys";
  phoneGlow?: number;
}> = ({ side, pose, sleeve, sleeveShade, holding = "none", phoneGlow = 0 }) => {
  const skin = SKIN.murad;
  return (
    <g transform={`rotate(${side * pose.sh})`}>
      <rect x={-25} y={-14} width={50} height={150} rx={25} fill={sleeve} />
      <rect x={side > 0 ? 8 : -25} y={-14} width={17} height={150} rx={8} fill={sleeveShade} opacity={0.5} />
      <g transform={`translate(0 128) rotate(${side * pose.el})`}>
        <rect x={-22} y={-12} width={44} height={128} rx={22} fill={sleeve} />
        <rect x={-21} y={96} width={42} height={16} rx={8} fill={sleeveShade} />
        {/* mitten-style hand (stylized, avoids odd fingers) */}
        <g transform="translate(0 128)">
          <ellipse rx={24} ry={27} fill={skin.base} />
          <ellipse cx={side * -18} cy={-6} rx={9} ry={14} fill={skin.base} transform={`rotate(${side * 25})`} />
          <ellipse cx={side * 8} cy={6} rx={14} ry={16} fill={skin.shade} opacity={0.25} />
          {holding === "phone" && (
            <g transform={`translate(${side * -2} 4) rotate(${side * 8})`}>
              <rect x={-22} y={-42} width={44} height={84} rx={8} fill="#111" />
              <rect x={-19} y={-38} width={38} height={76} rx={6} fill="#7FB3FF" opacity={0.35 + phoneGlow * 0.5} />
              <ellipse cx={side * -18} cy={-2} rx={9} ry={14} fill={skin.base} />
            </g>
          )}
          {holding === "keys" && (
            <g transform="translate(0 30)">
              <circle r={10} fill="none" stroke="#C9CDD2" strokeWidth={4} />
              <rect x={-4} y={8} width={8} height={28} rx={3} fill="#D7B56A" />
              <rect x={6} y={6} width={7} height={22} rx={3} fill="#AEB4BA" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

export const Murad: React.FC<MuradProps> = ({
  pose = "stand",
  expr,
  turn = 0,
  headTilt = 0,
  headNod = 0,
  armL = { sh: 6, el: 4 },
  armR = { sh: 6, el: 4 },
  jacket = 0,
  holding = "none",
  phoneGlow = 0,
  walk,
  breathe = 0,
  slump = 0,
  back = false,
}) => {
  const c = MURAD_COLORS;
  const b = Math.sin(breathe / 22) * 3; // breathing
  const walkBob = walk !== undefined ? Math.abs(Math.sin(walk)) * -8 : 0;
  const hipY = pose === "sit" ? -250 : -250;
  const shoulderY = -470 + slump * 12 + b * 0.4 + walkBob;
  const torsoTop = shoulderY;
  const legSwing = walk !== undefined ? Math.sin(walk) * 22 : 0;

  const torso = (fill: string, shade: string, widen = 0) => (
    <>
      <path
        d={`M ${-112 - widen} ${torsoTop + 30} C ${-116 - widen} ${torsoTop - 6}, ${-80} ${torsoTop - 16}, -40 ${torsoTop - 18} L 40 ${torsoTop - 18} C 80 ${torsoTop - 16}, ${116 + widen} ${torsoTop - 6}, ${112 + widen} ${torsoTop + 30} L ${92 + widen} ${hipY + 20} C 60 ${hipY + 34}, -60 ${hipY + 34}, ${-92 - widen} ${hipY + 20} Z`}
        fill={fill}
      />
      <path
        d={`M ${60 + widen} ${torsoTop - 10} C ${110 + widen} ${torsoTop}, ${112 + widen} ${torsoTop + 40}, ${92 + widen} ${hipY + 20} C 80 ${hipY + 26}, 70 ${hipY + 28}, 60 ${hipY + 30} Z`}
        fill={shade}
        opacity={0.55}
      />
    </>
  );

  const legs =
    pose === "stand" ? (
      <g>
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 44} ${hipY + 10}) rotate(${s * legSwing * (s === 1 ? 1 : 1) * (s === -1 ? -1 : 1) * 0.6})`}>
            <rect x={-36} y={0} width={72} height={250} rx={30} fill={c.jeans} />
            <rect x={s > 0 ? 10 : -36} y={0} width={26} height={250} rx={12} fill={c.jeansShade} opacity={0.6} />
            <ellipse cx={s * 6} cy={248} rx={46} ry={20} fill={c.shoes} />
          </g>
        ))}
      </g>
    ) : (
      <g>
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 52} ${hipY + 30})`}>
            {/* shin (behind), then the thigh coming toward the camera */}
            <rect x={-34} y={60} width={68} height={190} rx={30} fill={c.jeansShade} />
            <ellipse cx={s * 6} cy={254} rx={46} ry={20} fill={c.shoes} />
            <rect x={-46} y={-40} width={92} height={120} rx={44} fill={c.jeans} />
            <ellipse cx={0} cy={58} rx={44} ry={36} fill="#3A4864" />
            <ellipse cx={-10} cy={48} rx={18} ry={12} fill="#55658A" opacity={0.6} />
          </g>
        ))}
      </g>
    );

  const sleeve = jacket > 0.5 ? c.jacket : c.sweater;
  const sleeveShade = jacket > 0.5 ? c.jacketShade : c.sweaterShade;

  return (
    <g>
      {/* contact shadow */}
      <ellipse cx={0} cy={6} rx={140} ry={20} fill="#000" opacity={0.18} />
      {pose === "stand" && legs}

      {/* arms behind for back view */}
      <g transform={`translate(-104 ${shoulderY + 22})`}>
        <Arm side={-1} pose={armL} sleeve={sleeve} sleeveShade={sleeveShade} />
      </g>

      {/* torso: sweater, then jacket on top with opacity */}
      {torso(c.sweater, c.sweaterShade)}
      {!back && (
        <>
          <path d={`M -38 ${torsoTop - 16} Q 0 ${torsoTop + 26} 38 ${torsoTop - 16}`} fill={c.collar} />
          <path d={`M -44 ${torsoTop - 16} Q 0 ${torsoTop + 34} 44 ${torsoTop - 16}`} fill="none" stroke={c.sweaterShade} strokeWidth={8} />
          <rect x={-80} y={hipY - 10} width={160} height={14} rx={7} fill={c.sweaterShade} opacity={0.6} />
        </>
      )}
      {jacket > 0 && (
        <g opacity={jacket}>
          {torso(c.jacket, c.jacketShade, 8)}
          {!back && (
            <>
              <path d={`M -16 ${torsoTop - 10} L 16 ${torsoTop - 10} L 10 ${hipY + 30} L -10 ${hipY + 30} Z`} fill={c.sweater} />
              <path d={`M -48 ${torsoTop - 22} L -14 ${torsoTop + 40} L -20 ${torsoTop - 14} Z`} fill={c.jacketShade} />
              <path d={`M 48 ${torsoTop - 22} L 14 ${torsoTop + 40} L 20 ${torsoTop - 14} Z`} fill={c.jacketShade} />
              <path d={`M -54 ${torsoTop - 24} Q 0 ${torsoTop - 2} 54 ${torsoTop - 24}`} stroke={c.jacketShade} strokeWidth={12} fill="none" />
            </>
          )}
        </g>
      )}

      {pose === "sit" && legs}

      {/* neck */}
      <rect x={-26} y={shoulderY - 64} width={52} height={60} rx={20} fill={SKIN.murad.shade} />
      {/* head */}
      <g transform={`translate(${turn * 6} ${shoulderY - 160 + headNod}) rotate(${headTilt})`}>
        <Face hair="murad" turn={turn} expr={expr} back={back} stubble />
      </g>

      <g transform={`translate(104 ${shoulderY + 22})`}>
        <Arm side={1} pose={armR} sleeve={sleeve} sleeveShade={sleeveShade} holding={holding} phoneGlow={phoneGlow} />
      </g>
    </g>
  );
};
