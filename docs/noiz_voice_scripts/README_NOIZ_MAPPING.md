# Noiz.ai Voice Clone — Quick Setup Guide

1. Open `https://noiz.ai/voice/clone` and upload a clean 10–30 second sample of your voice (recorded in a quiet room).
2. Paste any `.txt` file from this folder (they contain **zero markdown/headers/timestamps**, only clean spoken text using **Khuda** instead of Allah):
   - `01_ACT1_GOLDEN_GATES.txt`
   - `02_ACT2_BEGINNING.txt`
   - `03_ACT3_CONVERSATIONS.txt`
   - `04_ACT4_2025_2026.txt`
   - `05_ACT5_CINEMA_AND_CAKE.txt`
   - `06_ACT6_LETTER_AND_FINALE.txt`
   - `FULL_NARRATION_NOIZ.txt` *(all lines combined)*
3. When saving individual line MP3s into `assets/voice/`, use the exact filenames listed in `docs/VOICE_NARRATION_SCRIPT.md` (e.g. `cd-gate-0.mp3`, `p-hello-0.mp3`, `blown-0.mp3`, `p-end-0.mp3`).
4. Set `recordedVoice: true` in `js/content.js` line 20 so the website plays your cloned voice and automatically ducks the background music.
