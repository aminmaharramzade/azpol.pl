# AZPOL.PL — "Muradın ailəsinə qovuşmaq" (vertical video)

Editable Remotion (React + TypeScript) project for a 65-second, 9:16 informational short, in two versions: with the animated character (`MuradFinal`) and character-free kinetic-text version (`InfoFinal`), for Instagram Reels, TikTok and YouTube Shorts.

| Output | Path |
|---|---|
| Final video — with character (1080×1920, 30 fps, H.264/AAC) | `out/AZPOL_Murad_Family_Reunion_Final.mp4` |
| Final video — character-free (kinetic text + UI cards) | `out/AZPOL_Murad_Info_NoCharacter_Final.mp4` |
| Preview (540×960, "PREVIEW" badge) | `out/AZPOL_Murad_Preview.mp4` |
| Voice-over script | `out/AZPOL_Murad_Voiceover.txt` |
| Subtitles (SRT) | `out/AZPOL_Murad_Subtitles.srt` |
| Storyboard | `out/AZPOL_Murad_Storyboard.md` |
| Character sheet and asset stills | `AZPOL_Murad_Assets/` |

## Requirements

- Node 18+ and `npm install`
- Python 3 with `numpy`, and `ffmpeg` (audio build and loudness normalization)
- The **Inter** font installed on the system (`fonts-inter` on Debian/Ubuntu, or the files in `public/assets/fonts/`). Renders use the system Inter. The Studio loads the bundled files.
- A Chromium build. The scripts point to `/opt/pw-browsers/chromium`; change `--browser-executable` in `package.json`, or remove it to let Remotion download its own.

## How to run

```bash
npm install
npm run timeline && npm run audio   # (re)build timeline.json, SRT and the audio WAVs (not committed)
npm run studio          # live editor at http://localhost:3000
npm run preview         # half-resolution preview → out/AZPOL_Murad_Preview.mp4
npm run render          # final render (character) + loudness normalisation
npx remotion render src/index.ts InfoFinal out/info.mp4 --browser-executable=/opt/pw-browsers/chromium   # character-free version
npm run sheet           # re-export Murad's character sheet
```

## Project structure

```
src/
  Main.tsx                 scene sequencing, cross-fades, subtitles, audio
  timeline.json            GENERATED — scene times, VO placement, subtitles, SFX
  content.ts               ALL editable on-screen text (Elxan's profile, DM messages, checklist, ending)
  scenes/Scene01_Introduction.tsx … Scene06_Ending.tsx   (character version)
  InfoVideo.tsx            character-free version (kinetic captions, UI cards, glitch transitions)
  components/
    Face.tsx, Murad.tsx    one character rig used in every shot (consistent look)
    Sets.tsx               exterior, living room, desk, family photo
    Phone.tsx, PhoneShot.tsx  realistic phone frame + hand-held framing
    instagram/             Reels feed, profile page, Direct thread, icons
    Overlay.tsx            subtitles, text logo, labels
scripts/
  build_timeline.py        voice-over words → timeline.json + SRT
  build_audio.py           places the VO, synthesises music and SFX, ducks music under the voice
public/assets/             fonts, audio, Instagram media
data/                      ElevenLabs word timings, original user-supplied Reel, unused VO take
```

## How to change the voice-over

1. Generate a new take: current voice is **"Tural Tahirli – Azerbaijani Narrator"** (`cRLl2R4P8bz5mqReHveQ`), model `eleven_v4`, plain text without tags (tags made it sound artificial). Save it and set `VO_FILE` in `scripts/build_timeline.py`.
2. Get word timings (ElevenLabs speech-to-text with timestamps) and set `VO_WORDS` in `scripts/build_timeline.py` (`{"words":[{"text","type","start","end"}…]}`).
3. Update `VO_SEGMENTS` in `scripts/build_timeline.py` (source start/end of each sentence group and where it is placed).
4. `npm run timeline && npm run audio && npm run preview`

Never commit an API key. Keep `ELEVENLABS_API_KEY` in your environment only.

## How to change the subtitles

Subtitles are generated from the voice-over word timings, so they always match what is said.
- Wording/spelling: edit the words in `data/vo_words.json` (keep the timings), then `npm run timeline`.
- Line length: `MAX_WORDS` in `scripts/build_timeline.py`.
- Red highlighted words: `HIGHLIGHT` in `scripts/build_timeline.py`.
- Style and position: `Subtitles` in `src/components/Overlay.tsx`.
`npm run timeline` also rewrites `out/AZPOL_Murad_Subtitles.srt`.

## How to replace Elxan's profile image

The real profile photo is at `public/assets/instagram/elxan_profile.jpg` (supplied by the user). To replace it:
1. Crop the profile photo to a square and save it as `public/assets/instagram/elxan_profile.jpg`.
2. In `src/content.ts` set `avatar: "assets/instagram/elxan_profile.jpg"`.
3. Re-render. The photo appears in the Reel, the profile page, the Direct header, the intro card and the message avatars.

Profile numbers, bio, link and the Reel video are also set in `ELXAN` in `src/content.ts`. The Reel is `public/assets/instagram/elxan_reel.mp4`, a 9:16 crop of the original in `data/source/`. To use a different part of it, change `reelStartSeconds`.

## How to change the Instagram messages

Edit `DM_MESSAGES` in `src/content.ts`. The timing of each message (typing start and send or arrival frame) is in `DM_SCHEDULE` in `src/scenes/Scene04_InstagramDM.tsx`. If you move a message, move its `send`, `receive` or `vibrate` cue in `SFX` in `scripts/build_timeline.py` too. The cue time is scene 4's start (32.8 s) plus frame ÷ 30. Then run `npm run timeline && npm run audio`.

If the video is a paid collaboration, set `SPONSORED = true` in `src/content.ts` to show a "Reklam · Əməkdaşlıq" label.

## How to render again

```bash
npm run timeline   # only if voice-over/subtitle/SFX timing changed
npm run audio      # only if VO or SFX changed
npm run preview    # check
npm run render     # final
```

## Sources and licences

- Voice-over: ElevenLabs, "Tural Tahirli – Azerbaijani Narrator" (eleven_v4). Earlier Arif/Amalya takes are kept in `data/` for reference.
- Elxan Niftaliyev's Reel and profile data: supplied by the user, with Elxan's consent as stated by the user.
- Music and sound effects: synthesized from scratch in `scripts/build_audio.py`. No samples, so no licensing issues.
- Fonts: Inter (SIL Open Font License, see `public/assets/fonts/LICENSE-Inter.txt`).
- Characters, sets and UI icons: original drawings in this project. No Instagram logo is used.
