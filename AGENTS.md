# ChalzWorkFlow Project Rules

- **Stack:** React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + `motion` + `lucide-react`.
- **Visual Theme (Fixed by Chalz):** **Pure Monochrome Black & White Liquid Glass** (default Obsidian Dark Mode `#050506` + Alabaster Light Mode `#F4F4F5` toggle) — zero chromatic color washes or colored accents, pure smoked crystal glassmorphism with silver/white studio light refraction, dual-edge specular white rims, circular glass orbs, and crisp B&W contrast. Visual-first architecture with minimal text.
- **Content Scope (Fixed by Chalz):** Standalone personal AI workflow & skills showcase. Zero unrelated external app case studies or product promos anywhere. Include exact model-per-task assignments and full real sanitized `SKILL.md` viewer (with copy/download + install path) across clear categories (UI/UX, Motion, Debugging, Testing, Engineering, Mobile & Swift, Video).
- **Privacy & Safety:** Public site — NEVER include local usernames, absolute OS drive-letter paths, personal emails, or tokens anywhere in source, bundled `SKILL.md` files, templates, or built assets. Use portable paths (`~/Vault`, `~/.gemini/config/skills`, `~/.gemini/skills`).
- **Verification:** Must pass `npm run build` (`tsc -b && vite build`), live visual check, and Independent Release Gatekeeper audit before Vercel deploy. Zero GitHub push unless requested.
