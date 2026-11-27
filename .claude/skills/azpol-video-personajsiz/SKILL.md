---
name: azpol-video-personajsiz
description: Make a new AZPOL.PL vertical video (9:16, Reels/TikTok/Shorts) WITHOUT a character — kinetic Azerbaijani captions appearing word by word with emoji highlights in varied designs, animated UI cards below, a step indicator, phone/Instagram screens, glitch transitions, Tural's voice-over and the AZPOL.PL end card. Use when the user asks for a "personajsız" video on any topic or script.
---

# /azpol-video-personajsiz — AZPOL.PL video without a character

The user gives a topic, a script, or a reference ("bu tipdə hazırla"). Produce a finished, checked MP4
in the style of `InfoFinal` (`video/murad-family-reunion/src/InfoVideo.tsx`).

**First read `video/tools/AZPOL_VIDEO_RULES.md` and follow every rule in it.**
If the user sends a reference video, copy only its *format* (rhythm, kinetic text, cards). Never copy its
content, branding or exact layout. The design stays AZPOL.PL.

## Layout (1080×1920)
- Top bar (y≈255): `AZPOL.PL` label on the left; step pills (for example "Sual · Məlumat · Addım") on the
  right. These are static and don't move with transitions.
- Kinetic captions (y≈340, centered, 64 px Inter Bold): words appear as Tural says them. Key words use
  `HighlightWord` (5 designs plus an emoji).
- Card area (y≈590–1470, centered): one animated card per beat. Examples:
  - route or map card, clock card, call card;
  - search bar with the question typed word by word;
  - checklist with ticks;
  - quote card;
  - phone with Reels, profile or Direct screens, fully visible, zooming only into the input while typing.
- Bottom pill (y≈1490, centered, static): `azpol.pl · Polşada, öz dilimizdə`.
- Sections alternate light (`#F3F4F7`) and dark (`#0B1B31`) backgrounds with a subtle grid.
- Ending: navy brand card, AZPOL.PL logo reveal, slogan, red `azpol.pl` pill.

## Workflow

1. **Understand the request.** Verify any legal or administrative facts with official sources. Never invent
   requirements, deadlines or fees.
2. **Script in Azerbaijani** (about 110–130 words), ending with "Azpol — Polşada, öz dilimizdə."
3. **Beats → cards:** for each sentence group, decide which card visualizes it and which words to highlight
   (add them to `HIGHLIGHT` and `EMOJI`).
4. **Scaffold:** `video/tools/new_video.sh <slug>` (if both versions are wanted, use the same project).
5. **Voice-over:** Tural, `eleven_v4`, plain text, 1 take. Transcribe it, set up `build_timeline.py`
   (continuous narration, scene cuts on sentence boundaries, `SFX_INFO` cues: pop, typing, tick, whoosh,
   send/receive). Run `npm run timeline && npm run audio`.
6. **Build** `src/InfoVideo.tsx` sections (reuse `Card`, `CardHeader`, `PhoneCard`, `Kinetic`, `Glitch`,
   `TopBar`, `BottomPill`). Real videos must play inside a `<Sequence>` that starts at their section.
7. **Stills check**, then render:
   ```
   npx remotion render src/index.ts InfoFinal out/_info_raw.mp4 --codec=h264 --audio-codec=aac \
     --pixel-format=yuv420p --crf=18 --concurrency=1 --timeout=120000 \
     --browser-executable=/opt/pw-browsers/chromium
   ffmpeg -i out/_info_raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k \
     -movflags +faststart out/AZPOL_<slug>_NoCharacter_Final.mp4
   ```
   It takes about 10 minutes for 60 s. Run it in the background and wait with a Monitor.
8. **QA the MP4** frame by frame where phones appear, plus all transitions, the last 1.5 s, loudness and
   the outro. Fix and re-render before sending.
9. **Deliver:** `SendUserFile` (`display: "render"`), a short Azerbaijani summary, commit and push.
