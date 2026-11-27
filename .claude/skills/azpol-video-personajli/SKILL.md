---
name: azpol-video-personajli
description: Make a new AZPOL.PL vertical video (9:16, Reels/TikTok/Shorts) WITH an animated character, in the style of the "Murad" film — a stylized original character in a soft 3D-shaded look, story scenes, a realistic phone/Instagram UI, Tural's Azerbaijani voice-over, emoji subtitles, brand-wipe transitions and the AZPOL.PL end card. Use when the user asks for a "personajlı" video on any topic or script.
---

# /azpol-video-personajli — AZPOL.PL video with a character

The user gives a topic, a script, or a description of the story ("…haqqında personajlı video hazırla").
Produce a finished, checked MP4 in the proven style of `video/murad-family-reunion` (composition `MuradFinal`).

**First read `video/tools/AZPOL_VIDEO_RULES.md` and follow every rule in it.**

## Workflow

1. **Understand the request.** If the topic needs legal or administrative facts, use only verified,
   official information, or keep the story about *finding* information without promising results.
   Ask only if something essential is missing (for example a real person's photo or video).
2. **Write the script in Azerbaijani** (about 110–130 words, 50–60 s, simple and warm). End with
   "Azpol — Polşada, öz dilimizdə." Show the script to the user only if they asked to see it first;
   otherwise continue.
3. **Plan 5–6 scenes** (story beats, one sentence group each): what the viewer sees, camera and SFX.
4. **Scaffold:** `video/tools/new_video.sh <slug>` copies the template (code, rig, sets, phone/Instagram
   UI, audio builder) into `video/<slug>/`.
5. **Voice-over:** Tural `cRLl2R4P8bz5mqReHveQ`, `eleven_v4`, plain text, 1 take. Download it, transcribe for
   word timings, then set `VO_FILES`, `VO_SEGMENTS`, `CUTS`, `SCENE_IDS`, `HIGHLIGHT` and `SFX` in
   `scripts/build_timeline.py`. Run `npm run timeline && npm run audio`.
6. **Scenes:** adapt or replace `src/scenes/Scene0X_*.tsx`, `src/content.ts` and `src/Main.tsx`
   (scene map). Reuse:
   - `components/Face.tsx` and `components/Murad.tsx`: one character rig. For a new protagonist, change
     only colours, hair or clothing parameters, keep it consistent in every shot, and keep it an **original**
     design (never a recreation of a known character).
   - `components/Sets.tsx` (exterior, room, desk), `PhoneShot.tsx`, `instagram/*`, `Overlay.tsx`
     (subtitles with emojis, typewriter, brand wipe, punch-in), `Highlight.tsx`.
7. **Check stills** at key frames (`npx remotion still … --scale=0.25`) and fix layout: everything centered,
   phone fully visible, nothing covering faces or subtitles.
8. **Render:** `npm run render` (concurrency 1, then loudness normalization). Expect about 15–20 minutes for
   60 s. Run it in the background and wait with a Monitor.
9. **QA the MP4** as the rules describe (phone segments frame by frame, transitions, last 1.5 s, loudness,
   outro). Fix and re-render if anything is off.
10. **Deliver:** `SendUserFile` with `display: "render"`, a short Azerbaijani summary, commit and push.
    Also write `out/*_Voiceover.txt`, `out/*_Subtitles.srt` and a short storyboard.

## If the user wants both versions
Build this one, then run `/azpol-video-personajsiz` on the same voice-over and timeline. It has its own
composition (`InfoFinal` in `src/InfoVideo.tsx`) and shares `timeline.json` and `vo_placed.wav`.
