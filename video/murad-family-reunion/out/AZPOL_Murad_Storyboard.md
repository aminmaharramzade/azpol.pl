# AZPOL.PL — Muradın ailəsinə qovuşmaq hekayəsi · Storyboard

**Format:** 1080×1920 (9:16) · 30 fps · 65 s · two versions (with character / character-free) · H.264 + AAC · Azerbaijani voice-over + burned-in subtitles
**Style:** Murad's world is a stylized character animation in a soft, 3D-shaded look: one original character rig used in every shot. Elxan's Reel is his real, user-supplied video. Instagram screens are realistic dark-mode UI, laid out from the user's screenshots. The ending uses the AZPOL.PL brand colors.

| # | Time | Scene | Visual | Camera | Sound |
|---|------|-------|--------|--------|-------|
| 1 | 0,0–14,0 | **Scene01_Introduction** | Polish apartment block at dusk, Murad (jacket on) walks to the entrance. Living room: he puts his keys on the console table, hangs his jacket on the hook, sits on the sofa and looks at his phone. | Wide establishing → slow push-in to a lit window → room wide → pan to sofa → close-up on tired face | Door, keys, jacket rustle, sofa, room tone, soft piano |
| 2 | 14,0–24,7 | **Scene02_Family** | Family photo on his phone → video call with wife and child (child waves) → close-up: smiling, but missing them → call ends, family photo on the lock screen. | Over-the-shoulder → phone close-up → face close-up → phone push-in | Call tone, call end |
| 3 | 24,7–32,8 | **Scene03_InstagramReel** | Reels feed (two demo reels) → stops on **Elxan's real Reel** (@elxanniftaliyev). Murad's face shows interest and hope. On-screen text: *"Ailə birləşməsi — Polşada ailənlə birlikdə yaşamaq üçün məlumat"*. | Phone in hand, slow zoom → reaction close-up → back to the phone | Scroll swipes |
| 4 | 32,8–46,6 | **Scene04_InstagramDM** | Tap on the username → Elxan's profile (data from the screenshot) → tap "Message" → Direct thread (intro card as in the screenshot) → 4 messages, one at a time with typing. Ends on a hopeful close-up. | Phone, slow zoom on the thread | Taps, send, vibrate + receive |
| 5 | 46,6–54,6 | **Scene05_Documents** | Top-down desk: generic papers (no stamps or official marks) organized into a "Sənədlər" folder. Laptop: generic "Mənim qeydlərim" checklist. Phone on the desk shows the conversation. | Top-down push → over-the-shoulder laptop → phone close-up | Paper, keyboard |
| 6 | 54,6–64,6 | **Scene06_Ending** | Family photo on the phone; Murad smiles and puts the phone on the side table; camera pulls back. Text: *"Bəzən insanın həyatını dəyişən şey, qarşısına çıxan düzgün məlumat olur."* → navy brand card, **AZPOL.PL** + *"Polşada, öz dilimizdə."*. **No visa approval is shown.** | Phone insert → medium → pull-back → brand card | Phone down, music lifts and resolves |

## Voice-over placement

The ElevenLabs take is cut at sentence boundaries and each part is placed at the start of its scene (`scripts/build_timeline.py` → `VO_SEGMENTS`). This gives the Direct scene time to breathe without changing the narration.

## Character-free version (InfoFinal)

Same voice-over and timing. On top: Azerbaijani captions appearing word by word with key words in red chips. Below: animated UI cards:
1. Route Azərbaycan → Polşa, work-day clock, family far away
2. Video call, then the question typed into a search bar
3. Elxan's real Reel on a phone
4. Profile → Direct, with typing zoom
5. Checklist ticking
6. Typed quote → AZPOL.PL end card

Includes a step indicator (Sual · Məlumat · Addım) and glitch transitions.

## Notes

- Murad and his family are fictional. Only real profile data supplied by the user is shown for Elxan.
- No official documents, stamps or visa approvals are shown.
