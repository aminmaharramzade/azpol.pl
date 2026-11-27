import React from "react";
import { Composition, Still } from "remotion";
import timeline from "./timeline.json";
import { CharacterSheet } from "./CharacterSheet";
import { Main } from "./Main";
import { InfoVideo } from "./InfoVideo";
import { loadFonts } from "./fonts";

loadFonts();

const frames = Math.round(timeline.totalSeconds * timeline.fps);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="MuradFinal" component={Main} durationInFrames={frames} fps={timeline.fps} width={1080} height={1920} defaultProps={{ preview: false }} />
    <Composition id="MuradPreview" component={Main} durationInFrames={frames} fps={timeline.fps} width={1080} height={1920} defaultProps={{ preview: true }} />
    <Composition id="InfoFinal" component={InfoVideo} durationInFrames={frames} fps={timeline.fps} width={1080} height={1920} />
    <Still id="CharacterSheet" component={CharacterSheet} width={2400} height={1350} />
  </>
);
