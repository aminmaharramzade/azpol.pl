import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Camera, Grade, Vignette } from "../components/Camera";
import { DirectThread, DMSchedule } from "../components/instagram/Direct";
import { ProfilePage } from "../components/instagram/Profile";
import { ReelsFeed } from "../components/instagram/Reels";
import { Murad } from "../components/Murad";
import { SCREEN_W } from "../components/Phone";
import { PhoneShot, screenToWorld, Tap } from "../components/PhoneShot";
import { FLOOR_Y, Room, ROOM_W, SofaBack, SofaFront } from "../components/Sets";
import { kf, prog } from "../theme";

/** Message timing (scene-local frames). Matches SFX cues in scripts/build_timeline.py. */
export const DM_SCHEDULE: DMSchedule = [
  { typeStart: 80, at: 135 },
  { typeStart: 145, at: 195 },
  { typeStart: 205, at: 261 },
  { typeStart: 271, at: 315 },
];

/** 32.8–46.6 s: profile → Direct → scripted conversation (reenactment). */
export const Scene04_InstagramDM: React.FC = () => {
  const f = useCurrentFrame();

  // closing reaction close-up (366–414)
  if (f >= 366) {
    const g = f - 366;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Camera focusX={1700} focusY={830} zoom={kf(g, [[0, 2.8], [48, 3.0]])} width={ROOM_W}>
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
                expr={{ smile: 0.5, lid: 0.15, browRaise: 0.3, browSad: 0.2, eyeY: 0.55 }}
                headNod={Math.sin(g / 6) * 4}
                breathe={f}
              />
            </g>
          </svg>
          <SofaFront />
        </Camera>
        <Grade warm={0.14} />
        <Vignette strength={0.5} />
      </AbsoluteFill>
    );
  }

  const profileX = (1 - prog(f, 27, 39)) * SCREEN_W;
  const dmX = (1 - prog(f, 66, 76)) * SCREEN_W;
  const avatar = screenToWorld(30, 690);
  const msgBtn = screenToWorld(232, 388);
  // zoom into the input bar while Murad types, back to the thread when messages arrive
  const typingZoom = (s: number, e: number) => (f >= s - 8 && f <= e + 10 ? kf(f, [[s - 8, 0], [s + 4, 1], [e, 1], [e + 10, 0]]) : 0);
  const tz = Math.max(typingZoom(DM_SCHEDULE[0].typeStart, DM_SCHEDULE[0].at), typingZoom(DM_SCHEDULE[2].typeStart, DM_SCHEDULE[2].at));
  const zoom = kf(f, [[0, 1.0], [66, 1.0], [90, 1.25], [366, 1.28]]) + tz * 0.45;
  const focusY = kf(f, [[0, 960], [66, 960], [90, 990]]) + tz * 250;

  return (
    <AbsoluteFill>
      <Camera focusX={540} focusY={focusY} zoom={zoom}>
        <PhoneShot frame={f} glare={kf(f, [[0, 0.3], [366, 0.8]])} tilt={-1.5}>
          {f < 40 && <ReelsFeed scroll={2} frame={f + 243} />}
          {f >= 27 && f < 78 && (
            <div style={{ position: "absolute", inset: 0, transform: `translateX(${profileX}px)` }}>
              <ProfilePage pressMessage={f >= 60 && f < 68 ? 1 : 0} />
            </div>
          )}
          {f >= 66 && (
            <div style={{ position: "absolute", inset: 0, transform: `translateX(${dmX}px)` }}>
              <DirectThread frame={f} schedule={DM_SCHEDULE} />
            </div>
          )}
        </PhoneShot>
        <Tap x={avatar.x} y={avatar.y} t={(f - 22) / 12} />
        <Tap x={msgBtn.x} y={msgBtn.y} t={(f - 58) / 12} />
      </Camera>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};
