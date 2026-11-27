import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Camera, Grade, Vignette } from "../components/Camera";
import { Face } from "../components/Face";
import { Murad } from "../components/Murad";
import { SCREEN_H, SCREEN_W, StatusBar } from "../components/Phone";
import { PhoneShot } from "../components/PhoneShot";
import { FamilyPhoto, FLOOR_Y, Room, ROOM_W, SofaBack, SofaFront } from "../components/Sets";
import { kf, prog } from "../theme";

/** The family on the video call — original fictional characters, same rig as Murad. */
const FamilyVideo: React.FC<{ f: number }> = ({ f }) => {
  const wave = Math.sin(f / 4) * 22;
  return (
    <svg width={SCREEN_W} height={SCREEN_H} viewBox="0 0 390 844">
      <defs>
        <linearGradient id="callbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E7D3B6" />
          <stop offset="100%" stopColor="#B9946D" />
        </linearGradient>
      </defs>
      <rect width={390} height={844} fill="url(#callbg)" />
      <rect x={250} y={120} width={110} height={150} rx={6} fill="#8B6B4E" opacity={0.5} />
      <rect x={30} y={160} width={130} height={8} fill="#6E5640" opacity={0.4} />
      {/* wife */}
      <g transform={`translate(150 ${520 + Math.sin(f / 30) * 3})`}>
        <path d="M -150 330 C -150 150, 150 150, 150 330 Z" fill="#B8475A" />
        <g transform="translate(0 0) scale(1.05)">
          <Face hair="woman" expr={{ smile: 0.8, lid: 0.15, browRaise: 0.2 }} turn={0.1} />
        </g>
      </g>
      {/* child waving */}
      <g transform={`translate(285 ${610 + Math.sin(f / 9) * 4})`}>
        <path d="M -95 240 C -95 110, 95 110, 95 240 Z" fill="#F2B84B" />
        <g transform={`translate(70 70) rotate(${-150 + wave})`}>
          <rect x={-16} y={-6} width={32} height={110} rx={16} fill="#F2B84B" />
          <circle cx={0} cy={112} r={20} fill="#F3C9A6" />
        </g>
        <g transform="scale(0.78)">
          <Face hair="child" expr={{ smile: 1, mouthOpen: 0.6, lid: 0.1, browRaise: 0.4 }} turn={-0.2} />
        </g>
      </g>
    </svg>
  );
};

const CallUI: React.FC<{ f: number; state: "ringing" | "connected" | "ended"; seconds: number }> = ({ f, state, seconds }) => (
  <div style={{ position: "absolute", inset: 0, background: "#111", color: "#fff" }}>
    {state === "connected" ? (
      <FamilyVideo f={f} />
    ) : (
      <div style={{ position: "absolute", inset: 0, filter: "blur(14px) brightness(0.55)" }}>
        <FamilyPhoto w={SCREEN_W} h={SCREEN_H} />
      </div>
    )}
    <StatusBar />
    {state !== "connected" && (
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ width: 120, height: 120, borderRadius: 60, overflow: "hidden", margin: "0 auto", border: "3px solid rgba(255,255,255,0.6)" }}>
          <FamilyPhoto w={120} h={120} />
        </div>
        <div style={{ fontSize: 30, fontWeight: 600, marginTop: 18 }}>Həyat yoldaşım</div>
        <div style={{ fontSize: 17, opacity: 0.8, marginTop: 6 }}>{state === "ringing" ? "Zəng edilir…" : "Zəng bitdi"}</div>
      </div>
    )}
    {state === "connected" && (
      <>
        <div style={{ position: "absolute", top: 60, left: 0, right: 0, textAlign: "center", textShadow: "0 1px 3px rgba(0,0,0,.5)" }}>
          <div style={{ fontSize: 19, fontWeight: 600 }}>Həyat yoldaşım</div>
          <div style={{ fontSize: 14, opacity: 0.9 }}>00:{String(seconds).padStart(2, "0")}</div>
        </div>
        {/* picture-in-picture: Murad */}
        <div style={{ position: "absolute", right: 16, top: 110, width: 104, height: 150, borderRadius: 14, overflow: "hidden", background: "#C9AD8C", border: "1.5px solid rgba(255,255,255,0.5)" }}>
          <svg width={104} height={150} viewBox="-110 -140 220 320">
            <path d="M -110 180 C -110 100, 110 100, 110 180 Z" fill="#4F6A80" />
            <Face hair="murad" stubble expr={{ smile: 0.6, lid: 0.25, browSad: 0.5 }} />
          </svg>
        </div>
      </>
    )}
    {state !== "ended" && (
      <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        {["#3A3A3C", "#3A3A3C", "#FF3B30"].map((c, i) => (
          <div key={i} style={{ width: 62, height: 62, borderRadius: 31, background: c, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={28} height={28} viewBox="0 0 24 24">
              {i === 0 && <path d="M12 3 A 3 3 0 0 1 15 6 V 12 A 3 3 0 0 1 9 12 V 6 A 3 3 0 0 1 12 3 Z M6 11 A 6 6 0 0 0 18 11 M12 17 V 21" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" />}
              {i === 1 && <path d="M3 7 H 15 V 17 H 3 Z M15 10.5 L 21 7.5 V 16.5 L 15 13.5" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />}
              {i === 2 && <path d="M3 13 C 7 9, 17 9, 21 13 L 19 16 L 15.5 14.5 V 12.5 C 13 11.8, 11 11.8, 8.5 12.5 V 14.5 L 5 16 Z" fill="#fff" />}
            </svg>
          </div>
        ))}
      </div>
    )}
  </div>
);

/** 14–24.7 s: missing his family — photo, video call, emotional close-up. */
export const Scene02_Family: React.FC = () => {
  const f = useCurrentFrame();

  // A: over-the-shoulder, family photo on the phone (0–78)
  if (f < 78) {
    return (
      <AbsoluteFill>
        <Camera focusX={540} focusY={kf(f, [[0, 1000], [78, 940]])} zoom={kf(f, [[0, 1.0], [78, 1.08]])}>
          <PhoneShot frame={f} glare={kf(f, [[0, 0.2], [78, 0.45]])} tilt={-3}>
            <div style={{ position: "absolute", inset: 0, background: "#000" }}>
              <div style={{ position: "absolute", top: 170, left: 0 }}>
                <FamilyPhoto w={SCREEN_W} h={300} />
              </div>
              <StatusBar />
              <div style={{ position: "absolute", top: 64, left: 0, right: 0, textAlign: "center", color: "#fff", fontSize: 15, fontWeight: 600 }}>Şəkillər</div>
            </div>
          </PhoneShot>
          {/* Murad's shoulder + back of head in the foreground (out of focus) */}
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: "blur(6px)" }}>
            <path d="M -200 1920 C -150 1500, 200 1400, 380 1520 L 420 1920 Z" fill="#3B5165" />
            <g transform="translate(90 1300) scale(2.2)">
              <Face hair="murad" back />
            </g>
          </svg>
        </Camera>
        <Vignette strength={0.55} />
      </AbsoluteFill>
    );
  }

  // B: call ringing (78–126) / connected (126–210) / D: ended → photo (270–321)
  const callShot = (state: "ringing" | "connected" | "ended") => (
    <AbsoluteFill>
      <Camera focusX={540} focusY={kf(f, [[78, 900], [210, 860], [270, 900], [321, 860]])} zoom={kf(f, [[78, 1.12], [210, 1.22], [270, 1.12], [321, 1.25]])}>
        <PhoneShot frame={f} glare={kf(f, [[78, 0.3], [321, 0.7]])} tilt={-2}>
          {state === "ended" && f > 288 ? (
            <div style={{ position: "absolute", inset: 0, background: "#000" }}>
              <FamilyPhoto w={SCREEN_W} h={SCREEN_H} />
              <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,.4)" }}>
                <div style={{ fontSize: 18, fontWeight: 600 }}>Cümə, 27 noyabr</div>
                <div style={{ fontSize: 82, fontWeight: 700, lineHeight: 1 }}>21:49</div>
              </div>
            </div>
          ) : (
            <CallUI f={f} state={state} seconds={Math.max(0, Math.floor((f - 126) / 30)) + 3} />
          )}
        </PhoneShot>
      </Camera>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
  if (f < 126) return callShot("ringing");
  if (f < 210) return callShot("connected");

  // C: emotional close-up (210–270)
  if (f < 270) {
    const g = f - 210;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Camera focusX={1700} focusY={kf(g, [[0, 850], [60, 830]])} zoom={kf(g, [[0, 2.6], [60, 2.9]])} width={ROOM_W}>
          <Room frame={f} />
          <SofaBack />
          <svg width={ROOM_W} height={1920} style={{ position: "absolute", inset: 0 }}>
            <g transform={`translate(1700 ${FLOOR_Y}) scale(1.15)`}>
              <Murad
                pose="sit"
                turn={0.1}
                armR={{ sh: 28, el: 118 }}
                armL={{ sh: 22, el: 100 }}
                holding="phone"
                phoneGlow={1}
                expr={{ smile: kf(g, [[0, 0.2], [20, 0.6]]), lid: 0.28, browSad: 0.75, eyeY: 0.55, eyeX: 0.05 }}
                headTilt={kf(g, [[0, 0], [60, -4]])}
                slump={0.4}
                breathe={f}
              />
            </g>
          </svg>
          <SofaFront />
        </Camera>
        <Grade warm={0.18} />
        <Vignette strength={0.55} />
      </AbsoluteFill>
    );
  }
  return callShot("ended");
};

export const _unused = prog;
