#!/usr/bin/env python3
"""Builds src/timeline.json (scene timing, voice-over placement, subtitles, SFX cues)
and out/AZPOL_Murad_Subtitles.srt from data/vo_words.json.

Edit the CONFIG section to change scene lengths, voice-over placement or subtitle text.
Then run:  python3 scripts/build_timeline.py && python3 scripts/build_audio.py
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30

# ---------------------------------------------------------------- CONFIG
# Voice-over segments: (start, end) in the ORIGINAL ElevenLabs file, and where they
# are placed on the video timeline (seconds).
VO_SEGMENTS = [
    # src_start, src_end, place_at
    (0.00, 13.04, 0.60),    # S1  "Bu, Muraddır ... yaşamaq idi."
    (13.04, 23.60, 14.00),  # S2  "Hər axşam ... gətirə bilərəm?"
    (23.60, 31.31, 24.70),  # S3  "Bir gün Instagram-da ... başladı."
    (31.31, 37.00, 33.30),  # S4a "O, Elxan Niftəliyevin profilinə ..."
    (37.00, 43.25, 39.90),  # S4b "Elxanla əlaqə saxlayaraq ..."
    (43.25, 50.77, 46.60),  # S5  "Murad öz vəziyyətinə ..."
    (50.77, 55.47, 54.60),  # S6a "Bəzən insanın həyatını ..."
    (55.47, 59.70, 59.60),  # S6b "AZPOL.PL — Polşada, öz dilimizdə."
]

SCENES = [  # id, start, end (seconds)
    ("Scene01_Introduction", 0.0, 14.0),
    ("Scene02_Family", 14.0, 24.7),
    ("Scene03_InstagramReel", 24.7, 32.8),
    ("Scene04_InstagramDM", 32.8, 46.6),
    ("Scene05_Documents", 46.6, 54.6),
    ("Scene06_Ending", 54.6, 64.6),
]
TOTAL = 64.6

# Words to highlight in AZPOL red (lower-case, punctuation ignored)
HIGHLIGHT = {"polşaya", "ailəsindən", "ailəmi", "ailə", "birləşməsi", "düzgün",
             "məlumat", "azpol.pl", "sənədləri", "instagram-da"}

# Subtitle cues are cut at sentence punctuation and at most this many words
MAX_WORDS = 5

# SFX cues (seconds on the video timeline) — used by build_audio.py
SFX = [
    ("door", 3.9), ("keys", 6.2), ("jacket", 7.6), ("sofa", 8.9),
    ("call_ring", 17.0), ("call_end", 23.0),
    ("scroll", 25.3), ("scroll", 26.6),
    ("tap", 33.7), ("tap", 34.8),
    ("send", 37.3), ("vibrate", 39.3), ("receive", 39.3),
    ("send", 41.5), ("vibrate", 43.3), ("receive", 43.3),
    ("paper", 47.6), ("paper", 49.2), ("keyboard", 50.3),
    ("phone_down", 57.6),
]
# ---------------------------------------------------------------- END CONFIG


def map_time(t):
    """Original VO time -> video time."""
    for s, e, p in VO_SEGMENTS:
        if s - 1e-6 <= t < e + 1e-6:
            return p + (t - s)
    return None


def clean(w):
    return re.sub(r"[^\wəğıöşüçİ\-.]", "", w.lower()).rstrip(".")


def main():
    words = json.loads((ROOT / "data/vo_words.json").read_text())["words"]
    spoken = []
    for w in words:
        txt = w["text"]
        if txt.startswith("[") or txt.endswith("]") or w["type"] != "word":
            continue
        st, en = map_time(w["start"]), map_time(min(w["end"], w["start"] + 1.0))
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
                     "words": [{"t": w["text"], "hl": w["hl"]} for w in c]})
    # avoid overlaps
    for a, b in zip(subs, subs[1:]):
        if a["end"] > b["start"] - 0.04:
            a["end"] = round(b["start"] - 0.04, 3)

    timeline = {
        "fps": FPS,
        "totalSeconds": TOTAL,
        "scenes": [{"id": i, "start": s, "end": e} for i, s, e in SCENES],
        "vo": [{"srcStart": s, "srcEnd": e, "at": p} for s, e, p in VO_SEGMENTS],
        "subtitles": subs,
        "sfx": [{"name": n, "at": t} for n, t in SFX],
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
