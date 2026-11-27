#!/usr/bin/env python3
"""Builds the audio for the video from src/timeline.json:

  public/assets/audio/vo_placed.wav   – ElevenLabs voice-over cut into segments and placed on the timeline
  public/assets/audio/bed.wav         – original synthesized music + sound effects + room tone,
                                        ducked under the voice-over

All music and SFX are generated procedurally here (no third-party samples), so there are
no licensing issues. Requires: numpy, ffmpeg.
"""
import json, pathlib, subprocess, wave
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 48000
rng = np.random.default_rng(7)
TL = json.loads((ROOT / "src/timeline.json").read_text())
N = int(TL["totalSeconds"] * SR)
AUDIO = ROOT / "public/assets/audio"


def load_mono(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR),
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def write_wav(path, stereo):
    stereo = np.clip(stereo, -1, 1)
    pcm = (stereo * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def env(n, a=0.005, r=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(r, 1e-4))
    return e


def lowpass(x, cutoff):
    # one-pole low-pass
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def lp_fast(x, cutoff):
    # FFT brick-ish low-pass with soft knee (fast for long signals)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / cutoff) ** 4)
    return np.fft.irfft(X, len(x))


def hp_fast(x, cutoff):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= (f / cutoff) ** 4 / (1 + (f / cutoff) ** 4)
    return np.fft.irfft(X, len(x))


def tone(freq, dur, a=0.005, r=0.3, harm=(1,), shape=None):
    n = int(dur * SR); t = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * freq * k * t) / (i + 1) for i, k in enumerate(harm))
    return y * env(n, a, r)


# ------------------------------------------------------------------ SFX
def sfx(name, dur=None):
    if name == "whoosh":  # transition whoosh (filtered noise sweep)
        n = int(0.55 * SR); t = np.arange(n) / SR
        y = rng.standard_normal(n)
        y = lp_fast(hp_fast(y, 300), 5000)
        e = np.sin(np.linspace(0, np.pi, n)) ** 2 * np.linspace(0.4, 1, n)
        return y * e * 0.11
    if name == "typing":  # keyboard bursts with natural rhythm for `dur` seconds
        d = dur or 1.5
        out = np.zeros(int((d + 0.1) * SR)); t0 = 0.0
        while t0 < d:
            n = int(0.025 * SR)
            click = hp_fast(rng.standard_normal(n), 1800) * env(n, 0.0003, 0.005)
            body = np.sin(2 * np.pi * rng.uniform(170, 260) * np.arange(n) / SR) * env(n, 0.0005, 0.01) * 0.4
            i = int(t0 * SR); out[i:i + n] += (click + body)[: len(out) - i] * rng.uniform(0.06, 0.1)
            t0 += rng.uniform(0.055, 0.12) + (0.18 if rng.random() < 0.08 else 0)
        return out
    if name == "pop":  # soft UI pop for text appearing
        n = int(0.18 * SR); t = np.arange(n) / SR
        f = 900 - 500 * (t / t[-1])
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.05)
        return y * 0.18
    if name == "tick":  # checkbox tick
        return tone(1567.98, 0.25, 0.001, 0.06, harm=(1, 2)) * 0.18 + tone(2093, 0.25, 0.001, 0.04) * 0.08
    if name == "keys":  # metallic clinks
        out = np.zeros(int(0.6 * SR))
        for off, f in [(0, 3150), (0.07, 4230), (0.13, 3720), (0.21, 5100)]:
            s = tone(f, 0.35, 0.001, 0.06, harm=(1, 2.76, 5.4)) * 0.35
            i = int(off * SR); out[i:i + len(s)] += s[: len(out) - i]
        return out * 0.5
    if name == "door":  # soft door close: low thud + latch
        n = int(0.5 * SR); t = np.arange(n) / SR
        thud = np.sin(2 * np.pi * (70 + 40 * np.exp(-t * 30)) * t) * env(n, 0.002, 0.09)
        latch = tone(1800, 0.08, 0.0005, 0.015, harm=(1, 3)) * 0.3
        thud[int(0.05 * SR):int(0.05 * SR) + len(latch)] += latch
        return thud * 0.55
    if name in ("jacket", "paper"):  # cloth / paper rustle
        n = int((0.7 if name == "jacket" else 0.45) * SR)
        noise = rng.standard_normal(n)
        noise = hp_fast(noise, 900 if name == "paper" else 400)
        noise = lp_fast(noise, 6000 if name == "paper" else 2500)
        e = np.sin(np.linspace(0, np.pi, n)) ** 2 * (1 + 0.6 * np.sin(np.linspace(0, 18, n)))
        return noise * e * (0.10 if name == "jacket" else 0.09)
    if name == "sofa":
        n = int(0.6 * SR); t = np.arange(n) / SR
        y = np.sin(2 * np.pi * 55 * t) * env(n, 0.01, 0.12) * 0.4
        y += lp_fast(rng.standard_normal(n), 600) * env(n, 0.01, 0.2) * 0.15
        return y
    if name == "notify":  # two-tone soft chime
        a = tone(1318.5, 0.5, 0.002, 0.18, harm=(1, 2, 3)) * 0.22
        b = tone(1760, 0.6, 0.002, 0.22, harm=(1, 2, 3)) * 0.22
        out = np.zeros(int(0.9 * SR)); out[:len(a)] += a; i = int(0.12 * SR); out[i:i + len(b)] += b
        return out
    if name == "call_ring":  # gentle outgoing call tone (two pulses)
        out = np.zeros(int(2.2 * SR))
        for off in (0, 1.1):
            s = (tone(440, 0.45, 0.02, 1.0) + tone(480, 0.45, 0.02, 1.0)) * 0.08
            s *= np.minimum(1, (len(s) - np.arange(len(s))) / (0.03 * SR))
            i = int(off * SR); out[i:i + len(s)] += s
        return out
    if name == "call_end":
        out = np.zeros(int(0.5 * SR))
        for off, f in ((0, 660), (0.15, 520)):
            s = tone(f, 0.15, 0.003, 0.08, harm=(1, 2)) * 0.18
            i = int(off * SR); out[i:i + len(s)] += s
        return out
    if name == "scroll":  # soft swipe whoosh
        n = int(0.35 * SR)
        y = lp_fast(hp_fast(rng.standard_normal(n), 1500), 7000)
        e = np.sin(np.linspace(0, np.pi, n)) ** 3
        return y * e * 0.06
    if name == "tap":
        n = int(0.06 * SR)
        return lp_fast(rng.standard_normal(n), 3000) * env(n, 0.0005, 0.008) * 0.35
    if name == "send":  # upward "whoop"
        n = int(0.22 * SR); t = np.arange(n) / SR
        f = 500 + 900 * (t / t[-1]) ** 1.5
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.linspace(0, np.pi, n)) ** 1.5
        return y * 0.16
    if name == "receive":  # soft pop/ding
        return tone(1046.5, 0.4, 0.001, 0.1, harm=(1, 2.01)) * 0.2
    if name == "vibrate":
        n = int(0.35 * SR); t = np.arange(n) / SR
        y = np.sign(np.sin(2 * np.pi * 150 * t)) * 0.5 + np.sin(2 * np.pi * 300 * t) * 0.3
        y = lp_fast(y, 900)
        gate = ((t % 0.18) < 0.13).astype(float)
        return y * gate * 0.06
    if name == "keyboard":
        out = np.zeros(int(1.6 * SR))
        for k in range(11):
            off = 0.12 * k + rng.uniform(-0.03, 0.03)
            n = int(0.03 * SR)
            s = hp_fast(rng.standard_normal(n), 1200) * env(n, 0.0005, 0.006) * 0.12
            i = max(0, int(off * SR)); out[i:i + n] += s[: len(out) - i]
        return out
    if name == "phone_down":
        n = int(0.3 * SR); t = np.arange(n) / SR
        y = np.sin(2 * np.pi * 120 * t) * env(n, 0.001, 0.03) * 0.35
        y += hp_fast(rng.standard_normal(n), 2000) * env(n, 0.0005, 0.01) * 0.12
        return y
    raise ValueError(name)


# ------------------------------------------------------------------ MUSIC
def piano(freq, dur, vel=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    y = np.zeros(n)
    for k, amp in [(1, 1), (2, 0.45), (3, 0.18), (4, 0.08), (5, 0.04)]:
        y += amp * np.sin(2 * np.pi * freq * k * t * (1 + 0.0004 * k)) * np.exp(-t * (1.2 + 0.9 * k))
    y *= np.minimum(1, t / 0.004)
    return y * vel * 0.12


def pad(freqs, dur, vol=0.05):
    n = int(dur * SR); t = np.arange(n) / SR
    y = np.zeros(n)
    for f in freqs:
        for det in (-0.6, 0, 0.6):
            y += np.sin(2 * np.pi * (f + det) * t + rng.uniform(0, 6))
    y /= (len(freqs) * 3)
    att = min(1.2, dur / 3)
    e = np.minimum(1, t / att) * np.minimum(1, (dur - t) / att)
    return y * e * vol


def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


def build_music():
    L = np.zeros(N); R = np.zeros(N)
    bpm = 68; beat = 60 / bpm; bar = beat * 4
    # Am – F – C – G (warm, hopeful); final section lifts to F – G – C
    prog = [("Am", [57, 60, 64]), ("F", [53, 57, 60]), ("C", [48, 55, 60, 64]), ("G", [55, 59, 62])]
    bass = {"Am": 45, "F": 41, "C": 48, "G": 43}
    t = 1.0
    i = 0
    ending_start = TL["scenes"][-1]["start"]
    while t < TL["totalSeconds"] - 0.5:
        name, notes = prog[i % 4]
        lift = t >= ending_start - 0.5
        vol = 0.05 if not lift else 0.075
        p = pad([midi(n) for n in notes] + [midi(bass[name])], bar + 1.2, vol)
        s = int(t * SR); e = min(N, s + len(p))
        L[s:e] += p[:e - s] * 0.9; R[s:e] += p[:e - s] * 1.1
        # arpeggio: 8th notes, sparse at start, fuller later
        density = 4 if t < 24 else 8
        arp = notes + [notes[0] + 12, notes[1] + 12] if lift else notes + [notes[0] + 12]
        for k in range(density):
            nt = arp[k % len(arp)] + 12
            at = t + k * (bar / density)
            if at >= TL["totalSeconds"] - 0.3:
                break
            v = 0.6 + 0.4 * ((k % 4) == 0)
            pn = piano(midi(nt), 2.2, v * (1.25 if lift else 1.0))
            s = int(at * SR); e = min(N, s + len(pn)); pan = 0.35 + 0.3 * ((k % 3) / 2)
            L[s:e] += pn[:e - s] * (1 - pan); R[s:e] += pn[:e - s] * pan
        # low piano bass on bar start
        bn = piano(midi(bass[name]), 3.0, 0.8)
        s = int(t * SR); e = min(N, s + len(bn)); L[s:e] += bn[:e - s]; R[s:e] += bn[:e - s]
        t += bar; i += 1
    # final resolving chord on C
    s = int((TL["totalSeconds"] - 4.0) * SR)
    fin = pad([midi(n) for n in (48, 55, 60, 64, 67)], 4.0, 0.06)
    e = min(N, s + len(fin)); L[s:e] += fin[:e - s]; R[s:e] += fin[:e - s]
    # simple reverb: a few feedback delays
    for d, g in [(0.083, 0.3), (0.127, 0.25), (0.191, 0.2), (0.277, 0.15)]:
        k = int(d * SR)
        L[k:] += R[:-k] * g; R[k:] += L[:-k] * g
    # fade in/out
    tt = np.arange(N) / SR
    fade = np.minimum(1, tt / 2.0) * np.minimum(1, (TL["totalSeconds"] - tt) / 1.5)
    return L * fade, R * fade


def main():
    vo = np.zeros(N)
    cache = {}
    for seg in TL["vo"]:
        if seg["file"] not in cache:
            cache[seg["file"]] = load_mono(ROOT / seg["file"])
        vo_src = cache[seg["file"]]
        a, b = int(seg["srcStart"] * SR), min(len(vo_src), int(seg["srcEnd"] * SR))
        piece = vo_src[a:b].copy()
        f = int(0.015 * SR)  # tiny fades to avoid clicks at cut points
        piece[:f] *= np.linspace(0, 1, f); piece[-f:] *= np.linspace(1, 0, f)
        s = int(seg["at"] * SR); e = min(N, s + len(piece))
        vo[s:e] += piece[:e - s]
    vo *= 0.89 / (np.max(np.abs(vo)) + 1e-9)

    L, R = build_music()

    # duck music under voice: smooth envelope of VO
    hop = 480
    rms = np.sqrt(np.convolve(vo ** 2, np.ones(hop) / hop, mode="same"))
    active = (rms > 0.02).astype(float)
    k = int(0.35 * SR)
    smooth = np.convolve(active, np.ones(k) / k, mode="same")
    duck = 1 - 0.55 * np.clip(smooth * 1.5, 0, 1)
    L *= duck; R *= duck

    # room tone (soft brown-ish noise) in interior scenes
    room = lp_fast(rng.standard_normal(N), 350) * 0.012
    tt = np.arange(N) / SR
    room *= np.clip(np.minimum(tt / 1.5, (TL["scenes"][-1]["end"] - tt) / 2), 0, 1)

    def bed_with(cues, music_gain=1.0):
        Lb = L * music_gain + room; Rb = R * music_gain + room
        for cue in cues:
            sx = sfx(cue["name"], cue.get("dur")); i = int(cue["at"] * SR); e = min(N, i + len(sx))
            Lb[i:e] += sx[:e - i]; Rb[i:e] += sx[:e - i]
        bed = np.stack([Lb, Rb], 1)
        return bed * (0.5 / (np.max(np.abs(bed)) + 1e-9))

    write_wav(AUDIO / "bed.wav", bed_with(TL["sfx"]))
    write_wav(AUDIO / "bed_info.wav", bed_with(TL["sfxInfo"]))
    write_wav(AUDIO / "vo_placed.wav", np.stack([vo, vo], 1))
    print("wrote bed.wav, bed_info.wav and vo_placed.wav", TL["totalSeconds"], "s")


if __name__ == "__main__":
    main()
