import React from "react";
import { Img, staticFile } from "remotion";
import { SCREEN_W, StatusBar } from "../Phone";
import { Avatar, Back, Clips, More, Repost } from "./Icons";
import { ELXAN } from "../../content";

export const IG_BG = "#0C1014";
export const IG_BLUE = "#4A5DF9";
export const IG_GRAY_BTN = "#25292E";
const EMOJI = "'Inter','Noto Color Emoji',sans-serif";

/** Instagram profile page, laid out after the user-supplied screenshot (dark mode). */
export const ProfilePage: React.FC<{ pressMessage?: number }> = ({ pressMessage = 0 }) => {
  const stat = (v: string | undefined, label: string) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <div style={{ fontSize: 17, fontWeight: 600 }}>{v ?? "–"}</div>
      <div style={{ fontSize: 14 }}>{label}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: IG_BG, color: "#F5F5F5", fontFamily: EMOJI }}>
      <StatusBar time="20:53" />
      <div style={{ position: "absolute", top: 60, left: 18, right: 16, height: 44, display: "flex", alignItems: "center", gap: 22 }}>
        <Back size={24} />
        <div style={{ fontSize: 21, fontWeight: 700, flex: 1 }}>{ELXAN.username}</div>
        <More />
      </div>
      <div style={{ position: "absolute", top: 120, left: 16, right: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Avatar size={88} src={ELXAN.avatar} initials={ELXAN.initials} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15.5, fontWeight: 600, marginBottom: 8 }}>{ELXAN.displayName}</div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingRight: 8 }}>
              {stat(ELXAN.stats?.posts, "posts")}
              {stat(ELXAN.stats?.followers, "followers")}
              {stat(ELXAN.stats?.following, "following")}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.36 }}>
          <div style={{ color: "#A8A8A8" }}>{ELXAN.category}</div>
          <div>🇦🇿 🇵🇱</div>
          {ELXAN.bio?.map((l) => <div key={l}>{l}</div>)}
          <div style={{ color: "#A5B4FC", display: "flex", alignItems: "center", gap: 6 }}>
            <svg width={15} height={15} viewBox="0 0 24 24">
              <path d="M10 14 A 4 4 0 0 0 15.6 14 L 19 10.6 A 4 4 0 0 0 13.4 5 L 12 6.4 M14 10 A 4 4 0 0 0 8.4 10 L 5 13.4 A 4 4 0 0 0 10.6 19 L 12 17.6" fill="none" stroke="#A5B4FC" strokeWidth={2.2} strokeLinecap="round" />
            </svg>
            {ELXAN.link}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          {[`@ ${ELXAN.chips.threads}`, `ⓕ ${ELXAN.chips.facebook}`].map((c) => (
            <div key={c} style={{ border: "1px solid #2E3338", borderRadius: 18, padding: "5px 11px", fontSize: 13, fontWeight: 600 }}>{c}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
          <div style={{ flex: 1, height: 34, borderRadius: 9, background: IG_BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 14.5 }}>Follow</div>
          <div
            style={{
              flex: 1,
              height: 34,
              borderRadius: 9,
              background: pressMessage > 0 ? "#3A3F45" : IG_GRAY_BTN,
              transform: `scale(${1 - pressMessage * 0.04})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 600,
              fontSize: 14.5,
            }}
          >
            Message
          </div>
          <div style={{ width: 36, height: 34, borderRadius: 9, background: IG_GRAY_BTN, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={18} height={18} viewBox="0 0 24 24">
              <circle cx={10} cy={8} r={4} fill="none" stroke="#fff" strokeWidth={2} />
              <path d="M3 20 A 7 7 0 0 1 17 20 M20 8 V 14 M17 11 H 23" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
            </svg>
          </div>
        </div>
        {/* tabs */}
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 16, paddingBottom: 8, position: "relative" }}>
          <svg width={24} height={24} viewBox="0 0 24 24">
            {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={3 + c * 6.4} y={3 + r * 6.4} width={5} height={5} rx={1.2} fill="#fff" />))}
          </svg>
          <Clips color="#A8A8A8" size={24} />
          <Repost color="#A8A8A8" size={24} />
          <svg width={24} height={24} viewBox="0 0 24 24">
            <rect x={3} y={4} width={18} height={17} rx={4} fill="none" stroke="#A8A8A8" strokeWidth={2} />
            <circle cx={12} cy={11} r={3} fill="none" stroke="#A8A8A8" strokeWidth={2} />
            <path d="M6.5 20 A 6 6 0 0 1 17.5 20" fill="none" stroke="#A8A8A8" strokeWidth={2} />
          </svg>
          <div style={{ position: "absolute", left: 4, bottom: 0, width: 78, height: 2, background: "#fff" }} />
        </div>
      </div>
      {/* grid: first tile = the real reel Murad watched; other posts are neutral (not reproduced) */}
      <div style={{ position: "absolute", top: 470, left: 0, width: SCREEN_W, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1.5 }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} style={{ height: 172, position: "relative", overflow: "hidden", background: `linear-gradient(${120 + i * 23}deg, #1A1F25, #2A3038)` }}>
            {i === 0 && <Img src={staticFile(ELXAN.reelThumb)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
            <div style={{ position: "absolute", right: 6, top: 6 }}>
              <Clips size={18} fill="#fff" color="#fff" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
