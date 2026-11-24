---
name: frontend-engineering
description: Master frontend engineering standards for production Next.js and React codebases. Enforces clean component decomposition, TypeScript contracts, zero-layout shift, and maintainable Tailwind architecture.
---

# Master Frontend Engineering Standards (20+ Years Expertise)

This skill encapsulates staff-level frontend engineering practices for modern TypeScript, React, and Next.js applications.

---

## 1. Clean Component Architecture

- **Single Responsibility Component Design**:
  - Break monolithic 500-line components into focused sub-components (Header, Controller, Card, Item, EmptyState).
- **Colocated Types & Hooks**:
  - Keep types and component-specific helper hooks in the same directory or alongside the component file.
- **Explicit Component Contracts**:
  - Every component should define a clear TypeScript interface for its props.
  - Optional props must have sensible defaults.
  - Never use `any`.

---

## 2. Zero Cumulative Layout Shift (CLS) Engineering

- **Predictable Containers**:
  - Ensure containers have reserved height or minimum height (`min-h-[...]`) when loading async data or switching tabs.
- **Image & Icon Geometry**:
  - SVG icons must explicitly define `width`, `height`, and `viewBox`.
  - Use `shrink-0` on icons adjacent to wrapping text to prevent icon squishing.

---

## 3. Production Tailwind Architecture

- **Predictable Class Ordering**:
  - Layout / Display (`flex`, `grid`, `hidden`, `block`)
  - Positioning (`relative`, `absolute`, `z-10`)
  - Box Model / Spacing (`p-4`, `m-2`, `w-full`, `max-w-md`)
  - Typography (`text-sm`, `font-semibold`, `tracking-wide`)
  - Visuals (`bg-slate-900`, `rounded-xl`, `border`, `shadow-lg`)
  - Transitions & States (`transition-all`, `hover:...`, `focus-visible:...`)
- **Arbitrary Values Restraint**:
  - Prefer configured theme scales (`px-4`, `py-6`, `rounded-2xl`).
  - Reserve arbitrary values (`clamp(...)`, `z-[100]`) strictly for calibrated viewport scaling or specialized layout geometry.

---

## 4. Theme & Hydration Robustness

- **Zero Flash of Incorrect Theme (ZFOIT)**:
  - Vector logos and icon glyphs should utilize `currentColor` to dynamically reflect light and dark mode text colors without hardcoded overrides.
- **Server/Client Boundary Hygiene**:
  - Never access `window`, `document`, or `navigator` outside of `useEffect` or client-only hooks.
