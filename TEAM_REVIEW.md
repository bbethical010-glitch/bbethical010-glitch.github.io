# TEAM_REVIEW.md — Editorial Audit, Fact Verification & Approval Checklist

**Source CSV:** `team/Meme Capsule - Team Page Profile (Responses) - Form Responses 1.csv` *(gitignored locally for privacy)*  
**Photo Directory:** `team/photos/` *(does not exist yet — initials avatars are rendered for all members until portraits are added)*  
**Single Data Source:** `src/constants/team.ts` (`approved: false` for all members until explicitly signed off)

---

## 1. Current Approval Gate Status

| Member | Tier | `approved` in `src/constants/team.ts` | Publish Consent Status | Current Production Output (`/team`) |
| :--- | :--- | :--- | :--- | :--- |
| **Pratham Pandey** | Founder | `false` | Ticked all 8 publish categories | Excluded from production HTML/JS/JSON-LD/`llms.txt` |
| **Faraz Ahmad** | Co-founder | `false` | Ticked 6 categories (`Education and experience` & `City and country` unticked) | Excluded from production HTML/JS/JSON-LD/`llms.txt` |
| **Anmol Verma** | — | *(Omitted)* | Left `"What may we publish on the public website?"` **blank** | Strictly omitted from both dev and production |

> **To publish a member:** After verifying every claim and draft bio below, set `approved: true` on their entry in `src/constants/team.ts`, run `npm run build`, verify `dist/team/index.html`, and push to `main`.

---

## 2. VERIFY List (Checkable Claims: Dates, Institutions, Apps, Titles & Numbers)

Every checkable factual claim written in member responses must be confirmed by the member before setting `approved: true`:

### Pratham Pandey
- [ ] **Start date:** `April 2026`.
- [ ] **Origin context:** Started right after his computer science board exam, with free time before college.
- [ ] **Education:** Currently pursuing `BCom (Hons.)` at `Christ University (Central Campus)` *(no graduation year supplied; omitted from card)*.
- [ ] **External app / project:** Built `Convertix`, a file-format converter app available on Google Play *(confirm live Play Store URL if linking later)*.
- [ ] **Location:** `Bengaluru` *(city-level only; no country specified in CSV)*.
- [ ] **Role & deliverables:** Built foundation for Android app and website, led ads implementation and Play Store configuration, worked on curation bug fixes and scaling plans, created the brand kit.
- [ ] **Team count mention:** `"a side project of 3 random people"` (rendered in bio/origin as a `"three-person side project"`).
- [ ] **Title consistency:** `Founder, Lead Frontend for Play Store App and Website` (trimmed capitalization from `"Founder, Lead frontend for play store app and website"`).
- [ ] **Edit check (typo fix):** Raw CSV read `"workflow of the meme duration"` / `"best workflow for me duration"`. Based on his prior answer mentioning `"bugs on curation"` and `"curation process of memes"`, edited to `"meme curation workflow"`. **Confirm with Pratham that `"duration"` was an autocorrect/speech-to-text typo for `"curation"`.**

### Faraz Ahmad
- [ ] **Name spelling:** `Faraz Ahmad` *(Note: legacy files `index.html` and `AGENT_RULES.md` previously spelled this `"Faraz Ahmed"`; `index.html` has been cleaned and `src/constants/team.ts` uses Faraz's exact CSV spelling `Faraz Ahmad`)*.
- [ ] **Start date:** `April 2026`.
- [ ] **Title:** `Co-Founder & Product Lead / Product Strategist` *(lightly deduplicated from `"Co-Founder & Product Lead/ Co-founder & Product Strategist"` — confirm exact preferred phrasing)*.
- [ ] **Role & deliverables:** Product strategy, brand identity/direction, creative execution, marketing strategy, launch planning, audience growth, UX/editorial/social strategy.
- [ ] **Origin attribution:** Confirmed `"Pratham created the initial concept and prototype"` and Faraz joined in `April 2026`.
- [ ] **Quote (verbatim):** `"Go deeper and weirder and make something that is so human and so weird that it can't be duplicated by an algorithm."`
- [ ] **LinkedIn URL:** `https://in.linkedin.com/in/faraz-ahmad-9a0153390` — confirm profile is active and public.

---

## 3. Omitted Fields, Redactions & Privacy Decisions

### Pratham Pandey
- **Photo (`Real photo` selected, upload blank):** No image file provided in `team/photos/`. Rendering `PP` initials avatar in Gold (`#f4c300`) until a portrait is uploaded.
- **Certifications / awards (`"na"`):** Omitted.
- **Personal motto / quote (blank):** Omitted.
- **Favourite meme (blank):** Omitted.
- **Fun facts (self-dismissive closing line):** Omitted `"nothiung more interesting abouit me"`; kept the two substantive fun facts + three words (`Ambitious, Realist, Efficient`).
- **Instagram URL tracking query string:** Stripped `?jplx=...&utm_source=qr` down to `https://www.instagram.com/pratham07.io` (confirm if clean URL is preferred).
- **LinkedIn URL prefix:** Added `https://` to `www.linkedin.com/in/pratham-pandey-132a77384`.
- **Contact email (ticked `Contact email`):** Included in `src/constants/team.ts` for `/team` display once approved, **excluded from JSON-LD schema** and **excluded from `llms.txt` / `llms-full.txt`**.

### Faraz Ahmad
- **Unticked `City and country`:** **Strictly omitted** because `City and country` was NOT ticked under `"What may we publish on the public website?"`.
- **Unticked `Education and experience`:** **Strictly omitted** (`Education` was blank; `Work experience` and `Certifications` contained non-serious placeholders).
- **Other projects (`Enablit`, short films, book written at 14):** **Omitted** because `Education and experience` was unticked and no public links were provided. Flagged here in case Faraz wishes to tick `Education and experience` or include them under `"WHAT I'VE BUILT"`.
- **Nickname field:** Omitted informal/teasing nickname entries and used full name `Faraz Ahmad`.
- **Non-URL social inputs (`GitHub`, `Instagram`, `X`, `Portfolio` placeholders like `"No"` / `"Nah"` / `"Would make one"`):** All omitted.
- **Private editor notes (`Anything you do NOT want published?` & `Anything else the editor should know?`):** Never published; used only as tone guidance to avoid corporate LinkedIn phrasing.
- **Photo (`Illustrated avatar`):** Google Drive link provided in CSV is not in `team/photos/`, and Faraz noted he will send an updated avatar. Rendering `FA` initials avatar in Purple (`#9b30ff`) until a file is placed in `team/photos/`.
- **Contact email (ticked `Contact email`):** Included in `src/constants/team.ts` for `/team` display once approved, **excluded from JSON-LD schema** and **excluded from `llms.txt` / `llms-full.txt`**.
- **Cross-member mention:** Faraz's bio/story mentions `"Pratham's initial concept and prototype"`. Do not set `faraz-ahmad` to `approved: true` without Pratham's approval (or remove the first-name reference if approving independently).

### Anmol Verma
- **Blank `"What may we publish on the public website?"`:** Anmol did not tick any publishable categories and wrote under `"Anything you do NOT want published?"`:
  > `"Do not publish my education details, photo, or personal information beyond the fields I have explicitly approved. I will provide and manage my social links and personal website details myself."`
- **Action taken:** **100% of Anmol's CSV fields** (name, title, bio, story, skills, responsibilities, city/country, quote, favourite meme/reel link, contact email, and editor note) have been **strictly omitted** from `src/constants/team.ts`, `Team.tsx` (even in dev), JSON-LD, and `llms.txt`.
- **To include Anmol later:** Ask Anmol to confirm the exact fields he approves for publication (and supply his social links/profile text), then add his entry to `src/constants/team.ts` with `approved: true`.

---

## 4. Flagged Section: `"How Meme Capsule started"`

> [!IMPORTANT]
> **Editorial Review Required Before Publishing**  
> The `"How Meme Capsule started"` section on `/team` (`TEAM_ORIGIN_BEATS` in `src/constants/team.ts`) is synthesized strictly from facts stated by Pratham Pandey and Faraz Ahmad:
> 1. **April 2026:** Right after his computer science board exam, Pratham Pandey had free time before college, wanted real-world app development experience, started Meme Capsule as a fluke idea, built the initial Android prototype, website foundation, and brand kit, and asked friends to join.
> 2. **April 2026:** Faraz Ahmad joined because the idea felt fun, impossible, and pushed him beyond what he knew; building on Pratham's initial concept and prototype, he helped shape the product vision, reduce capsule browsing friction, and develop brand, editorial, and social strategy.
> 3. **Current framing:** Presented as a side project of three people rather than a data-hungry corporation (from Pratham's statement), focused on improving the meme curation workflow and discovering internet culture without algorithmic feeds.
>
> **Gating behavior:** In production builds, each beat is suppressed unless every member it references has `approved: true`. While all members have `approved: false`, `"How Meme Capsule started"` is hidden from production output.

---

## 5. Missing Photos & Processing Pipeline

- Currently `team/photos/` does not exist, so **no photos** were processed into `public/team/`.
- Once Pratham and/or Faraz provide square/high-res portraits:
  1. Place files in `meme-capsule-website/team/photos/` named by member ID:
     - `team/photos/pratham-pandey.jpg` (or `.png` / `.webp`)
     - `team/photos/faraz-ahmad.png` (or `.jpg` / `.webp`)
  2. Run `bash team/process-photos.sh` — this normalizes orientation, centre-crops square, strips all EXIF/XMP/ICC metadata (`cwebp -metadata none`), and exports `800x800` and `400x400` WebP images to `public/team/<id>-800.webp` and `public/team/<id>-400.webp`.
  3. Add `photo: { webp800: '/team/<id>-800.webp', webp400: '/team/<id>-400.webp' }` to that member in `src/constants/team.ts`.
