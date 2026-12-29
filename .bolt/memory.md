# Project memory

## Product intent & audience

- Simple landing/demo page ("Hi, I'm Reter Bot!" heading), likely a personal bot showcase built with Vite + React.

## Brand personality & voice

- Playful, bold tone implied by lime-green accent styling of the hero heading.

## Visual design & UX direction

- Uses Tailwind CSS v4 (CSS-layer-based utilities).
- Preferred accent: `lime-400`; bold large hero heading style.
- Old starter-template CSS (fixed 56px `h1` size, centered `#root` layout, grey text variables) was removed so Tailwind utilities apply freely.

## Decisions, constraints & rationale

- Removed leftover template styles from `src/index.css` because unlayered plain CSS overrides Tailwind v4's layered utilities, making Tailwind appear broken.
- Verified Tailwind installed, configured, and compiling; build passes.
- Keep `src/index.css` free of unlayered rules that compete with utilities; add global styles via Tailwind layers (`@layer base` etc.).

## Open questions & assumptions

- Assumed the default starter template styling was not intentionally desired; confirm no custom global styles need re-adding.
- Rest of app styling not yet designed; whether this grows into a multi-page site is unknown.