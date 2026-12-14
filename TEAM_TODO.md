# TEAM_TODO.md — `/team` Page Implementation & Verification Checklist

Source of truth:
- `team/Meme Capsule - Team Page Profile (Responses) - Form Responses 1.csv`
- `team/photos/` (not yet populated — initials avatars used until photos are provided)

## Checklist

- [DONE] Read codebase entry points: `src/App.tsx`, `vite.config.ts`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/pages/About.tsx`, `index.html`, `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`, `src/constants/config.ts`, `src/index.css`, and `tailwind.config.ts`
- [DONE] Audit CSV responses for strict publish permissions, omissions, sensitive fields, and verify claims (`TEAM_REVIEW.md`)
- [DONE] Create `src/constants/team.ts` as single data source (`approved: true` enabled for all 3 approved profiles: Pratham Pandey, Faraz Ahmad, Anmol Verma with strict privacy omissions)
- [DONE] Configure build-time approval gate in `vite.config.ts` so `ReactSSRRenderer` and production bundle exclude `approved: false` members and inject dynamic `Person` + `Organization.founder` JSON-LD & `llms.txt` Team sections only for approved members
- [DONE] Build `src/pages/Team.tsx` (route `/team`) with Neo-Brutalist cards, accent colours, initials avatar fallback + photo pipeline support, accessibility, and reduced-motion support
- [DONE] Update `src/App.tsx`, `index.html`, `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`, and verify `Navbar`, `Footer`, and `About` links
- [DONE] Implement and test EXIF-stripped 800x800 / 400x400 square WebP pipeline (`team/process-photos.sh`) on synthetic test image (no source photos in `team/photos/` yet)
- [DONE] Create `TEAM_REVIEW.md` listing VERIFY items, omitted fields, flagged `"How Meme Capsule started"` section, and missing photo notes
- [DONE] Verify `npm run build` (`tsc && vite build`), `oxlint`, prerendered `dist/team/index.html` (both temporary `approved: true` check and final gated `approved: false` check), dev-mode preview, zero unapproved leakage in `dist/`, JSON-LD structure, and Lighthouse SEO (`100`) & Accessibility (`96`)
- [DONE] Sync `MEME_CAPSULE_KNOWLEDGE.md` (`sha: da704f4`), prepare commit and push to `main` for GitHub Pages deployment
- [ ] Run Google's online Rich Results Test against live `https://memecapsule.wtf/team` once deployed (and re-run after members flip `approved: true`)
