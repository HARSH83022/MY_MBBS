---
name: ui-ux-pro-max
description: Advanced UI/UX intelligence system for creating high-craft, production-grade interfaces. Enforces design system tokens, 60-30-10 color psychology, typography pairing formulas, telemetry bento architectures, and responsive zoom stability while eliminating generic AI aesthetics.
metadata:
  author: nextlevelbuilder
  version: "2.0.0"
---

# UI/UX Pro Max: Design Intelligence & High-Craft Systems

This skill turns the agent into an elite Design Director and Senior Frontend Architect, enforcing intentional design systems, high-craft aesthetics, and robust responsiveness.

---

## 1. Aesthetic Archetypes (Pick ONE Intentional Direction)

Never build generic, unopinionated interfaces. Choose a distinct design archetype:

1. **High-Craft Bento / Institutional Telemetry (e.g., Linear, Apple Pro, My MBBS Guide)**
   - Asymmetric multi-card grids with subtle borders (`border-white/10` or `border-slate-200/80`).
   - Real data telemetry: pill badges, state indicators, interactive corridor switchers, audited compliance seals.
   - Deep rich navy/slate backgrounds (`#050814`, `#0a0f1d`) with subtle ambient radial specular highlights.

2. **Refined Editorial / Typography First (e.g., The Atlantic, Stripe Press, Readwise)**
   - Characterful serif or display sans titles paired with high-legibility geometric body text.
   - Generous margins, prominent pull quotes, metadata stamps, hairline dividers.

3. **Technical Utilitarian / Raw Infrastructure (e.g., Vercel, Supabase, Cloudflare)**
   - Dark mono-accented interfaces with sub-pixel borders, terminal-style dossiers, and monospace micro-labels (`text-[10px] uppercase tracking-widest font-mono`).

4. **Warm Organic / Human Care (e.g., Modern Medical, Alto Pharmacy)**
   - Warm slate/emerald tones, soft rounded pill elements (`rounded-2xl`, `rounded-full`), reassuring micro-copy, verified credentials.

---

## 2. The 60-30-10 Color Architecture

- **60% Dominant Base**:
  - Light mode: Clean soft white / slate tint (`#f8fafc`, `#f1f5f9`).
  - Dark mode: Deep abyssal blue or slate (`#070b15`, `#0f172a`). Never use pure muddy `#222222` or harsh `#000000`.
- **30% Structural Secondary**:
  - Cards, sidebars, borders, muted text, telemetry backdrops (`bg-white/80` or `bg-slate-900/60`, `border-border/60`).
- **10% High-Intent Accent Pop**:
  - Used strictly for high-conversion actions and key telemetry indicators (e.g. electric cyan `#00d2ff`, royal indigo `#2563eb`, emerald `#10b981`).

---

## 3. Typography Pairing Formulas

- **Display Title**: Distinctive, confident display sans or modern serif with tight tracking (`tracking-tight` or `-0.025em`).
- **Body & Controls**: Clean, neutral, high-legibility sans-serif with comfortable line height (`leading-relaxed`).
- **Metadata & Telemetry**: Clean monospace or small tracked caps (`font-mono text-xs tracking-wider uppercase`).
- **Forbidden**: Never use default unstyled Arial, generic Inter everywhere without weight contrast, or Comic Sans.

---

## 4. Viewport Scaling & Browser Zoom Stability (80% - 120%)

Interfaces must look harmonious whether the user's browser is at 100%, 80%, or 125% zoom:

- **Clamped Typography**:
  - Use `clamp()` formulas for hero and display headings: `clamp(2rem, 4vw, 3.5rem)` instead of rigid `text-6xl`.
- **Clamped Spacing & Padding**:
  - Vertical section padding: `py-[clamp(2.5rem,5vw,5rem)]`.
  - Max container width: `max-w-6xl` or `max-w-7xl` with responsive side padding `px-4 sm:px-6 lg:px-8`.
- **No Inadvertent Cutoffs**:
  - Hero sections and critical callouts must fit naturally within the viewport fold on standard 1080p and laptop screens.

---

## 5. Anti-AI Slop Manifesto

AI-generated interfaces often look cheap and uninspired due to predictable patterns. To avoid this:

- **BANNED**:
  - Equal-sized 3-box or 4-box card grids with identical icon, title, and 2-line placeholder.
  - Purple-to-pink gradients on plain white backgrounds.
  - Vague, hollow marketing copy ("Revolutionizing your journey with best-in-class solutions").
  - Fake generic stock vectors or 3D pastel clay blobs.
- **MANDATED**:
  - Asymmetric bento layouts where the most important capability takes 2/3 width or multi-tier height.
  - Real domain data (e.g., NMC FMGL 2021 criteria, tuition fees in Lakhs/USD, verified clinical beds).
  - Tactile micro-interactions (smooth hover elevation, active tab indicator pill sliding, glowing border highlights).
  - Explicit trust and regulatory transparency signals.
