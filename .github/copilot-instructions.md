# AI Coding Agent Instructions (QR Code Generator)

Concise guidance so an AI agent can quickly extend or refactor this small static web app.

## 1. Project Purpose
Single-page, client-side QR code generator using the public `https://api.qrserver.com/v1/create-qr-code/` endpoint (GoQR). User customizes parameters (content, size, colors, ECC, margin, format) and can preview & download the image (PNG/JPG). No build tooling or backend required.

## 2. Architecture Overview
- Pure static assets: `index.html`, `src/styles.css`, `src/app.js`.
- All logic lives in `src/app.js` (no frameworks, no bundler).
- Direct API image generation URL assembled with `URLSearchParams` and set as `<img src>`.
- Download uses `fetch -> blob -> object URL -> <a download>`.
- No state library: transient state kept in DOM elements + module-scoped vars (`lastApiUrl`, `currentObjectUrl`).

## 3. Key Conventions & Patterns
- Keep everything framework‑free; prefer native DOM APIs.
- Validate & clamp numeric inputs (size: 100–1000, margin: 0–50) before building API URL.
- Colors stored as hex WITH `#` in UI but stripped before sending (`replace('#','')`).
- Revoke previous object URLs after new generation to avoid memory leaks.
- Error UI handled via small helper functions (`showError`, inline field error placeholders using `[data-error-for]`).
- Live preview of the API URL updates on `input|change` events (but only if data present).
- `Ctrl+Enter` / `Cmd+Enter` submits when focus is in the textarea.
- Accessibility: descriptive labels, proper button types, `aria-labelledby` sections, placeholder messaging.

## 4. File Guide
- `index.html`: Form structure (IDs are contract for JS). Add new controls here; keep semantic structure.
- `src/app.js`: All behavior. Group related helpers (URL building, loading state, download, validation). Avoid introducing global pollution—export patterns not needed now.
- `src/styles.css`: Theming via CSS custom properties. Dark/light adaptation with `prefers-color-scheme`. Use existing spacing & utility style patterns; keep components visually consistent.
- `README.md`: User-level docs; update if you add new parameters or capabilities (e.g., SVG format, logo overlay).

## 5. API Parameter Mapping (Core Logic)
Form -> API query:
- `data` -> `data`
- `size` -> `size={N}x{N}`
- `ecc` select -> `ecc`
- `margin` -> `margin`
- `darkColor` -> `color` (strip `#`)
- `lightColor` -> `bgcolor` (strip `#`)
- `format` -> `format` (`png|jpg`)

## 6. Common Extension Tasks (Examples)
- Add SVG support: allow `format=svg`; conditionally skip pixelated CSS; update download logic (blob still fine).
- Persist settings: write & read JSON from `localStorage` keyed by e.g. `qrSettings` on form init.
- Add logo overlay: after image load, draw to `<canvas>` then add secondary image overlay, export with `canvas.toBlob`.
- Batch generate: parse newline-separated entries, loop build URLs, zip via JS library (needs adding dependency—document it!).

## 7. Error & Edge Handling
- Empty data -> inline field error, abort generation.
- Network / bad response -> show general error box; keep previous image (or placeholder if none).
- Large content strings: allow; API may enlarge internal version automatically—no pre-splitting done.
- Repeated quick submissions: loading state disables buttons to prevent race conditions.

## 8. Quality & Testing Notes
- Manual test matrix: (a) empty submit, (b) min/max size, (c) color inversion, (d) format switch before & after generation, (e) network offline (simulate devtools), (f) repeated generate spam.
- Keep logic deterministic: `buildApiUrl()` is pure for given inputs (exposed on `window.__QR_DEBUG__`).

## 9. Performance Considerations
- Single network image fetch per generate.
- No caching layer; browser handles identical URL caching automatically.
- Avoid unnecessary re-fetches: only generate on explicit submit, not on every keystroke.

## 10. Style / Code Guidelines
- Prefer small, single-purpose helpers (already used: `clamp`, `loadImage`, `triggerDownload`).
- Keep top-level constants referencing DOM nodes for quick access.
- Avoid introducing external libraries unless feature need is clear (document rationale in README if added).
- Maintain consistent naming: `camelCase` for JS, kebab-case for new CSS class names.

## 11. Safe Areas for Refactor
- Split `app.js` into modules only if adding substantial new features (not yet necessary).
- Add a lightweight test harness (e.g., simple HTML test page calling `buildApiUrl()` with scenarios) if logic grows.

## 12. When Updating This File
Add only concrete, implemented patterns. Avoid speculative instructions. Keep under ~120 lines.

---
Feel free to implement requested enhancements directly; update README + this file to reflect any new parameters or workflows.
