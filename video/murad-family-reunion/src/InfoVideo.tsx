import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import timeline from "./timeline.json";
import { DirectThread } from "./components/instagram/Direct";
import { ProfilePage } from "./components/instagram/Profile";
import { ReelsFeed } from "./components/instagram/Reels";
import { Avatar } from "./components/instagram/Icons";
import { Caret, Logo, typed } from "./components/Overlay";
import { Phone, SCREEN_W } from "./components/Phone";
import { CHECKLIST, ELXAN, ENDING, REEL_TEXT } from "./content";
import { DM_SCHEDULE } from "./scenes/Scene04_InstagramDM";
import { reelScroll } from "./scenes/Scene03_InstagramReel";
import { BRAND, FONT, FONT_DISPLAY, kf, prog } from "./theme";

/**
 * Character-free version: kinetic Azerbaijani captions on top (word-by-word, key words
 * highlighted), animated UI cards below, step counter, brand label and a bottom pill.
 * Original AZPOL.PL design.
 */

const LIGHT = { bg: "#F3F4F7", ink: BRAND.navy, mute: "rgba(16,44,80,0.38)", card: "#FFFFFF", line: "rgba(16,44,80,0.08)" };
const DARK = { bg: "#0B1B31", ink: "#FFFFFF", mute: "rgba(255,255,255,0.38)", card: "#13284A", line: "rgba(255,255,255,0.07)" };
type Theme = typeof LIGHT;

const SECTIONS: { theme: Theme; step: number }[] = [
  { theme: LIGHT, step: 1 },
  { theme: DARK, step: 1 },
  { theme: LIGHT, step: 2 },
  { theme: DARK, step: 2 },
  { theme: LIGHT, step: 3 },
  { theme: DARK, step: 3 },
];
const STEP_LABELS = ["Sual", "Məlumat", "Addım"];

const useSection = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const idx = Math.max(0, timeline.scenes.findIndex((s) => t >= s.start && t < s.end));
  return { frame, t, idx: idx === -1 ? timeline.scenes.length - 1 : idx, fps };
};

/* ---------------------------------------------------------------- frame furniture */
const Background: React.FC<{ theme: Theme }> = ({ theme }) => (
  <AbsoluteFill style={{ background: theme.bg }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 28 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={1920} stroke={theme.line} strokeWidth={1} />
      ))}
      {Array.from({ length: 49 }).map((_, i) => (
        <line key={`h${i}`} x1={0} y1={i * 40} x2={1080} y2={i * 40} stroke={theme.line} strokeWidth={1} />
      ))}
    </svg>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 50% at 50% 50%, transparent 40%, ${theme.bg} 100%)` }} />
  </AbsoluteFill>
);

const TopBar: React.FC<{ theme: Theme; step: number; t: number }> = ({ theme, step, t }) => (
  <>
    <div style={{ position: "absolute", top: 262, left: 70, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 30, letterSpacing: 1, color: theme.ink, opacity: 0.85 }}>
      AZPOL<span style={{ color: BRAND.red }}>.PL</span>
    </div>
    <div style={{ position: "absolute", top: 254, right: 150, display: "flex", gap: 10 }}>
      {STEP_LABELS.map((l, i) => {
        const done = i + 1 < step || (i + 1 === step && t > 54.6);
        const active = i + 1 === step;
        return (
          <div
            key={l}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              borderRadius: 30,
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 22,
              color: active ? "#fff" : theme.ink,
              background: active ? BRAND.red : "transparent",
              border: `2px solid ${active ? BRAND.red : theme.mute}`,
              opacity: active || done ? 1 : 0.55,
            }}
          >
            {done ? "✓" : i + 1} {active ? l : ""}
          </div>
        );
      })}
    </div>
  </>
);

const BottomPill: React.FC<{ theme: Theme; frame: number }> = ({ theme, frame }) => (
  <div style={{ position: "absolute", top: 1490, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 24px", borderRadius: 40, background: theme === DARK ? "rgba(255,255,255,0.08)" : "rgba(16,44,80,0.06)", fontFamily: FONT, fontWeight: 600, fontSize: 26, color: theme.ink }}>
      <div style={{ width: 12, height: 12, borderRadius: 6, background: BRAND.red, opacity: 0.6 + 0.4 * Math.sin(frame / 8) }} />
      azpol.pl · Polşada, öz dilimizdə
    </div>
  </div>
);

/* ---------------------------------------------------------------- kinetic captions */
const Kinetic: React.FC<{ theme: Theme; t: number; frame: number }> = ({ theme, t, frame }) => {
  const cue = timeline.subtitles.find((s) => t >= s.start - 0.05 && t < s.end + 0.2);
  if (!cue) return null;
  const out = interpolate(t, [cue.end, cue.end + 0.2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 340, left: 70, right: 150, minHeight: 230, fontFamily: FONT, fontWeight: 700, fontSize: 66, lineHeight: 1.22, color: theme.ink, opacity: out }}>
      {cue.words.map((w, i) => {
        const shown = t >= w.s;
        const age = (t - w.s) * 30;
        const appear = Math.min(1, Math.max(0, age / 5));
        const current = shown && (i === cue.words.length - 1 || t < cue.words[i + 1].s);
        const word = w.t.replace("...", "…");
        if (!shown) return <span key={i} style={{ opacity: 0 }}>{word} </span>;
        if (w.hl) {
          // highlighted key word: red chip + selection handles
          return (
            <span key={i} style={{ display: "inline-block", position: "relative", marginRight: 16, transform: `scale(${0.85 + 0.15 * appear})`, transformOrigin: "left center" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "0 14px 4px 10px", borderRadius: 14, background: BRAND.red, color: "#fff" }}>
                <span style={{ width: 30, height: 30, borderRadius: 8, background: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ width: 12, height: 12, borderRadius: 3, background: BRAND.red }} />
                </span>
                {word}
              </span>
              {appear < 1 || current ? (
                <span style={{ position: "absolute", inset: -6, border: `3px solid ${theme === DARK ? "#7FB2FF" : "#2F6FEB"}`, borderRadius: 6, opacity: current ? 1 : 0 }}>
                  {[[-7, -7], [-7, "auto"], ["auto", -7], ["auto", "auto"]].map(([l, tp], k) => (
                    <span key={k} style={{ position: "absolute", width: 12, height: 12, borderRadius: 6, background: "#fff", border: "3px solid #2F6FEB", left: l === "auto" ? undefined : (l as number), right: l === "auto" ? -7 : undefined, top: tp === "auto" ? undefined : (tp as number), bottom: tp === "auto" ? -7 : undefined }} />
                  ))}
                </span>
              ) : null}
            </span>
          );
        }
        return (
          <span key={i} style={{ display: "inline-block", marginRight: 16, opacity: current ? 1 : 0.5 + 0.5 * appear * 0.2, transform: `translateY(${(1 - appear) * 14}px)` }}>
            {word}
          </span>
        );
      })}
      {Math.floor(frame / 10) % 2 === 0 && <Caret frame={frame} />}
    </div>
  );
};

/* ---------------------------------------------------------------- cards */
const Card: React.FC<{ theme: Theme; local: number; children: React.ReactNode; w?: number; h?: number; top?: number; delay?: number }> = ({ theme, local, children, w = 860, h = 560, top = 660, delay = 0 }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: local - delay, fps, config: { damping: 14, stiffness: 120 } });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: (1080 - w) / 2 - 40,
        width: w,
        height: h,
        borderRadius: 34,
        background: theme.card,
        boxShadow: theme === DARK ? "0 30px 80px rgba(0,0,0,0.45)" : "0 30px 80px rgba(16,44,80,0.16)",
        border: `1px solid ${theme === DARK ? "rgba(255,255,255,0.08)" : "rgba(16,44,80,0.06)"}`,
        opacity: Math.min(1, s * 1.5),
        transform: `translateY(${(1 - s) * 60}px) scale(${0.92 + 0.08 * s})`,
        overflow: "hidden",
        fontFamily: FONT,
        color: theme.ink,
      }}
    >
      {children}
    </div>
  );
};

const CardHeader: React.FC<{ title: string; theme: Theme; right?: string }> = ({ title, theme, right }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "26px 32px", borderBottom: `1px solid ${theme === DARK ? "rgba(255,255,255,0.08)" : "rgba(16,44,80,0.08)"}` }}>
    <div style={{ display: "flex", gap: 8 }}>
      {["#E32636", "#F2B84B", "#2E9E5B"].map((c) => (
        <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
      ))}
    </div>
    <div style={{ fontWeight: 700, fontSize: 26, flex: 1 }}>{title}</div>
    {right && <div style={{ fontSize: 22, opacity: 0.55 }}>{right}</div>}
  </div>
);

/** S1: route Bakı → Polşa, work day, distance from family */
const Section1: React.FC<{ local: number; theme: Theme }> = ({ local, theme }) => {
  const route = prog(local, 15, 80);
  const phase = local < 138 ? 0 : local < 279 ? 1 : 2;
  const hours = Math.floor(kf(local, [[150, 8], [250, 19]], (x) => x));
  const mins = Math.floor(kf(local, [[150, 0], [250, 45]], (x) => x));
  return (
    <Card theme={theme} local={phase === 0 ? local : phase === 1 ? local - 138 : local - 279} key={phase}>
      {phase === 0 && (
        <>
          <CardHeader title="Murad · yeni həyat" theme={theme} right="Polşa" />
          <svg width={860} height={460} viewBox="0 0 860 460">
            <path d="M 140 330 C 300 120, 560 120, 720 220" stroke={BRAND.navy} strokeOpacity={0.18} strokeWidth={6} fill="none" strokeDasharray="14 14" />
            <path d="M 140 330 C 300 120, 560 120, 720 220" stroke={BRAND.red} strokeWidth={7} fill="none" strokeDasharray="900" strokeDashoffset={900 * (1 - route)} strokeLinecap="round" />
            {[[140, 330, "Azərbaycan"], [720, 220, "Polşa"]].map(([x, y, l], i) => (
              <g key={i} transform={`translate(${x} ${y})`} opacity={i === 0 ? 1 : prog(local, 70, 85)}>
                <circle r={26} fill={i === 0 ? BRAND.navy : BRAND.red} />
                <circle r={10} fill="#fff" />
                <text y={70} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={32} fill={BRAND.navy}>{l as string}</text>
              </g>
            ))}
          </svg>
        </>
      )}
      {phase === 1 && (
        <>
          <CardHeader title="İş günü" theme={theme} right="Bu gün" />
          <div style={{ padding: "40px 48px" }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 150, letterSpacing: -4 }}>
              {String(hours).padStart(2, "0")}:{String(mins).padStart(2, "0")}
            </div>
            <div style={{ height: 22, borderRadius: 11, background: "rgba(16,44,80,0.08)", marginTop: 20, overflow: "hidden" }}>
              <div style={{ width: `${prog(local - 138, 10, 110) * 100}%`, height: "100%", background: BRAND.navy, borderRadius: 11 }} />
            </div>
            <div style={{ marginTop: 26, fontSize: 34, fontWeight: 600, opacity: prog(local - 138, 90, 110) }}>İş günü bitdi · evə qayıdır</div>
          </div>
        </>
      )}
      {phase === 2 && (
        <>
          <CardHeader title="Ailə" theme={theme} right="uzaqda" />
          <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "70px 40px" }}>
            {[["Murad", "Polşa", BRAND.navy], ["Ailəsi", "Azərbaycan", BRAND.red]].map(([n, c, col], i) => (
              <div key={i} style={{ textAlign: "center", transform: `translateX(${(i === 0 ? -1 : 1) * prog(local - 279, 10, 60) * 40}px)` }}>
                <div style={{ width: 150, height: 150, borderRadius: 75, background: col as string, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 64, fontWeight: 800 }}>
                  {i === 0 ? "M" : "♥"}
                </div>
                <div style={{ marginTop: 18, fontSize: 36, fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: 28, opacity: 0.6 }}>{c}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
};

/** S2: video call, then the question typed into a search bar */
const Section2: React.FC<{ local: number; theme: Theme }> = ({ local, theme }) => {
  const q = "Ailəmi Polşaya necə gətirə bilərəm?";
  const typeStart = Math.round((19.8 - 14.0) * 30);
  const shown = typed(q, local, typeStart, 15);
  if (local < typeStart - 10) {
    const ring = 1 + 0.08 * Math.sin(local / 4);
    return (
      <Card theme={theme} local={local}>
        <CardHeader title="Video zəng" theme={theme} right="21:47" />
        <div style={{ textAlign: "center", paddingTop: 60 }}>
          <div style={{ width: 170, height: 170, borderRadius: 85, margin: "0 auto", background: "linear-gradient(135deg,#E32636,#B81E2C)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, color: "#fff", transform: `scale(${ring})`, boxShadow: "0 0 0 18px rgba(227,38,54,0.15)" }}>♥</div>
          <div style={{ fontSize: 44, fontWeight: 800, marginTop: 30 }}>Həyat yoldaşım</div>
          <div style={{ fontSize: 30, opacity: 0.6, marginTop: 6 }}>{local < 90 ? "Zəng edilir…" : "Danışırlar · 00:" + String(Math.floor((local - 90) / 30) + 3).padStart(2, "0")}</div>
        </div>
      </Card>
    );
  }
  const sendPulse = prog(local, typeStart + 78, typeStart + 86);
  return (
    <Card theme={theme} local={local - typeStart + 10} h={420} top={720}>
      <CardHeader title="Axtarış" theme={theme} />
      <div style={{ padding: "50px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "26px 30px", borderRadius: 26, background: "rgba(255,255,255,0.06)", border: "2px solid rgba(255,255,255,0.16)", fontSize: 40, fontWeight: 600, minHeight: 64 }}>
          <svg width={40} height={40} viewBox="0 0 24 24"><circle cx={10.5} cy={10.5} r={7} fill="none" stroke="#fff" strokeWidth={2.4} /><path d="M16 16 L21 21" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /></svg>
          <div style={{ flex: 1 }}>
            {shown || <span style={{ opacity: 0.4 }}>Sualını yaz…</span>}
            {shown.length < q.length && <Caret frame={local} color="#fff" />}
          </div>
          <div style={{ width: 64, height: 64, borderRadius: 32, background: BRAND.red, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.18 * Math.sin(sendPulse * Math.PI)})` }}>
            <svg width={30} height={30} viewBox="0 0 24 24"><path d="M4 12 L20 12 M14 6 L20 12 L14 18" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>
    </Card>
  );
};

/** Phone placed in the card area (no hands — character-free) */
const PhoneCard: React.FC<{ local: number; zoom?: number; focusY?: number; children: React.ReactNode }> = ({ local, zoom = 1, focusY = 0, children }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: local, fps, config: { damping: 15, stiffness: 110 } });
  const scale = 1.02;
  return (
    <div style={{ position: "absolute", top: 600, left: 0, right: 140, height: 860, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: (940 - 414 * scale) / 2, top: 10 - focusY, transform: `translateY(${(1 - s) * 120}px) scale(${zoom})`, transformOrigin: `50% ${focusY + 430}px`, opacity: Math.min(1, s * 1.4) }}>
        <Phone scale={scale}>{children}</Phone>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "linear-gradient(transparent, rgba(0,0,0,0))" }} />
    </div>
  );
};

const Section3: React.FC<{ local: number; theme: Theme; frame: number }> = ({ local, theme }) => {
  const chipIn = prog(local, 196, 206);
  return (
    <>
      <PhoneCard local={local} zoom={kf(local, [[0, 1], [80, 1], [190, 1.08]])} focusY={kf(local, [[0, 0], [80, 0], [190, 160]])}>
        <ReelsFeed scroll={reelScroll(local)} frame={local} />
      </PhoneCard>
      <div style={{ position: "absolute", top: 1330, left: 70, right: 150, display: "flex", justifyContent: "center", opacity: chipIn, transform: `scale(${0.9 + 0.1 * chipIn})` }}>
        <div style={{ background: BRAND.navy, color: "#fff", borderRadius: 18, padding: "14px 24px", fontFamily: FONT, fontWeight: 700, fontSize: 32, borderLeft: `8px solid ${BRAND.red}`, boxShadow: "0 16px 40px rgba(16,44,80,0.3)" }}>
          {typed(REEL_TEXT.title + " — " + REEL_TEXT.subtitle, local, 196, 34)}
        </div>
      </div>
    </>
  );
};

const Section4: React.FC<{ local: number }> = ({ local }) => {
  const profileX = (1 - prog(local, 27, 39)) * SCREEN_W;
  const dmX = (1 - prog(local, 66, 76)) * SCREEN_W;
  const typingZoom = (s: number, e: number) => (local >= s - 8 && local <= e + 10 ? kf(local, [[s - 8, 0], [s + 4, 1], [e, 1], [e + 10, 0]]) : 0);
  const tz = Math.max(typingZoom(DM_SCHEDULE[0].typeStart, DM_SCHEDULE[0].at), typingZoom(DM_SCHEDULE[2].typeStart, DM_SCHEDULE[2].at));
  return (
    <PhoneCard local={local} zoom={kf(local, [[0, 1], [66, 1], [90, 1.06]]) + tz * 0.32} focusY={kf(local, [[0, 0], [66, 0], [90, 60]]) + tz * 300}>
      {local < 40 && <ReelsFeed scroll={2} frame={local + 243} />}
      {local >= 27 && local < 78 && (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${profileX}px)` }}>
          <ProfilePage pressMessage={local >= 60 && local < 68 ? 1 : 0} />
        </div>
      )}
      {local >= 66 && (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${dmX}px)` }}>
          <DirectThread frame={local} schedule={DM_SCHEDULE} />
        </div>
      )}
    </PhoneCard>
  );
};

const Section5: React.FC<{ local: number; theme: Theme }> = ({ local, theme }) => {
  const tickAt = [47.8, 49.1, 50.4, 51.7].map((t) => Math.round((t - 46.6) * 30));
  return (
    <Card theme={theme} local={local} h={640}>
      <CardHeader title={CHECKLIST.title} theme={theme} right={`${tickAt.filter((f) => local >= f).length}/4`} />
      <div style={{ padding: "26px 40px" }}>
        {CHECKLIST.items.map((it, i) => {
          const done = local >= tickAt[i];
          const pop = prog(local, tickAt[i], tickAt[i] + 6);
          return (
            <div key={it} style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 10px", borderBottom: "1px solid rgba(16,44,80,0.07)", opacity: 0.45 + (done ? 0.55 : 0) }}>
              <div style={{ width: 54, height: 54, borderRadius: 14, border: `3px solid ${done ? "#2E9E5B" : "rgba(16,44,80,0.25)"}`, background: done ? "#2E9E5B" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.25 * Math.sin(pop * Math.PI)})` }}>
                {done && <svg width={34} height={34} viewBox="0 0 24 24"><path d="M5 12.5 L10 17 L19 7" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset={30 * (1 - pop)} /></svg>}
              </div>
              <div style={{ fontSize: 34, fontWeight: 600, textDecoration: done ? "none" : "none" }}>{it}</div>
            </div>
          );
        })}
        <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 14, fontSize: 26, opacity: 0.6 }}>
          <div style={{ width: 46, height: 34, borderRadius: 6, background: "#E3B04B" }} /> Sənədlər · {CHECKLIST.footer}
        </div>
      </div>
    </Card>
  );
};

const Section6: React.FC<{ local: number; theme: Theme }> = ({ local, theme }) => {
  const brand = prog(local, 166, 180);
  const logoReveal = prog(local, 176, 200);
  const sloganIn = prog(local, 234, 248);
  return (
    <>
      <div style={{ opacity: 1 - brand }}>
        <Card theme={theme} local={local} h={520} top={700}>
          <div style={{ padding: "60px 56px", fontSize: 54, fontWeight: 800, lineHeight: 1.28 }}>
            <div style={{ fontSize: 120, color: BRAND.red, lineHeight: 0.6, fontFamily: FONT_DISPLAY }}>“</div>
            {(() => {
              const q = typed(ENDING.quote, local, 8, 30);
              const key = "düzgün məlumat";
              const i = ENDING.quote.indexOf(key);
              return (
                <>
                  {q.slice(0, i)}
                  <span style={{ color: "#FF5664" }}>{q.slice(i, i + key.length)}</span>
                  {q.slice(i + key.length)}
                  {q.length < ENDING.quote.length && <Caret frame={local} color="#fff" />}
                </>
              );
            })()}
          </div>
        </Card>
      </div>
      <AbsoluteFill style={{ opacity: brand, background: `radial-gradient(ellipse 80% 60% at 50% 42%, #1A3D68 0%, ${BRAND.navy} 70%)` }}>
        <div style={{ position: "absolute", top: 640, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${0.94 + 0.06 * logoReveal})` }}>
          <Logo size={170} reveal={logoReveal} />
        </div>
        <div style={{ position: "absolute", top: 930, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 56, color: "#fff", opacity: sloganIn, transform: `translateY(${(1 - sloganIn) * 16}px)` }}>
          {ENDING.slogan}
        </div>
        <div style={{ position: "absolute", top: 1060, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: sloganIn }}>
          <div style={{ padding: "14px 34px", borderRadius: 40, background: BRAND.red, color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 32 }}>azpol.pl</div>
        </div>
      </AbsoluteFill>
    </>
  );
};

/* ---------------------------------------------------------------- glitch transition */
const Glitch: React.FC = () => {
  const frame = useCurrentFrame(); // 0…12, cut at 6
  const strength = Math.max(0, 1 - Math.abs(frame - 6) / 6);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const y = (Math.sin(i * 91.7 + frame * 3.1) * 0.5 + 0.5) * 1800;
        const x = Math.sin(i * 13.3 + frame * 7.7) * 120 * strength;
        return <div key={i} style={{ position: "absolute", top: y, left: x, width: 1080, height: 20 + i * 14, background: i % 2 ? "rgba(227,38,54,0.55)" : "rgba(47,111,235,0.45)", opacity: strength, mixBlendMode: "screen" }} />;
      })}
      <AbsoluteFill style={{ background: "#fff", opacity: strength * 0.25 }} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- composition */
export const InfoVideo: React.FC = () => {
  const { frame, t, idx, fps } = useSection();
  const sec = timeline.scenes[idx];
  const theme = SECTIONS[idx].theme;
  const local = frame - Math.round(sec.start * fps);
  const shake = Math.max(0, 1 - local / 8);
  const content = (() => {
    switch (idx) {
      case 0: return <Section1 local={local} theme={theme} />;
      case 1: return <Section2 local={local} theme={theme} />;
      case 2: return <Section3 local={local} theme={theme} frame={frame} />;
      case 3: return <Section4 local={local} />;
      case 4: return <Section5 local={local} theme={theme} />;
      default: return <Section6 local={local} theme={theme} />;
    }
  })();
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <AbsoluteFill style={{ transform: idx > 0 ? `translateX(${Math.sin(local * 2.3) * 14 * shake}px) scale(${1 + 0.04 * shake})` : undefined }}>
        <Background theme={theme} />
        <TopBar theme={theme} step={SECTIONS[idx].step} t={t} />
        <Sequence from={Math.round(sec.start * fps)} durationInFrames={Math.round((sec.end - sec.start) * fps) + 1} layout="none">
          {content}
        </Sequence>
        {idx < 5 || local < 166 ? <Kinetic theme={theme} t={t} frame={frame} /> : null}
        {(idx < 5 || local < 166) && <BottomPill theme={theme} frame={frame} />}
      </AbsoluteFill>
      {timeline.scenes.slice(1).map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps) - 6} durationInFrames={13}>
          <Glitch />
        </Sequence>
      ))}
      <Audio src={staticFile("assets/audio/bed_info.wav")} />
      <Audio src={staticFile("assets/audio/vo_placed.wav")} />
    </AbsoluteFill>
  );
};

export const _avatar = Avatar;
export const _elxan = ELXAN;
