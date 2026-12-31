# Beats Of Souls

A zero-dependency static web platform for learning Bangla music — spanning **Rabindra Sangeet**, **Nazrul Geeti**, **Classical & Tabla**, and **Bangla Rock & Band** music.

## Features
- **Dynamic Course Catalog & Filtering** — 6 courses powered by `js/data.js` with category filters (`All`, `Vocals`, `Classical`, `Instruments`, `Rock & Band`) and dynamic `course-details.html?course=<id>` pages.
- **Legends of Bangla Rock** — Redesigned tribute showcase with era badges, band tags, scoped muted YouTube hover previews, and an accessible video modal with direct YouTube fallback links.
- **Faculty Directory (`maestros.html`)** — Genre-filterable maestros linked straight to their matching courses.
- **Student Dashboard (`dashboard.html`)** — Multi-course enrollment (`localStorage.enrolled_courses`) with interactive module checklists and live progress bars.
- **Riyaz Studio (`dashboard.html#riyaz`)**
  - **Virtual Tanpura** — 12-semitone chromatic scale (`G`–`F#`), `Pa` / `Ma` / `Ni` first-string tuning, cyclic plucked 4-string Web Audio synthesis, adjustable tempo & volume.
  - **Tabla / Taal Metronome** — 5 classic taals (`Teental`, `Kaharwa`, `Dadra`, `Jhaptal`, `Ektaal`) with BPM control and live Sam/Tali/Khali beat strip.
  - **Practice Timer & Streak Tracker** — Real session timer and daily streak persisted in `localStorage`.
- **Optimized Media** — All raster images converted to WebP with responsive dimensions and SVG favicon.

## Project Structure
```text
Beats-Of-Souls/
├── index.html
├── course-details.html
├── maestros.html
├── dashboard.html
├── css/style.css
├── js/
│   ├── data.js
│   └── script.js
└── images/ (*.webp, favicon.svg)
```

## Running Locally
For the best experience (including reliable YouTube embeds), serve over HTTP instead of opening via `file://`:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
