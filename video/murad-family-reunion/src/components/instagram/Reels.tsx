import React from "react";
import { OffthreadVideo, staticFile } from "remotion";
import { SCREEN_H, SCREEN_W, StatusBar } from "../Phone";
import { Avatar, Camera, Clips, Comment, Heart, Home, More, Music, Plus, Repost, Search, Send } from "./Icons";
import { ELXAN } from "../../content";

/** Real-Instagram-like dark mode Reels feed. Layout follows the current app (2024–2026). */

type Reel = {
  kind: "city" | "food" | "elxan";
  user: string;
  avatar?: string | null;
  initials: string;
  caption: string;
  audio: string;
  likes?: string;
  comments?: string;
  reposts?: string;
  shares?: string;
  hue: number;
};

export const REELS: Reel[] = [
  { kind: "city", user: "warsaw.walks.demo", initials: "WW", caption: "Axşam Varşava küçələri", audio: "Original audio", likes: "8.412", comments: "96", reposts: "41", shares: "230", hue: 200 },
  { kind: "food", user: "baku.kitchen.demo", initials: "BK", caption: "Evdə plov — sadə resept", audio: "Original audio", likes: "21,3 min", comments: "412", reposts: "97", shares: "1.024", hue: 30 },
  { kind: "elxan", user: ELXAN.username, avatar: ELXAN.avatar, initials: ELXAN.initials, caption: "", audio: `${ELXAN.username} · Original audio`, hue: 215 },
];

const ReelVisual: React.FC<{ kind: Reel["kind"]; t: number }> = ({ kind, t }) => {
  if (kind === "city")
    return (
      <svg width={SCREEN_W} height={SCREEN_H} viewBox="0 0 390 844">
        <defs>
          <linearGradient id="rc" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2440" />
            <stop offset="60%" stopColor="#6B4A6E" />
            <stop offset="100%" stopColor="#E08F5C" />
          </linearGradient>
        </defs>
        <rect width={390} height={844} fill="url(#rc)" />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={i * 46 - 10} y={330 + ((i * 53) % 140)} width={40} height={600} fill="#241B33" opacity={0.9} />
        ))}
        {Array.from({ length: 40 }).map((_, i) => (
          <rect key={`l${i}`} x={(i * 37) % 380} y={380 + ((i * 71) % 300)} width={5} height={7} fill="#FFD08A" opacity={0.8} />
        ))}
        <path d={`M 0 700 Q 195 ${660 + Math.sin(t / 10) * 4} 390 700 L 390 844 L 0 844 Z`} fill="#152036" />
      </svg>
    );
  if (kind === "food")
    return (
      <svg width={SCREEN_W} height={SCREEN_H} viewBox="0 0 390 844">
        <rect width={390} height={844} fill="#3B2A20" />
        <circle cx={195} cy={430} r={170} fill="#D9D2C5" />
        <circle cx={195} cy={430} r={150} fill="#F1EADC" />
        <ellipse cx={195} cy={430} rx={120} ry={110} fill="#E7C27A" />
        {Array.from({ length: 70 }).map((_, i) => (
          <ellipse key={i} cx={195 + Math.cos(i * 2.4) * (i % 11) * 10} cy={430 + Math.sin(i * 2.4) * (i % 11) * 9} rx={5} ry={2} fill="#FFF6E0" transform={`rotate(${i * 37} ${195 + Math.cos(i * 2.4) * (i % 11) * 10} ${430 + Math.sin(i * 2.4) * (i % 11) * 9})`} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <circle key={`m${i}`} cx={160 + (i % 4) * 22} cy={400 + Math.floor(i / 4) * 24} r={9} fill="#7A3B22" />
        ))}
      </svg>
    );
  // Elxan's real reel (user-supplied footage, cropped to 9:16, muted under the voice-over)
  return (
    <div style={{ width: SCREEN_W, height: SCREEN_H - 84, background: "#000", overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(ELXAN.reelVideo)} muted startFrom={Math.round(ELXAN.reelStartSeconds * 30)} style={{ width: SCREEN_W, height: SCREEN_H - 84, objectFit: "cover" }} />
    </div>
  );
};

const ActionCol: React.FC<{ r: Reel; liked?: boolean }> = ({ r, liked }) => {
  const item = (icon: React.ReactNode, label?: string) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, marginBottom: 20 }}>
      {icon}
      {label && <div style={{ fontSize: 12.5, fontWeight: 500, color: "#fff" }}>{label}</div>}
    </div>
  );
  return (
    <div style={{ position: "absolute", right: 10, bottom: 108, width: 48, display: "flex", flexDirection: "column", alignItems: "center", textShadow: "0 1px 2px rgba(0,0,0,.4)" }}>
      {item(<Heart size={29} fill={liked ? "#FF3040" : "none"} color={liked ? "#FF3040" : "#fff"} />, r.likes)}
      {item(<Comment size={29} />, r.comments)}
      {item(<Repost size={29} />, r.reposts)}
      {item(<Send size={29} />, r.shares)}
      {item(<More size={26} />)}
      <div style={{ width: 28, height: 28, borderRadius: 7, border: "2px solid #fff", overflow: "hidden" }}>
        <Avatar size={24} src={r.avatar} initials={r.initials.slice(0, 1)} hue={r.hue} />
      </div>
    </div>
  );
};

const InfoBlock: React.FC<{ r: Reel; highlight?: number }> = ({ r, highlight = 0 }) => (
  <div style={{ position: "absolute", left: 14, right: 72, bottom: 100, color: "#fff", textShadow: "0 1px 2px rgba(0,0,0,.45)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ boxShadow: highlight ? `0 0 0 ${3 * highlight}px rgba(255,255,255,${0.5 * highlight})` : undefined, borderRadius: "50%" }}>
        <Avatar size={32} src={r.avatar} initials={r.initials} hue={r.hue} />
      </div>
      <div style={{ fontWeight: 600, fontSize: 14.5 }}>{r.user}</div>
      <div style={{ border: "1px solid rgba(255,255,255,0.7)", borderRadius: 8, padding: "3px 10px", fontSize: 13.5, fontWeight: 600 }}>Follow</div>
    </div>
    {r.caption ? <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.35 }}>{r.caption}</div> : null}
    <div style={{ marginTop: 9, display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.14)", borderRadius: 12, padding: "4px 10px", fontSize: 12.5 }}>
      <Music size={12} /> {r.audio}
    </div>
  </div>
);

export const BottomNav: React.FC<{ active?: "home" | "reels" | "profile" }> = ({ active = "reels" }) => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 84, background: "#000", borderTop: "0.5px solid #262626", display: "flex", justifyContent: "space-around", paddingTop: 12, zIndex: 30 }}>
    <Home />
    <Search />
    <Plus />
    <Clips fill={active === "reels" ? "#fff" : "none"} />
    <div style={{ width: 26, height: 26, borderRadius: "50%", background: "linear-gradient(135deg,#7D8EA1,#4F6A80)", border: active === "profile" ? "2px solid #fff" : undefined }} />
    <div style={{ position: "absolute", bottom: 8, left: SCREEN_W / 2 - 67, width: 134, height: 5, borderRadius: 3, background: "#fff" }} />
  </div>
);

/** scroll: index position (0 = first reel). Fractional values = mid-swipe. */
export const ReelsFeed: React.FC<{ scroll: number; frame: number; highlight?: number; tapAvatar?: number }> = ({ scroll, frame, highlight = 0 }) => (
  <div style={{ position: "absolute", inset: 0, background: "#000" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: SCREEN_W, height: SCREEN_H * REELS.length, transform: `translateY(${-scroll * (SCREEN_H - 84)}px)` }}>
      {REELS.map((r, i) => (
        <div key={i} style={{ position: "absolute", left: 0, top: i * (SCREEN_H - 84), width: SCREEN_W, height: SCREEN_H - 84, overflow: "hidden" }}>
          <ReelVisual kind={r.kind} t={frame} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 18%,rgba(0,0,0,0) 62%,rgba(0,0,0,.55) 100%)" }} />
          <ActionCol r={r} />
          <InfoBlock r={r} highlight={r.kind === "elxan" ? highlight : 0} />
          {/* progress bar */}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 2, background: "rgba(255,255,255,0.25)" }}>
            <div style={{ width: `${((frame % 300) / 300) * 100}%`, height: 2, background: "#fff" }} />
          </div>
        </div>
      ))}
    </div>
    <StatusBar />
    <div style={{ position: "absolute", top: 58, left: 16, right: 16, display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff", zIndex: 20 }}>
      <div style={{ fontSize: 24, fontWeight: 700 }}>Reels</div>
      <Camera />
    </div>
    <BottomNav />
  </div>
);
