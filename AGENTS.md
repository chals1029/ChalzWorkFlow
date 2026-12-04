# ChalzWorkFlow Project Rules

- **Stack:** React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + `motion` + `lucide-react`.
- **Visual Theme (Fixed by Chalz):** **Arctic Bloom** (`#E6FBFF` glacier ice, `#7EE6FF` arctic cyan, `#2861FF` cobalt blue, `#C9A6FF` bloom violet) — bright, luminous airy glass aesthetic with crisp high-contrast dark slate ink (`#0F172A` / `#334155`). Visual-first architecture with rich icons and minimal text.
- **Content Scope (Fixed by Chalz):** Standalone personal AI workflow & skills showcase. Zero unrelated external app case studies or product promos anywhere. Include exact model-per-task assignments and full real sanitized `SKILL.md` viewer (with copy/download + install path) across clear categories (UI/UX, Motion, Debugging, Testing, Engineering, Mobile & Swift, Video).
- **Privacy & Safety:** Public site — NEVER include local usernames, absolute OS drive-letter paths, personal emails, or tokens anywhere in source, bundled `SKILL.md` files, templates, or built assets. Use portable paths (`~/Vault`, `~/.gemini/config/skills`, `~/.gemini/skills`).
- **Verification:** Must pass `npm run build` (`tsc -b && vite build`), live visual check, and Independent Release Gatekeeper audit before Vercel deploy. Zero GitHub push unless requested.
