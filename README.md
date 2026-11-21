# My MBBS Guide (MMG) - Web Foundation & Advisory Portal

> **"Understand your MBBS options and decide your next step."**

A calm, expert, trustworthy, and modern digital platform for Indian NEET and MBBS counselling. Built as a high-fidelity client demo and production-grade codebase designed to evolve into a full-scale student portal with logins, payments, admin verification, and AI advisory chat.

---

## 🌟 Architecture & Visual Execution

### 1. Immersive 3D Hero Planetary Experience (Three.js)
The 3D Earth is the commanding centerpiece of the Hero section:
- **Dark Luxury Minimalist Earth**: Rendered with deep midnight obsidian ocean (`#070c18`), precision cartographic coordinate grid lines (`#142442`), sleek dark slate continents (`#121d33`), and luminous coastal outlines (`#2c4778`).
- **Electric Blue Atmospheric Corona**: A custom shader calculates a luminous rim halo (`#38bdf8` / `#2563eb`) outlining the planetary horizon against space.
- **Scroll-Driven Zoom & Tilt Interaction**:
  - **At top of page (`scrollY === 0`)**: The Earth is **zoomed in** (`camera.position.z = 13.5`), tilted so its majestic curvature spans horizontally across the lower screen under the promise headline.
  - **As user scrolls down**: The camera smoothly glides backward (`camera.position.z -> 22.0`), smoothly revealing the entire planetary sphere floating in space, and aligning the interactive Destination Focus HUD.
- **Dynamic Country Boundary Illumination**:
  - When a country is in focus (e.g., **India**), its actual geographic borders light up in glowing neon vector lines (`#ff5b14` / `#ffb703`) hovering directly over the surface.
  - A **3D volumetric light pillar** rises from the coordinates into space, accompanied by expanding **animated radar shockwaves**.
  - Smooth **Quaternion Spherical Linear Interpolation (Slerp)** rotates the Earth directly toward the selected nation when switching between India and foreign destinations (Kazakhstan, Georgia, Russia, Uzbekistan, Philippines).

### 2. Design System & 5% Signal Discipline
- **Primary Palette**: Crisp white ground (`#FFFFFF`), soft ice-blue tint (`#F4F7FD`), clinical blue (`#0242BA`), and deep Oxford navy (`#0B1F4D`).
- **Signal Accent (`--signal: #FF5B14`)**: Used strictly for < 5% of screen area (conversion buttons, live alert ribbon, "Talk to MMG" launcher, hand-drawn headline underline). Text on orange is `#0B1F4D` for contrast (>4.9:1).
- **Typography**: Classic editorial serif (*Instrument Serif*) with one italic emphasized word per heading, paired with clean geometric sans (*Inter / Manrope*).

---

## 🛠️ Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 18, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with semantic CSS variables
- **3D Graphics**: [Three.js](https://threejs.org/) interactive WebGL canvas with scroll-driven camera zoom, boundary vector lines, and volumetric light pillars
- **Icons**: [lucide-react](https://lucide.dev/)
- **Micro-Interactions**: [canvas-confetti](https://www.npmjs.com/package/canvas-confetti), CSS keyframes, accessible focus rings

---

## 🚀 Getting Started

To install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To verify the production build:

```bash
npm run build
npm run start
```

---

## 📂 Project Architecture

```
phish/
├── public/
│   ├── textures/
│   │   ├── dark-earth.png              # 4K dark luxury equirectangular world map
│   │   └── destinations-geojson.json   # Real boundary polygons for target countries
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Root layout with SEO metadata & JSON-LD
│   │   ├── page.tsx                    # Home page (3D Hero, Stats, Journeys, Trust)
│   │   ├── mbbs-in-india/
│   │   │   └── page.tsx                # India Explorer (State Quota, AIQ, Bonds, Bed count)
│   │   ├── mbbs-abroad/
│   │   │   └── page.tsx                # Abroad Explorer (NMC Gazette, English medium, Mess)
│   │   ├── compare/
│   │   │   └── page.tsx                # Side-by-side comparison matrix (up to 4 colleges)
│   │   ├── globals.css                 # Design tokens, CSS variables, typography
│   │   ├── robots.ts                   # Search engine robots.txt
│   │   └── sitemap.ts                  # Dynamic sitemap.xml
│   ├── components/
│   │   ├── compare/
│   │   │   └── CompareView.tsx         # Side-by-side audit table, meters, warnings, PDF export
│   │   ├── explorer/
│   │   │   ├── ExplorerView.tsx        # Unified filterable college directory with search
│   │   │   └── ShortlistContext.tsx    # Persistent shortlist state store (max 4 colleges)
│   │   ├── home/
│   │   │   ├── FourStepJourney.tsx     # 4-Step advisory framework (Assessment to Beyond)
│   │   │   ├── Hero.tsx                # Immersive 3D Hero with scroll zoom & journey controllers
│   │   │   ├── PreNeetSignup.tsx       # Early guidance form (no score or rank needed)
│   │   │   ├── StatsStrip.tsx          # Client's real numbers (5+, 300+, 100+, 1:1)
│   │   │   ├── TrustSection.tsx        # "Every figure has a source and a date"
│   │   │   └── TwoJourneys.tsx         # Balanced India vs Abroad comparison cards
│   │   ├── layout/
│   │   │   ├── ExamAlertRibbon.tsx     # Live NTA/NMC/MCC regulatory notice carousel
│   │   │   ├── Footer.tsx              # Directory with statutory legal disclaimer
│   │   │   ├── Header.tsx              # Sticky navigation, Free Consultation button
│   │   │   ├── ShortlistTray.tsx       # Docked bottom tray with quick compare launcher
│   │   │   └── TalkToMMGModal.tsx      # Signal launcher with AI chat & callback scheduler
│   │   └── three/
│   │       └── MedicalGlobe3D.tsx      # Dark-themed 3D Earth with boundary illumination & scroll zoom
│   ├── data/
│   │   ├── colleges-abroad.json        # Typed overseas universities (Sample data)
│   │   ├── colleges-india.json         # Typed Indian medical institutions (Sample data)
│   │   ├── exam-alerts.json            # Live regulatory updates (NTA, NMC, MCC)
│   │   └── stats.json                  # Client's real verified metrics
│   ├── lib/
│   │   ├── currency.ts                 # Dated exchange benchmarks & conversion helper
│   │   ├── formatters.ts               # Indian Lakhs/Crores INR currency & date formatters
│   │   ├── types.ts                    # TypeScript domain models (College, Fees, Source)
│   │   └── utils.ts                    # Tailwind clsx/twMerge utility
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── package.json
```

---

## ⚖️ Real vs. Mocked Inventory

| Domain | Status | Explanation |
| :--- | :--- | :--- |
| **Client Stats** | **REAL** | Only the client's verified numbers are used: *5+ destinations, 300+ families guided, 100+ admissions processed, 1:1 guidance ratio*. |
| **Statutory Disclaimer** | **REAL** | Required legal notice displayed across all footers: *"Guidance only: portal activity is never an official counselling submission or guaranteed allotment."* |
| **Regulatory Gazette Rules** | **REAL** | NMC FMGL 2021 Gazette parameters (54 months English syllabus + 12 months internship in granting institution), KEA fee orders, and MCC security deposit schedules. |
| **Colleges & Fees** | **MOCKED / SAMPLE** | Strictly adheres to the honesty rule: labeled with `sample: true` and marked as *Illustrative sample*. Placeholder names prevent false claims regarding specific private colleges. |
| **Exchange Benchmarks** | **REAL BENCHMARK** | Currency benchmarks (USD ₹85.20, EUR ₹91.80, etc.) carry exact dates of record (`2026-02-15`). |
| **Advisory Chat & Callback** | **MOCKED (UI ONLY)** | Interactive client-side advisory desk simulator demonstrating responsive FAQ routing and appointment scheduling; ready to bind to an LLM or CRM API backend. |
| **PDF Export** | **CLIENT-SIDE UI** | Formatted print-optimized layout ready to trigger native document preview or download. |
