import React from "react";
import { BRAND } from "../theme";

/** Emoji shown next to highlighted words (key = lower-case word without punctuation). */
export const EMOJI: Record<string, string> = {
  muraddır: "👋",
  polşaya: "🇵🇱",
  polşada: "🇵🇱",
  yorğun: "😮‍💨",
  ailəsindən: "👨‍👩‍👧",
  səbirsizliklə: "⏳",
  sual: "❓",
  ailəmi: "👨‍👩‍👧",
  "instagram-da": "📱",
  ailə: "👨‍👩‍👧",
  birləşməsi: "🤝",
  video: "▶️",
  elxan: "💬",
  mesaj: "✉️",
  sənədləri: "📄",
  müraciət: "📝",
  düzgün: "✅",
  məlumat: "💡",
  azpol: "🇦🇿",
};

export const EMOJI_FONT = "'Inter', 'Noto Color Emoji', sans-serif";

export const wordKey = (w: string) => w.toLowerCase().replace(/[^\wəğıöşüçi\-]/g, "").replace(/^-+|-+$/g, "");
export const emojiFor = (w: string) => EMOJI[wordKey(w)] ?? "";

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

/**
 * Five highlight designs, picked per word so neighbouring key words look different:
 * red chip · navy chip · marker stroke · outlined box with badge · gradient pill.
 */
export const HighlightWord: React.FC<{ word: string; appear: number; dark: boolean; index: number }> = ({ word, appear, dark, index }) => {
  const emoji = emojiFor(word);
  const style = (hash(wordKey(word)) + index) % 5;
  const pop = `scale(${0.8 + 0.2 * appear}) rotate(${(1 - appear) * -4}deg)`;
  const emojiEl = emoji ? (
    <span style={{ display: "inline-block", fontFamily: EMOJI_FONT, transform: `scale(${0.4 + 0.6 * appear}) rotate(${(1 - appear) * 30}deg)`, marginLeft: 8 }}>{emoji}</span>
  ) : null;
  const base: React.CSSProperties = { display: "inline-flex", alignItems: "center", marginRight: 16, transform: pop, transformOrigin: "left center", position: "relative" };
  switch (style) {
    case 0:
      return (
        <span style={base}>
          <span style={{ padding: "0 16px 4px", borderRadius: 16, background: BRAND.red, color: "#fff" }}>{word}</span>
          {emojiEl}
        </span>
      );
    case 1:
      return (
        <span style={base}>
          <span style={{ padding: "0 16px 4px", borderRadius: 16, background: dark ? "#FFFFFF" : BRAND.navy, color: dark ? BRAND.navy : "#fff" }}>{word}</span>
          {emojiEl}
        </span>
      );
    case 2:
      return (
        <span style={base}>
          <span style={{ position: "relative", padding: "0 6px" }}>
            <span style={{ position: "absolute", left: 0, right: `${(1 - appear) * 100}%`, bottom: 6, height: "46%", background: "#FFD23F", borderRadius: 6, transform: "skewX(-8deg)", zIndex: 0 }} />
            <span style={{ position: "relative", zIndex: 1, color: dark ? "#fff" : BRAND.navy }}>{word}</span>
          </span>
          {emojiEl}
        </span>
      );
    case 3:
      return (
        <span style={base}>
          <span style={{ padding: "0 14px 2px", borderRadius: 14, border: `4px solid ${BRAND.red}`, color: dark ? "#fff" : BRAND.navy }}>{word}</span>
          {emoji && (
            <span style={{ position: "absolute", top: -26, right: -18, fontSize: 40, fontFamily: EMOJI_FONT, background: dark ? BRAND.navy : "#fff", borderRadius: 24, padding: "2px 6px", boxShadow: "0 6px 16px rgba(0,0,0,0.2)", transform: `scale(${appear})` }}>{emoji}</span>
          )}
        </span>
      );
    default:
      return (
        <span style={base}>
          <span style={{ padding: "0 18px 4px", borderRadius: 40, background: `linear-gradient(90deg, ${BRAND.red}, #FF7A45)`, color: "#fff", boxShadow: "0 8px 20px rgba(227,38,54,0.35)" }}>{word}</span>
          {emojiEl}
        </span>
      );
  }
};
