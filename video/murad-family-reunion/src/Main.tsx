import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import timeline from "./timeline.json";
import { BrandWipe, Pill, PunchIn, Subtitles } from "./components/Overlay";
import { SPONSORED } from "./content";
import { Scene01_Introduction } from "./scenes/Scene01_Introduction";
import { Scene02_Family } from "./scenes/Scene02_Family";
import { Scene03_InstagramReel } from "./scenes/Scene03_InstagramReel";
import { Scene04_InstagramDM } from "./scenes/Scene04_InstagramDM";
import { Scene05_Documents } from "./scenes/Scene05_Documents";
import { Scene06_Ending } from "./scenes/Scene06_Ending";

const SCENES: Record<string, React.FC> = {
  Scene01_Introduction,
  Scene02_Family,
  Scene03_InstagramReel,
  Scene04_InstagramDM,
  Scene05_Documents,
  Scene06_Ending,
};

const XFADE = 2; // scenes overlap by 2 frames; the brand wipe covers the cut

export const Main: React.FC<{ preview?: boolean }> = ({ preview }) => {
  const { fps } = useVideoConfig();
  const endScene = timeline.scenes[timeline.scenes.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {timeline.scenes.map((s, i) => {
        const C = SCENES[s.id];
        const from = Math.round(s.start * fps);
        const dur = Math.round((s.end - s.start) * fps) + (i < timeline.scenes.length - 1 ? XFADE : 0);
        return (
          <Sequence key={s.id} from={from} durationInFrames={dur} name={s.id}>
            {i === 0 ? <C /> : <PunchIn><C /></PunchIn>}
          </Sequence>
        );
      })}
      {timeline.scenes.slice(1).map((s) => (
        <Sequence key={`w${s.id}`} from={Math.round(s.start * fps) - 8} durationInFrames={18}>
          <BrandWipe />
        </Sequence>
      ))}
      <Subtitles hideFrom={endScene.start} raiseUntil={4.6} />
      {SPONSORED && <Pill text="Reklam · Əməkdaşlıq" top={1600} />}
      <Audio src={staticFile("assets/audio/bed.wav")} />
      <Audio src={staticFile("assets/audio/vo_placed.wav")} />
      {preview && (
        <div style={{ position: "absolute", right: 24, top: 24, background: "#E32636", color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: 28, padding: "6px 14px", borderRadius: 8 }}>
          PREVIEW
        </div>
      )}
    </AbsoluteFill>
  );
};
