# MAHRUKH — Website Consolidation Audit & Unified Architecture Plan

## Phase A: Feature & Content Comparison

| Area | Website 1 (`index.html` + `site.js` + `diary.js` + `site.css`) | Website 2 (`kingdom.html` + `story.js` + `world.js` + `chars.js` + `app.css`) | Consolidation Decision |
|---|---|---|---|
| **Entry & Opening** | 2D Canvas Castle + Envelope (`#openBtn`) + Privacy Lock (`#lockGate`) | Documentary Premiere (`#premiere`, `#premiereVideo`) + Title (`#title`) | **Unified:** `#premiere` documentary opening at `/` (`index.html`) with optional `#lockGate` support, transitioning directly into the 3D Kingdom. |
| **3D World & Avatars** | None (2D scroll story) | Custom WebGL Kingdom (`#gl`) with Nadab & Mahrukh 3D avatars, 12 scenes, Golden Gates, Garden, Cinema, Gift Box, Castle | **Preserved as Core World** (`#kingdom-stage`). |
| **Greeting & Beginning** | `#greeting` (Mahrukh portrait + dedication) & `#beginning` (2022 UMT + first message `"hello, this is Nadab here"`) | Covered in 3D chapters `cd-gate`, `cd-reveal`, `cd-queen` | **Preserved & Merged:** Accessible inside the unified world's **Story & Memories** drawer/view. |
| **Interactive WhatsApp Diary** | `Diary` (`js/diary.js`): 7 real WhatsApp spreads with 3D page-turn + original screenshot lightbox | 3D Garden displays chat images, but lacks the full typed-text spread & flipbook | **Preserved from Website 1:** Integrated into **Our Journey / Diary** tab inside the unified app. |
| **Years (2023–2026)** | `#y2023`–`#y2026` with Memory Jar (`8 May 2025`), Model Town Park list, Outing (`6 May 2026`) | 3D Garden monuments + museum photos | **Preserved from Website 1** in **Her Universe / Journey**. |
| **Photo Gallery & Lightbox** | `#gallery`: 20 uncropped photos (`PHOTOS` + `FUNLAND` + `MORE`) with keyboard/touch `#lb` lightbox | `#lightbox` for single memory click | **Preserved from Website 1:** Full 20-photo masonry gallery + lightbox unified. |
| **Screening Room (Films)** | `#films`: 4 original reels (`memory-film.mp4`, `royal-birthday-montage.mp4`, `funland-highlights.mp4`, `outing-6-may-2026.mp4`) | `#film` (`mahrukh-documentary-rough-cut.mp4`) + `#premiereVideo` (`documentary-premiere.mp4`) | **Unified:** Documentary Premiere opens the experience; all 4 reels + rough cut live in **Screening Room** with single-audio-lock. |
| **Surprise Room** | `#surprises`: Cake egg, New Year 2026 envelope, Developing photo, 5-question Memory Quiz, Seven Little Things accordion | 3D Gift Box + 7 Gems | **Preserved from Website 1:** Integrated into **Surprise Room** inside the unified app. |
| **Moonshine Finale** | `#letter` (animated letter) + `#end` (candle blow-out + photo strip) | 3D Cake candle wish (`#wish`) + Castle celebration | **Unified:** Both 3D celebration and Letter + Candle finale accessible seamlessly. |
| **Shared Data Source** | `js/content.js` | `js/content.js` | **Already shared** — single source of truth maintained. |
| **Duplicate / Broken Items** | Link to `kingdom.html` at bottom (`Walk through the 3D kingdom`); `preview-server.js` printed `kingdom.html` | Duplicate `#music` audio instance vs `site.js` audio; separate HTML entry | **Fixed:** One URL (`index.html`), one shared audio controller, `kingdom.html` redirects to `index.html`. |

---

## Phase B: Final Unified Application Architecture (`index.html`)

- **One URL (`/` / `index.html`):** Single HTML shell loading `css/fonts.css`, `css/app.css`, `css/unified.css`, `vendor/gsap.min.js`, `js/content.js`, `js/diary.js`, `js/gl.js`, `js/chars.js`, `js/world.js`, `js/story.js`, and `js/unified.js`.
- **Flow:**
  1. **01 — Cinematic Opening (`#premiere`):** Birthday Queen title, documentary premiere (`documentary-premiere.mp4`), sound/timeline controls, and optional privacy lock.
  2. **Seamless Transition:** Ending or entering expands `#premiere` into `#gl` (the 3D Celestial Kingdom) with a golden-light dissolve (`GSAP`) and zero page reload.
  3. **02 — The 3D Kingdom (`#gl` + `#dock`):** Nadab & Mahrukh appear, guided chapters play, and a unified **Explore Chapters** bar (`Kingdom 3D`, `Her Universe`, `Our Journey`, `Gallery`, `Screening Room`, `Surprise Room`, `Moonshine`) lets Mahrukh open any rich memory chapter in-place over the paused 3D world without leaving the site or duplicating audio.
