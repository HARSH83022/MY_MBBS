---
name: react-best-practices
description: 70 performance and architecture rules for React and Next.js applications from Vercel Engineering. Use when writing, refactoring, or optimizing React components, data fetching, hydration, and bundle sizes.
metadata:
  author: vercel
  version: "1.0.0"
---

# React & Next.js Best Practices (Vercel Engineering Standard)

This skill enforces 8 prioritized performance and architecture categories for React and Next.js applications, moving from highest to lowest impact.

---

## Priority 1: Eliminating Waterfalls (`async-`) [CRITICAL]

Waterfalls are sequential async operations that could have executed concurrently or in parallel.

- **Check Cheap Conditions Before Await**:
  - Never await heavy database queries or external API calls before checking simple authorization or local cache conditions.
- **Concurrent Execution with `Promise.all`**:
  - If two queries do not depend on each other's return value, run them in parallel:
    ```typescript
    // Incorrect (Sequential Waterfall):
    const user = await getUser(id);
    const metrics = await getMetrics(id);

    // Correct (Concurrent):
    const [user, metrics] = await Promise.all([getUser(id), getMetrics(id)]);
    ```
- **Stream Content with Suspense Boundaries**:
  - Wrap slower data-dependent blocks in `<Suspense fallback={<Skeleton />}>` to avoid blocking above-the-fold UI from rendering immediately.

---

## Priority 2: Bundle Size Optimization (`bundle-`) [CRITICAL]

- **Import Only What You Need**:
  - Avoid barrel file re-exports of massive icon or utility libraries (e.g. `import { Check } from 'lucide-react'` instead of `import * as Icons`).
- **Dynamic Imports for Heavy Modals & Visualizers**:
  - Code-split components that only render on user interaction (modals, complex charts, 3D canvases):
    ```typescript
    const InteractiveGlobe = dynamic(() => import('@/components/InteractiveGlobe'), {
      ssr: false,
      loading: () => <GlobePlaceholder />
    });
    ```
- **Avoid Heavy Runtime Libraries for Simple Tasks**:
  - Prefer native Web APIs (`Intl.NumberFormat`, `Intl.DateTimeFormat`, `URLSearchParams`) over heavy date or math dependencies.

---

## Priority 3: Server-Side Performance (`server-`) [HIGH]

- **Server Components by Default**:
  - Keep components as React Server Components (RSC) unless they require client interactivity (hooks like `useState`, `useEffect`, `useRef`, or event listeners).
- **Push `'use client'` Down to the Leaves**:
  - Do not mark an entire page or large section with `'use client'`. Wrap only the interactive button, tab strip, or input in a client component leaf.

---

## Priority 4: Hydration Safety & DOM Consistency [HIGH]

- **Never Render Non-Deterministic Output on First Pass**:
  - Avoid `Date.now()`, `Math.random()`, or client-only checks (`typeof window !== 'undefined'`) that cause server/client HTML divergence.
- **Hydration Mismatch Prevention**:
  - When rendering client-persisted state (e.g., localStorage or theme preference), use a `mounted` boolean state in `useEffect` or Next-Themes provider with `suppressHydrationWarning`.
- **Valid HTML Tag Nesting**:
  - Never place a `<p>` tag inside another `<p>`, or `<div>` inside a `<p>`, or `<a>` inside an `<a>`.

---

## Priority 5: Client-Side Data Fetching (`client-`) [MEDIUM-HIGH]

- **Deduplicate Network Calls**:
  - Use SWR or TanStack React Query for client data fetching to ensure automatic request deduplication, cache revalidation, and optimistic updates.
- **Cancel Stale In-Flight Requests**:
  - Utilize `AbortController` in `useEffect` cleanups to cancel obsolete network requests when query parameters or filters change rapidly.

---

## Priority 6: Re-render Optimization (`rerender-`) [MEDIUM]

- **Derive State During Render**:
  - Do not create redundant `useState` + `useEffect` pairs for values that can be computed synchronously during render.
- **Memoization Boundaries**:
  - Apply `useMemo` for expensive transformations (e.g., sorting 500+ items or computing geometric vectors).
  - Wrap callback handlers passed to memoized children in `useCallback`.
- **Lift or Colocate State Appropriately**:
  - Keep state as close as possible to the components that consume it. Avoid placing transient UI state into high-level global context providers.

---

## Priority 7: Rendering & DOM Performance (`rendering-`) [MEDIUM]

- **CSS Content Visibility**:
  - Use `content-visibility: auto` on lengthy off-screen lists to allow the browser to skip layout and painting until scrolled into view.
- **Virtualization for Massive Lists**:
  - If displaying lists exceeding 100+ DOM nodes, virtualize with `@tanstack/react-virtual`.

---

## Priority 8: TypeScript & Architecture Contracts [LOW-MEDIUM]

- **Discriminated Unions for UI States**:
  - Model UI states explicitly: `{ status: 'idle' } | { status: 'loading' } | { status: 'success', data: T } | { status: 'error', error: Error }`.
- **Pure Functional Helpers**:
  - Extract complex calculation logic out of React component bodies into pure, unit-testable TypeScript utility modules.
