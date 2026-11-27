import React from "react";
import { interpolate } from "remotion";
import { SCREEN_H, SCREEN_W, StatusBar } from "../Phone";
import { Avatar, Back, Gallery, Mic } from "./Icons";
import { IG_BG, IG_BLUE, IG_GRAY_BTN } from "./Profile";
import { DM_MESSAGES, ELXAN } from "../../content";

/**
 * Instagram-style Direct thread (dark mode). The conversation is a FICTIONAL, scripted
 * reenactment defined in content.ts — not a real chat record.
 *
 * schedule[i] describes message i: for Murad's messages `typeStart`→`at` is the typing
 * in the input bar; for Elxan's `typeStart`→`at` shows the "typing…" bubble.
 */
export type DMSchedule = { typeStart: number; at: number }[];

const Bubble: React.FC<{ from: "murad" | "elxan"; text: string; appear: number; showAvatar: boolean }> = ({ from, text, appear, showAvatar }) => {
  const mine = from === "murad";
  const y = interpolate(appear, [0, 1], [18, 0]);
  return (
    <div style={{ display: "flex", justifyContent: mine ? "flex-end" : "flex-start", alignItems: "flex-end", gap: 8, opacity: appear, transform: `translateY(${y}px) scale(${0.96 + 0.04 * appear})`, transformOrigin: mine ? "right bottom" : "left bottom", marginBottom: 6 }}>
      {!mine && <div style={{ width: 28 }}>{showAvatar && <Avatar size={28} src={ELXAN.avatar} initials={ELXAN.initials} />}</div>}
      <div
        style={{
          maxWidth: 262,
          padding: "9px 13px",
          borderRadius: 22,
          fontSize: 15.5,
          lineHeight: 1.32,
          color: "#fff",
          background: mine ? "linear-gradient(180deg,#7A3CF0 0%,#5B5CF2 55%,#4A5DF9 100%)" : "#262A30",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const TypingDots: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 8, marginBottom: 6 }}>
    <Avatar size={28} src={ELXAN.avatar} initials={ELXAN.initials} />
    <div style={{ background: "#262A30", borderRadius: 22, padding: "13px 15px", display: "flex", gap: 5 }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 8, height: 8, borderRadius: 4, background: "#A8A8A8", opacity: 0.4 + 0.6 * Math.max(0, Math.sin(frame / 4 - i * 0.9)) }} />
      ))}
    </div>
  </div>
);

export const DirectThread: React.FC<{ frame: number; schedule: DMSchedule }> = ({ frame, schedule }) => {
  // what is visible
  const bubbles: React.ReactNode[] = [];
  let typingText = "";
  let elxanTyping = false;
  DM_MESSAGES.forEach((m, i) => {
    const s = schedule[i];
    if (frame >= s.at) {
      const appear = interpolate(frame, [s.at, s.at + 7], [0, 1], { extrapolateRight: "clamp" });
      const nextIsElxan = DM_MESSAGES[i + 1]?.from === "elxan" && frame >= schedule[i + 1].at;
      bubbles.push(<Bubble key={i} from={m.from} text={m.text} appear={appear} showAvatar={m.from === "elxan" && !nextIsElxan} />);
    } else if (frame >= s.typeStart) {
      if (m.from === "murad") {
        // bursty typing: characters revealed with small pauses
        const p = (frame - s.typeStart) / Math.max(1, s.at - s.typeStart - 4);
        const eased = Math.min(1, p + 0.04 * Math.sin(p * 18));
        typingText = m.text.slice(0, Math.max(0, Math.floor(eased * m.text.length)));
      } else elxanTyping = true;
    }
  });

  const caret = Math.floor(frame / 15) % 2 === 0;
  // content height is estimated so the thread scrolls up like the real app
  const headerH = 118;
  const inputH = 92;
  const viewH = SCREEN_H - headerH - inputH;
  const textLen = DM_MESSAGES.reduce((acc, m, i) => (frame >= schedule[i].at ? acc + Math.ceil(m.text.length / 30) * 20 + 26 : acc), 0);
  const introH = 300;
  const noticeH = 70;
  const contentH = introH + noticeH + textLen + (elxanTyping ? 50 : 0);
  const scrollTarget = Math.max(0, contentH - viewH + 10);

  return (
    <div style={{ position: "absolute", inset: 0, background: IG_BG, color: "#F5F5F5" }}>
      <StatusBar time="20:53" />
      {/* header (as in the supplied screenshot) */}
      <div style={{ position: "absolute", top: 54, left: 0, right: 0, height: 62, display: "flex", alignItems: "center", gap: 10, padding: "0 12px 0 10px", background: IG_BG, zIndex: 10 }}>
        <div style={{ width: 42, height: 42, borderRadius: 21, border: "1px solid #2E3338", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Back size={22} />
        </div>
        <Avatar size={34} src={ELXAN.avatar} initials={ELXAN.initials} ring />
        <div style={{ flex: 1, lineHeight: 1.2 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{ELXAN.displayName}</div>
          <div style={{ fontSize: 13, color: "#D0D0D0" }}>{ELXAN.username}</div>
        </div>
        <div style={{ width: 42, height: 42, borderRadius: 21, border: "1px solid #2E3338", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={20} height={20} viewBox="0 0 24 24">
            <path d="M3 4 A 1 1 0 0 1 4 3 H 11 L 21 13 L 13 21 L 3 11 Z" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
            <circle cx={8} cy={8} r={1.6} fill="#fff" />
          </svg>
        </div>
      </div>
      {/* thread */}
      <div style={{ position: "absolute", top: headerH, left: 0, right: 0, height: viewH, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 14, right: 14, top: 0, transform: `translateY(${-scrollTarget}px)` }}>
          {/* conversation intro card, as in the supplied screenshot */}
          <div style={{ height: introH, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <Avatar size={94} src={ELXAN.avatar} initials={ELXAN.initials} />
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 10 }}>{ELXAN.displayName}</div>
            <div style={{ fontSize: 15, color: "#C8C8C8", marginTop: 4 }}>{ELXAN.username}</div>
            <div style={{ fontSize: 15, color: "#C8C8C8", marginTop: 3 }}>{ELXAN.statsShort}</div>
            <div style={{ fontSize: 14.5, color: "#C8C8C8", marginTop: 2 }}>You don't follow each other on Instagram</div>
            <div style={{ display: "flex", gap: 9, marginTop: 14 }}>
              <div style={{ padding: "7px 0", width: 112, borderRadius: 9, background: IG_BLUE, fontSize: 14.5, fontWeight: 600 }}>Follow</div>
              <div style={{ padding: "7px 0", width: 112, borderRadius: 9, background: IG_GRAY_BTN, fontSize: 14.5, fontWeight: 600 }}>View profile</div>
            </div>
          </div>
          <div style={{ textAlign: "center", fontSize: 12.5, color: "#A8A8A8", margin: "0 4px 14px", lineHeight: 1.35 }}>
            You started a chat with {ELXAN.displayName}. We use information from this chat to improve your experience. <span style={{ color: "#8FA2FF" }}>Learn about business chats and your privacy.</span>
          </div>
          {bubbles}
          {elxanTyping && <TypingDots frame={frame} />}
        </div>
      </div>
      {/* input bar */}
      <div style={{ position: "absolute", left: 10, right: 10, bottom: 34, minHeight: 46, borderRadius: 24, background: "#1C2026", display: "flex", alignItems: "center", padding: "6px 10px 6px 18px", gap: 10 }}>
        <div style={{ flex: 1, fontSize: 15.5, color: typingText ? "#F5F5F5" : "#A8A8A8", lineHeight: 1.3, maxHeight: 82, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <span>
            {typingText || "Message..."}
            {typingText && caret ? <span style={{ color: "#8FA2FF" }}>|</span> : null}
          </span>
        </div>
        {typingText ? (
          <div style={{ color: "#8FA2FF", fontWeight: 700, fontSize: 15.5, padding: "0 8px" }}>Send</div>
        ) : (
          <div style={{ display: "flex", gap: 12, paddingRight: 6 }}>
            <Mic />
            <Gallery />
            <svg width={24} height={24} viewBox="0 0 24 24">
              <circle cx={12} cy={12} r={9} fill="none" stroke="#fff" strokeWidth={2} />
              <circle cx={9} cy={10} r={1.3} fill="#fff" />
              <circle cx={15} cy={10} r={1.3} fill="#fff" />
              <path d="M8 14.5 Q 12 18 16 14.5" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
            </svg>
          </div>
        )}
      </div>
      <div style={{ position: "absolute", bottom: 8, left: SCREEN_W / 2 - 67, width: 134, height: 5, borderRadius: 3, background: "#fff" }} />
    </div>
  );
};
