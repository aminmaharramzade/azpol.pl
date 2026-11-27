import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Camera, Grade, Vignette } from "../components/Camera";
import { Murad } from "../components/Murad";
import { ReelsFeed } from "../components/instagram/Reels";
import { PhoneShot, screenToWorld } from "../components/PhoneShot";
import { FLOOR_Y, Room, ROOM_W, SofaBack, SofaFront } from "../components/Sets";
import { REEL_TEXT } from "../content";
import { BRAND, FONT, kf, prog } from "../theme";

/** Shared: the Reels feed on Murad's phone. Exported for Scene 4's opening. */
export const reelScroll = (f: number) =>
  kf(f, [[0, 0], [18, 0], [28, 1], [57, 1], [70, 2.04], [76, 1.99], [82, 2]], Easing.bezier(0.3, 0, 0.2, 1));

/** 24.7–32.8 s: Murad scrolls Reels and stops on Elxan's informational video. */
export const Scene03_InstagramReel: React.FC = () => {
  const f = useCurrentFrame();

  // B: reaction close-up (135–189)
  if (f >= 135 && f < 189) {
    const g = f - 135;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Camera focusX={1700} focusY={kf(g, [[0, 840], [54, 820]])} zoom={kf(g, [[0, 2.7], [54, 3.0]])} width={ROOM_W}>
          <Room frame={f} />
          <SofaBack />
          <svg width={ROOM_W} height={1920} style={{ position: "absolute", inset: 0 }}>
            <g transform={`translate(1700 ${FLOOR_Y}) scale(1.15)`}>
              <Murad
                pose="sit"
                turn={0.05}
                armR={{ sh: 30, el: 122 }}
                armL={{ sh: 22, el: 100 }}
                holding="phone"
                phoneGlow={1}
                expr={{
                  smile: kf(g, [[0, 0], [40, 0.35]]),
                  lid: kf(g, [[0, 0.3], [12, 0.02]]),
                  browRaise: kf(g, [[0, 0], [12, 0.8], [54, 0.5]]),
                  browSad: kf(g, [[0, 0.4], [20, 0.1]]),
                  eyeY: 0.55,
                }}
                headNod={kf(g, [[0, 0], [14, -10]])}
                slump={kf(g, [[0, 0.5], [16, 0]])}
                breathe={f}
              />
            </g>
          </svg>
          <SofaFront />
        </Camera>
        <Grade warm={0.12} />
        <Vignette strength={0.5} />
      </AbsoluteFill>
    );
  }

  // A (0–135) and C (189–243): the phone
  const user = screenToWorld(70, 690);
  const zoom = f < 135 ? kf(f, [[0, 1.0], [82, 1.0], [135, 1.12]]) : kf(f, [[189, 1.08], [243, 1.16]]);
  const fy = f < 135 ? kf(f, [[0, 960], [82, 960], [135, 1000]]) : 990;
  const textIn = prog(f, 196, 210);
  return (
    <AbsoluteFill>
      <Camera focusX={540} focusY={fy} zoom={zoom}>
        <PhoneShot frame={f} glare={kf(f, [[0, 0.15], [243, 0.6]])} tilt={-2}>
          <ReelsFeed scroll={reelScroll(f)} frame={f} highlight={f > 189 ? prog(f, 196, 210) : prog(f, 100, 118)} />
        </PhoneShot>
        {/* subtle highlight ring around the username when Murad notices it */}
        <div
          style={{
            position: "absolute",
            left: user.x - 30,
            top: user.y - 40,
            width: 330,
            height: 80,
            borderRadius: 40,
            border: `4px solid ${BRAND.red}`,
            opacity: f < 135 ? prog(f, 100, 112) * (1 - prog(f, 126, 134)) : 0,
          }}
        />
      </Camera>
      {/* required on-screen text (over the top of the phone, safe area) */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: 290,
            left: 80,
            right: 160,
            opacity: textIn,
            transform: `translateY(${(1 - textIn) * 20}px)`,
            background: BRAND.navy,
            borderLeft: `10px solid ${BRAND.red}`,
            borderRadius: 16,
            padding: "22px 26px",
            color: "#fff",
            fontFamily: FONT,
            boxShadow: "0 18px 40px rgba(0,0,0,0.4)",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 46 }}>{REEL_TEXT.title}</div>
          <div style={{ fontWeight: 500, fontSize: 32, marginTop: 6, lineHeight: 1.25 }}>{REEL_TEXT.subtitle}</div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};
