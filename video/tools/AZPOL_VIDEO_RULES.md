# AZPOL.PL video rules (shared by /azpol-video-personajli and /azpol-video-personajsiz)

These rules come from the first production ("Muradın ailəsinə qovuşmaq", `video/murad-family-reunion`)
and from the user's feedback on it. Follow all of them for every new video.

## Brand
- AZPOL.PL is an independent Azerbaijani-language information platform for Azerbaijanis in Poland
  (see `.claude/skills/azpol-motion/SKILL.md`). Not an agency, not a state body.
- Colors: Navy `#102C50`, Red `#E32636`, White `#FFFFFF`. Font: Inter (system-installed, covers ə ğ ı İ ö ş ü ç).
- End card: text logo **AZPOL.PL**, slogan **"Polşada, öz dilimizdə."**, small `azpol.pl`. Centered.
- **Spoken outro is exactly: "Azpol — Polşada, öz dilimizdə."** (say "Azpol", not "AZPOL.PL").
  On screen the logo/pill still says `azpol.pl`.

## What NOT to add (user decisions)
- No "Ssenari canlandırması", "uydurma", "reenactment" or similar labels, and no disclaimer at the end.
- No "Reklam" / "Sponsorlu" / "Əməkdaşlıq" labels. People like Elxan Niftaliyev are part of the organization.
- No red rings/frames around random UI. Every highlight must point at something meaningful.
- Never invent legal requirements, deadlines, fees or visa approvals. Don't show fake official documents or stamps.

## Voice-over (ElevenLabs)
- Voice: **"Tural Tahirli – Azerbaijani Narrator"**, voice_id `cRLl2R4P8bz5mqReHveQ`, model **`eleven_v4`**.
- **Plain text, no audio tags** (`[energetic]`, `[warmly]`, etc. made it sound artificial).
- One take (`generations_count: 1`). A full 60 s script costs about 850–900 credits. Check that enough credits are left.
  If the account runs out, tell the user; they can connect another ElevenLabs account.
- Voice samples for the user must be **5–6 seconds long** (one sentence), not full takes.
- Other Azerbaijani voices, in case the user asks: Amalya `DZaip8UahF0Qri1FxU8M` (f), Azar Verdiyev `AKGWkp89mKHLHYRQrjRX` (m, young),
  Arif `ZQJv3hwvRAIC7fvWZ1Qr` (m, calm; the user found it boring).
- Downloads come from `elevenlabsusercontent.com`; it is allowed in the "azpol" environment.
- Get word timings with ElevenLabs speech-to-text (`creative_add_flow_asset_node` on the generation, then
  `creative_transcribe_audio`). Save as `data/vo_words_*.json`.
- **No pauses between scenes**: place the narration continuously and cut scenes on sentence boundaries
  (`CUTS` in `scripts/build_timeline.py`). Don't split it with gaps.
- If you splice a re-recorded line, cut the main take in **silence** (check the RMS envelope). The old
  "AZPOL.PL" start once leaked in as a doubled "A".

## Text on screen
- Azerbaijani, correct spelling; key words highlighted with **varied designs** (red chip, navy chip,
  marker stroke, outlined box + emoji badge, gradient pill) and a **matching emoji** per word
  (`src/components/Highlight.tsx`: `EMOJI` map). Add new key words to `HIGHLIGHT` in `build_timeline.py`
  and to `EMOJI`.
- Typing (search bars, chat input, quotes) appears **word by word or as a typewriter**, with **typing SFX**,
  and the camera **zooms into the text while typing, then pulls back**. Never show the same text twice
  (no extra "lens" copy).
- **Everything centered** (text blocks, cards, phone, chips, bottom pill). The bottom pill is **static**:
  no blinking dot, and it doesn't move with transitions.
- Safe areas: keep important content between y≈250 and y≈1570 (1080×1920).

## Phone / Instagram
- The phone must be **fully visible** whenever Reels or profile screens are shown (no top cut-off).
  Zoom into the phone only for typing, and mask the zoom so it never covers the caption text.
- Instagram UI: dark mode, real layout (`src/components/instagram/*`). Only real data that the user
  supplied (profile photo, numbers, bio, real Reel video). Real Reel videos are cropped to 9:16 and
  played **inside a `<Sequence>`** so their time starts at the scene start (otherwise they render black).

## Transitions & sound
- No plain cross-fades. Character version: brand wipe (navy/red/white diagonal) + punch-in.
  Character-free version: glitch bars + short shake. Each cut gets a **whoosh**.
- SFX are synthesized in `scripts/build_audio.py` (no licensed samples): whoosh, typing, pop, tick,
  send/receive, tap, scroll, keys, door, etc. Music: original synthesized piano/pad bed, ducked under the voice.
- Final loudness: `loudnorm=I=-14:TP=-1.5` (≈ −14 LUFS).

## Render & QA (mandatory before sending anything)
- Render with **`--concurrency=1`**. Parallel tabs dropped compositor layers at 1080×1920, and the phone
  body flickered or vanished in random frames. `--gl=angle` made it worse.
- Pass `--browser-executable=/opt/pw-browsers/chromium --timeout=120000`.
- After rendering, **inspect the actual MP4**, not only stills:
  - every frame (fps 15+) of every phone/Reels segment, looking for flicker or a missing phone body;
  - all scene transitions;
  - the last 1.5 s (end card stable and centered);
  - loudness, and that the outro says "Azpol" once.
- Only then send the file with `SendUserFile` and commit/push.

## Delivery
- Talk to the user in Azerbaijani, briefly.
- Commit + push to the session branch after every finished step (a stop hook requires a clean tree).
- Large generated WAVs are git-ignored; MP4 deliverables are committed.
