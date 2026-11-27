import React from "react";
import { staticFile } from "remotion";

/** Simple line icons drawn for this project (generic social-app style). */
type P = { size?: number; color?: string; fill?: string; sw?: number };

export const Heart: React.FC<P> = ({ size = 28, color = "#fff", fill = "none", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 20.5 C 6 16, 2.5 12.5, 2.5 8.5 C 2.5 5.5, 4.8 3.5, 7.4 3.5 C 9.3 3.5, 11 4.6, 12 6.2 C 13 4.6, 14.7 3.5, 16.6 3.5 C 19.2 3.5, 21.5 5.5, 21.5 8.5 C 21.5 12.5, 18 16, 12 20.5 Z" fill={fill} stroke={color} strokeWidth={sw} strokeLinejoin="round" />
  </svg>
);
export const Comment: React.FC<P> = ({ size = 28, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M20.5 12 A 8.5 8.5 0 1 0 17 18.9 L 21 20.5 L 19.7 16.6 A 8.4 8.4 0 0 0 20.5 12 Z" fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" />
  </svg>
);
export const Send: React.FC<P> = ({ size = 28, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M22 3 L 9.5 10.5 M22 3 L 15 21 L 11.5 13.5 L 3 10 Z" fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
export const Repost: React.FC<P> = ({ size = 28, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M4 10 V 8 A 3 3 0 0 1 7 5 H 19 M16 2 L 19 5 L 16 8 M20 14 V 16 A 3 3 0 0 1 17 19 H 5 M8 22 L 5 19 L 8 16" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const More: React.FC<P> = ({ size = 28, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    {[5, 12, 19].map((x) => <circle key={x} cx={x} cy={12} r={1.8} fill={color} />)}
  </svg>
);
export const MoreV: React.FC<P> = ({ size = 28, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    {[5, 12, 19].map((y) => <circle key={y} cx={12} cy={y} r={1.8} fill={color} />)}
  </svg>
);
export const Home: React.FC<P> = ({ size = 26, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M3 10.5 L 12 3 L 21 10.5 V 20 A 1 1 0 0 1 20 21 H 15 V 15 H 9 V 21 H 4 A 1 1 0 0 1 3 20 Z" fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" />
  </svg>
);
export const Search: React.FC<P> = ({ size = 26, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx={10.5} cy={10.5} r={7} fill="none" stroke={color} strokeWidth={sw} />
    <path d="M16 16 L 21 21" stroke={color} strokeWidth={sw} strokeLinecap="round" />
  </svg>
);
export const Plus: React.FC<P> = ({ size = 26, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x={3} y={3} width={18} height={18} rx={5} fill="none" stroke={color} strokeWidth={sw} />
    <path d="M12 8 V 16 M8 12 H 16" stroke={color} strokeWidth={sw} strokeLinecap="round" />
  </svg>
);
export const Clips: React.FC<P> = ({ size = 26, color = "#fff", sw = 2, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x={3} y={3} width={18} height={18} rx={5} fill={fill} stroke={color} strokeWidth={sw} />
    <path d="M3 8.5 H 21 M8 3 L 11 8.5 M14 3 L 17 8.5" stroke={fill === "none" ? color : "#000"} strokeWidth={sw * 0.8} />
    <path d="M10 11.5 L 15 14.5 L 10 17.5 Z" fill={fill === "none" ? color : "#000"} />
  </svg>
);
export const Camera: React.FC<P> = ({ size = 26, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M3 8 A 2 2 0 0 1 5 6 H 8 L 9.5 4 H 14.5 L 16 6 H 19 A 2 2 0 0 1 21 8 V 18 A 2 2 0 0 1 19 20 H 5 A 2 2 0 0 1 3 18 Z" fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" />
    <circle cx={12} cy={13} r={3.6} fill="none" stroke={color} strokeWidth={sw} />
  </svg>
);
export const Back: React.FC<P> = ({ size = 26, color = "#fff", sw = 2.2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M15 4 L 7 12 L 15 20" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Phone: React.FC<P> = ({ size = 26, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M5 3.5 H 8.5 L 10 8 L 7.8 9.5 A 12 12 0 0 0 14.5 16.2 L 16 14 L 20.5 15.5 V 19 A 1.5 1.5 0 0 1 19 20.5 A 16 16 0 0 1 3.5 5 A 1.5 1.5 0 0 1 5 3.5 Z" fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" />
  </svg>
);
export const Video: React.FC<P> = ({ size = 26, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x={2.5} y={6} width={13} height={12} rx={3} fill="none" stroke={color} strokeWidth={sw} />
    <path d="M15.5 10.5 L 21.5 7 V 17 L 15.5 13.5" fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" />
  </svg>
);
export const Mic: React.FC<P> = ({ size = 24, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x={9} y={3} width={6} height={11} rx={3} fill="none" stroke={color} strokeWidth={sw} />
    <path d="M5.5 11 A 6.5 6.5 0 0 0 18.5 11 M12 17.5 V 21" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" />
  </svg>
);
export const Gallery: React.FC<P> = ({ size = 24, color = "#fff", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x={3} y={3} width={18} height={18} rx={4} fill="none" stroke={color} strokeWidth={sw} />
    <circle cx={9} cy={9} r={2} fill={color} />
    <path d="M3.5 17 L 9 12 L 13 15.5 L 16 13 L 20.5 17" fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" />
  </svg>
);
export const Music: React.FC<P> = ({ size = 14, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M9 18 V 5 L 20 3 V 16" fill="none" stroke={color} strokeWidth={2.4} />
    <circle cx={6.5} cy={18} r={3} fill={color} />
    <circle cx={17.5} cy={16} r={3} fill={color} />
  </svg>
);

/** Profile picture: real image if provided, otherwise a neutral initials placeholder. */
export const Avatar: React.FC<{ size: number; src?: string | null; initials?: string; ring?: boolean; hue?: number }> = ({
  size,
  src,
  initials = "",
  ring = false,
  hue = 210,
}) => {
  const inner = (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        background: src ? "#222" : `linear-gradient(135deg, hsl(${hue},18%,46%), hsl(${hue},22%,28%))`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: 700,
        fontSize: size * 0.38,
        letterSpacing: 0.5,
      }}
    >
      {src ? <img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initials}
    </div>
  );
  if (!ring) return inner;
  return (
    <div style={{ padding: size * 0.06, borderRadius: "50%", background: "linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)" }}>
      <div style={{ padding: size * 0.05, borderRadius: "50%", background: "#000" }}>{inner}</div>
    </div>
  );
};
