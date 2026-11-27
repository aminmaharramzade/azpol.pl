#!/usr/bin/env python3
"""Builds src/timeline.json (scene timing, voice-over placement, subtitles, SFX cues)
and out/AZPOL_Murad_Subtitles.srt from the voice-over word timings (VO_WORDS).

Edit the CONFIG section to change scene lengths, voice-over placement or subtitle text.
Then run:  python3 scripts/build_timeline.py && python3 scripts/build_audio.py
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30

# ---------------------------------------------------------------- CONFIG
# Voice-over segments: (start, end) in the ORIGINAL ElevenLabs file, and where they
# are placed on the video timeline (seconds).
# Voice-over: ElevenLabs "Tural Tahirli – Azerbaijani Narrator", model eleven_v4.
# The narration runs continuously (no pauses between scenes). The closing line was
# re-recorded as "Azpol — Polşada, öz dilimizdə." (outro file).
VO_FILES = {
    "main": ("public/assets/audio/vo_tural_v4.mp3", "data/vo_words_tural.json"),
    "outro": ("public/assets/audio/vo_tural_v4_outro.mp3", "data/vo_words_tural_outro.json"),
}
VO_START = 0.3
VO_SEGMENTS = [
    # file, src_start, src_end, place_at
    # main take is cut at 55.90 s (silence) — after that it starts "AZPOL.PL", which would
    # double the "A" with the re-recorded outro
    ("main", 0.00, 55.90, VO_START),
    ("outro", 0.00, 2.88, VO_START + 55.90 + 0.25),
]
# Scene cuts sit on sentence boundaries of the main take (source seconds)
CUTS = [12.32, 22.88, 30.74, 42.82, 50.39]
SCENE_IDS = ["Scene01_Introduction", "Scene02_Family", "Scene03_InstagramReel",
             "Scene04_InstagramDM", "Scene05_Documents", "Scene06_Ending"]
TOTAL = round(VO_SEGMENTS[-1][3] + 2.88 + 1.5, 2)
_b = [0.0] + [round(VO_START + c, 2) for c in CUTS] + [TOTAL]
SCENES = [(SCENE_IDS[i], _b[i], _b[i + 1]) for i in range(6)]

# Words to highlight in AZPOL red (lower-case, punctuation ignored)
HIGHLIGHT = {"muraddır", "polşaya", "yorğun", "ailəsindən", "səbirsizliklə", "sual", "ailəmi",
             "instagram-da", "ailə", "birləşməsi", "video", "elxan", "mesaj", "sənədləri",
             "müraciət", "düzgün", "məlumat", "azpol", "polşada"}

# Subtitle cues are cut at sentence punctuation and at most this many words
MAX_WORDS = 5

# SFX cues as (name, scene index, seconds into that scene[, duration]).
def _abs(cues):
    out = [("whoosh", SCENES[i][1] - 0.2) for i in range(1, 6)]
    for c in cues:
        out.append((c[0], round(SCENES[c[1]][1] + c[2], 3)) + tuple(c[3:]))
    return out

SFX = _abs([
    ("door", 0, 3.9), ("keys", 0, 6.2), ("jacket", 0, 7.6), ("sofa", 0, 8.9),
    ("call_ring", 1, 3.0), ("call_end", 1, 9.0),
    ("scroll", 2, 0.6), ("scroll", 2, 1.9), ("pop", 2, 6.5), ("typing", 2, 6.55, 1.1),
    ("tap", 3, 0.9), ("tap", 3, 2.0), ("typing", 3, 2.7, 1.75), ("send", 3, 4.5),
    ("vibrate", 3, 6.5), ("receive", 3, 6.5), ("typing", 3, 6.85, 1.8), ("send", 3, 8.7),
    ("vibrate", 3, 10.5), ("receive", 3, 10.5),
    ("paper", 4, 1.0), ("paper", 4, 2.6), ("keyboard", 4, 3.7),
    ("typing", 5, 0.3, 2.2), ("phone_down", 5, 3.0), ("pop", 5, 5.75),
])
SFX_INFO = _abs([
    ("pop", 0, 0.4), ("pop", 0, 4.6), ("pop", 0, 9.3),
    ("call_ring", 1, 1.0), ("typing", 1, 5.8, 2.3), ("pop", 1, 8.4),
    ("scroll", 2, 0.6), ("scroll", 2, 1.9), ("typing", 2, 6.55, 1.1),
    ("tap", 3, 0.9), ("tap", 3, 2.0), ("typing", 3, 2.7, 1.75), ("send", 3, 4.5),
    ("receive", 3, 6.5), ("typing", 3, 6.85, 1.8), ("send", 3, 8.7), ("receive", 3, 10.5),
    ("tick", 4, 1.2), ("tick", 4, 2.5), ("tick", 4, 3.8), ("tick", 4, 5.1),
    ("typing", 5, 0.3, 2.2), ("pop", 5, 5.75),
])
# ---------------------------------------------------------------- END CONFIG


def map_time(t, f):
    """Source VO time in file f -> video time."""
    for ff, st, en, p in VO_SEGMENTS:
        if ff == f and st - 1e-6 <= t < en + 1e-6:
            return p + (t - st)
    return None


def clean(w):
    return re.sub(r"[^\wəğıöşüçİ\-.]", "", w.lower()).rstrip(".")


def main():
    spoken = []
    words = []
    for f, (_, wfile) in VO_FILES.items():
        words += [dict(w, file=f) for w in json.loads((ROOT / wfile).read_text())["words"]]
    for w in words:
        txt = w["text"]
        if txt.startswith("[") or txt.endswith("]") or w["type"] != "word":
            continue
        st, en = map_time(w["start"], w["file"]), map_time(min(w["end"], w["start"] + 1.0), w["file"])
        if st is None or en is None:
            continue
        spoken.append({"text": txt, "start": round(st, 3), "end": round(en, 3),
                       "hl": clean(txt) in HIGHLIGHT})

    cues, cur = [], []
    for i, w in enumerate(spoken):
        cur.append(w)
        nxt = spoken[i + 1] if i + 1 < len(spoken) else None
        gap = (nxt["start"] - w["end"]) if nxt else 99
        end_sentence = re.search(r"[.?!:…]$", w["text"]) or w["text"].endswith("...")
        comma = w["text"].endswith(",") and len(cur) >= 3
        if end_sentence or comma or len(cur) >= MAX_WORDS or gap > 0.45:
            cues.append(cur)
            cur = []
    if cur:
        cues.append(cur)

    subs = []
    for c in cues:
        start = c[0]["start"]
        end = c[-1]["end"] + 0.25
        subs.append({"start": round(start, 3), "end": round(end, 3),
                     "words": [{"t": w["text"], "hl": w["hl"], "s": w["start"]} for w in c]})
    # avoid overlaps
    for a, b in zip(subs, subs[1:]):
        if a["end"] > b["start"] - 0.04:
            a["end"] = round(b["start"] - 0.04, 3)

    timeline = {
        "fps": FPS,
        "totalSeconds": TOTAL,
        "scenes": [{"id": i, "start": s, "end": e} for i, s, e in SCENES],
        "vo": [{"file": VO_FILES[f][0], "srcStart": s, "srcEnd": e, "at": p} for f, s, e, p in VO_SEGMENTS],
        "subtitles": subs,
        "sfx": [dict(name=c[0], at=c[1], dur=(c[2] if len(c) > 2 else None)) for c in SFX],
        "sfxInfo": [dict(name=c[0], at=c[1], dur=(c[2] if len(c) > 2 else None)) for c in SFX_INFO],
    }
    (ROOT / "src/timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=1))

    def ts(t):
        ms = int(round(t * 1000))
        h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
        return f"{h:02}:{m:02}:{s:02},{ms:03}"

    srt = []
    for i, s in enumerate(subs, 1):
        text = " ".join(w["t"] for w in s["words"])
        text = text.replace("...", "…")
        srt.append(f"{i}\n{ts(s['start'])} --> {ts(s['end'])}\n{text}\n")
    (ROOT / "out").mkdir(exist_ok=True)
    (ROOT / "out/AZPOL_Murad_Subtitles.srt").write_text("\n".join(srt), encoding="utf-8")
    print(f"{len(subs)} subtitle cues, {len(spoken)} words")


if __name__ == "__main__":
    main()
