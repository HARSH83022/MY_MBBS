---
name: web-design-guidelines
description: Audit and craft UI code complying with modern Web Interface Guidelines, accessibility standards (WCAG 2.1 AA), and high-craft UX principles. Use when designing, reviewing, or styling web interfaces, components, and pages.
metadata:
  author: vercel
  version: "1.1.0"
---

# Web Interface Guidelines & Auditing Standard

This skill instructs the agent to design and audit UI code according to the highest web interface standards, guaranteeing accessibility, performance, visual clarity, and responsiveness.

---

## 1. Accessibility & Semantic HTML

- **Semantic Tags First**: Always prefer native HTML elements (`<button>`, `<dialog>`, `<nav>`, `<aside>`, `<main>`, `<article>`) over `div` soups with `onClick` listeners.
- **Accessible Names**: Every interactive element must have a programmatic name:
  - If a button contains only an icon or SVG, it MUST have an `aria-label` or visually hidden `<span className="sr-only">`.
- **Keyboard Navigation**:
  - Interactive elements must be reachable via `Tab` key and activatable with `Enter` and `Space`.
  - Never set `outline: none` without providing a distinct `:focus-visible` ring.
- **Focus Indicators**: Focus rings must be clearly visible against background surfaces:
  - Recommended: `focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:outline-none focus-visible:ring-offset-2`.
- **Contrast Ratios**:
  - Normal text (< 18px / 14pt bold) requires at least 4.5:1 contrast against its background.
  - Large text (≥ 18px or ≥ 14pt bold) and active UI borders require at least 3:1 contrast.

---

## 2. Typography & Text Presentation

- **Tabular Figures**:
  - Any numeric display (timers, statistics, currency, counters) should use tabular numbers (`font-mono` or `font-feature-settings: 'tnum'`) to prevent horizontal jitter during updates.
- **Typographic Characters**:
  - Use proper directional quotes (`“...”`, `‘...’`) instead of straight quotes (`"..."`, `'...'`).
  - Use em-dashes (`—`) or en-dashes (`–`) instead of double hyphens (`--`).
  - Use real ellipsis (`…` or `&hellip;`) instead of three periods (`...`).
- **Hierarchy & Line Length**:
  - Body copy should maintain comfortable line lengths (45–75 characters per line, `max-w-prose` or `max-w-xl`).
  - Line height (`leading-relaxed` or `1.5–1.6`) must give reading breathing room.

---

## 3. Motion, Transitions & Performance

- **Pre-Empt Heavy Animations**:
  - Always respect user system preferences: wrap animations in `@media (prefers-reduced-motion: reduce)` or `motion-reduce:transition-none`.
- **Never Use `transition: all`**:
  - `transition: all` forces layout repaints on unintended property changes.
  - Explicitly animate only compositor-friendly properties: `transition: transform 200ms ease, opacity 200ms ease, background-color 150ms ease, border-color 150ms ease`.
- **Avoid Layout Shifts (CLS 0.0)**:
  - Always declare explicit `width` and `height` or `aspect-ratio` on images, icons, and embedded media.
  - Reserve vertical space for dynamic content, tabs, and skeleton loaders.

---

## 4. Touch Targets & Form Interaction

- **Touch Target Sizes**:
  - Interactive targets on mobile/touch screens must measure at least 44x44px.
  - If an icon is 16px, pad the container with `p-2` or `min-h-[44px] min-w-[44px]`.
- **Form Controls & Inputs**:
  - Include explicit `<label>` tags with matching `htmlFor` attributes.
  - Use proper `autocomplete` attributes (`name`, `tel`, `email`, `postal-code`).
  - Inputs must feature distinct `:hover`, `:focus-within`, and `:disabled` visual states.
  - Error messages must be placed immediately adjacent to the offending input and linked with `aria-describedby`.

---

## 5. Review Format

When reviewing existing UI code, format audit findings concisely grouped by file in `file:line` format:

```markdown
- `src/components/ui/Button.tsx:24`: Icon-only button is missing an `aria-label`.
- `src/components/home/Hero.tsx:58`: Avoid `transition: all`; explicitly declare `transition: transform, opacity`.
- `src/components/home/Stats.tsx:12`: Numeric telemetry should apply `tabular-nums` to prevent jitter.
```
