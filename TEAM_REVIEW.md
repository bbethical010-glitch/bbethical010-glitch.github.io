# TEAM_REVIEW.md — Editorial Audit, Fact Verification & Approval Checklist

**Source CSV:** `team/Meme Capsule - Team Page Profile (Responses) - Form Responses 1.csv` *(gitignored locally for privacy)*  
**Photo Directory:** `team/photos/` *(does not exist yet — initials avatars are rendered for all members until portraits are added)*  
**Single Data Source:** `src/constants/team.ts` (`approved: true` for all 3 approved founder/co-founder profiles)

---

## 1. Current Approval Gate Status

| Member | Tier | `approved` in `src/constants/team.ts` | Publish Consent Status | Production Output (`/team`) |
| :--- | :--- | :--- | :--- | :--- |
| **Pratham Pandey** | Founder | `true` | Ticked all 8 publish categories; approved by owner | Published in production HTML/JS/JSON-LD/`llms.txt` |
| **Faraz Ahmad** | Co-founder | `true` | Ticked 6 categories (`Education and experience` & `City and country` unticked); approved by owner | Published in production HTML/JS/JSON-LD/`llms.txt` |
| **Anmol Verma** | Co-founder | `true` | Approved by owner with restricted fields: Name, Title, Role, Bio/Story, Responsibilities, Built, Skills, Quote, Favourite Meme, Initials avatar (`AV`), and `support@memecapsule.wtf` | Published in production HTML/JS/JSON-LD/`llms.txt` (omitting city, education, social links, and personal email) |

---

## 2. VERIFY List (Checkable Claims: Dates, Institutions, Apps, Titles & Numbers)

### Pratham Pandey
- [x] **Start date:** `April 2026`.
- [x] **Origin context:** Started right after his computer science board exam, with free time before college.
- [x] **Education:** Currently pursuing `BCom (Hons.)` at `Christ University (Central Campus)` *(no graduation year supplied; omitted from card)*.
- [x] **External app / project:** Built `Convertix`, a file-format converter app available on Google Play.
- [x] **Location:** `Bengaluru` *(city-level only; no country specified in CSV)*.
- [x] **Role & deliverables:** Built foundation for Android app and website, led ads implementation and Play Store configuration, worked on curation bug fixes and scaling plans, created the brand kit.
- [x] **Team count mention:** `"a side project of 3 random people"` (rendered in bio/origin as a `"three-person side project"`).
- [x] **Title consistency:** `Founder, Lead Frontend for Play Store App and Website` (trimmed capitalization from `"Founder, Lead frontend for play store app and website"`).
- [x] **Edit check (typo fix):** Raw CSV read `"workflow of the meme duration"` / `"best workflow for me duration"`. Based on his prior answer mentioning `"bugs on curation"` and `"curation process of memes"`, edited to `"meme curation workflow"`.

### Faraz Ahmad
- [x] **Name spelling:** `Faraz Ahmad` *(Note: legacy `index.html` previously spelled this `"Faraz Ahmed"`; cleaned up and unified on `Faraz Ahmad`)*.
- [x] **Start date:** `April 2026`.
- [x] **Title:** `Co-Founder & Product Lead / Product Strategist` *(lightly deduplicated from `"Co-Founder & Product Lead/ Co-founder & Product Strategist"`)*.
- [x] **Role & deliverables:** Product strategy, brand identity/direction, creative execution, marketing strategy, launch planning, audience growth, UX/editorial/social strategy.
- [x] **Origin attribution:** Confirmed `"Pratham created the initial concept and prototype"` and Faraz joined in `April 2026`.
- [x] **Quote (verbatim):** `"Go deeper and weirder and make something that is so human and so weird that it can't be duplicated by an algorithm."`
- [x] **LinkedIn URL:** `https://in.linkedin.com/in/faraz-ahmad-9a0153390`.

### Anmol Verma
- [x] **Start date:** `Late April – early May 2026` (`"Late April to early May ' 2026"`).
- [x] **Title:** `Lead Backend Developer & AI Workflow Architect`.
- [x] **Status:** `Co-founder`.
- [x] **Role & deliverables:** Built core internal workbenches (`/admin`, `/curate`, `/ai-judge`), improved `/superadmin` and `/reports`, multi-judge consensus and conflict resolution workflow, separated excluded memes from unreviewed backlog, FIFO prefetching in web preview, swipe-card/CTA/custom share-sheet UI concept implemented by Pratham on Android.
- [x] **Tech stack named:** Cloudflare Pages Functions, Cloudflare D1 (SQLite), Cloudflare R2, TypeScript, JavaScript, React, SQL, Gemini Vision, NVIDIA NIM vision models, Git, GitHub.
- [x] **Quote (verbatim):** `“Maybe the things we build are only elaborate ways of asking existence to make sense.”〜 ChatGPT (by my prompt) 🥀`

---

## 3. Omitted Fields, Redactions & Privacy Decisions

### Pratham Pandey
- **Photo (`Real photo` selected, upload blank):** No image file provided in `team/photos/`. Rendering `PP` initials avatar in Gold (`#f4c300`) until a portrait is uploaded.
- **Certifications / awards (`"na"`):** Omitted.
- **Personal motto / quote (blank):** Omitted.
- **Favourite meme (blank):** Omitted.
- **Fun facts (self-dismissive closing line):** Omitted `"nothiung more interesting abouit me"`; kept the two substantive fun facts + three words (`Ambitious, Realist, Efficient`).
- **Instagram URL tracking query string:** Stripped `?jplx=...&utm_source=qr` down to `https://www.instagram.com/pratham07.io`.
- **LinkedIn URL prefix:** Added `https://` to `www.linkedin.com/in/pratham-pandey-132a77384`.
- **Contact email:** Displayed on `/team` (`Contact email` ticked), **excluded from JSON-LD schema** and **excluded from `llms.txt` / `llms-full.txt`**.

### Faraz Ahmad
- **Unticked `City and country`:** **Strictly omitted**.
- **Unticked `Education and experience`:** **Strictly omitted** (`Education` blank; `Work experience` and `Certifications` contained non-serious placeholders).
- **Other projects (`Enablit`, short films, book written at 14):** **Omitted** because `Education and experience` was unticked and no public links were provided.
- **Nickname field:** Omitted informal/teasing nickname entries and used full name `Faraz Ahmad`.
- **Non-URL social inputs (`GitHub`, `Instagram`, `X`, `Portfolio` placeholders like `"No"` / `"Nah"` / `"Would make one"`):** All omitted.
- **Private editor notes (`Anything you do NOT want published?` & `Anything else the editor should know?`):** Never published; used only as tone guidance.
- **Photo (`Illustrated avatar`):** Google Drive link provided in CSV is not in `team/photos/`, and Faraz noted he will send an updated avatar. Rendering `FA` initials avatar in Purple (`#9b30ff`) until a file is placed in `team/photos/`.
- **Contact email:** Displayed on `/team` (`Contact email` ticked), **excluded from JSON-LD schema** and **excluded from `llms.txt` / `llms-full.txt`**.

### Anmol Verma
- **Strict privacy exclusions applied per member note & owner confirmation:**
  - **City and country:** Strictly omitted.
  - **Education & background timeline:** Strictly omitted (Note: Anmol entered backend engineering skills under `Work experience`; those skills were merged into `SKILLS` chips rather than fabricating employer/date timeline entries).
  - **Photo:** Initials avatar (`AV`) in Purple (`#9b30ff`) per `"No photo (use my initials)"`.
  - **Contact email:** Personal email strictly omitted; card contact falls back to `support@memecapsule.wtf`.
  - **Social links:** Blank in CSV and omitted (`{}`).
  - **Fun facts:** Blank in CSV and omitted (three words `Curious, creative, and resourceful` integrated into short bio).
  - **Raw Instagram reel URL in favourite meme & private editor note:** Omitted from card output.

---

## 4. Flagged Section: `"How Meme Capsule started"`

The `"How Meme Capsule started"` section on `/team` (`TEAM_ORIGIN_BEATS` in `src/constants/team.ts`) is synthesized strictly from facts stated by Pratham Pandey, Faraz Ahmad, and Anmol Verma:
1. **April 2026:** Right after his computer science board exam, Pratham Pandey started Meme Capsule as a fluke idea to gain real-world app development experience before college, building the initial Android prototype, website foundation, and brand kit before inviting friends aboard.
2. **April 2026:** Faraz Ahmad joined because the idea felt fun, impossible, and pushed him beyond what he already knew; building on Pratham's initial concept and prototype, he helped shape product vision, reduce browsing friction around capsules, and build brand, editorial, and social strategy.
3. **Late April – early May 2026:** Anmol Verma joined to build the serverless backend on Cloudflare Pages, D1, and R2—creating `/admin`, `/curate`, and `/ai-judge`, multi-judge consensus resolution, and background FIFO prefetching.
4. **Today:** Framed as a three-person side project rather than a data-hungry corporation (from Pratham's statement), focused on curation quality and relaxed discovery without algorithmic feeds.

---

## 5. Missing Photos & Processing Pipeline

- Currently `team/photos/` does not exist, so **no photos** were processed into `public/team/`.
- Once Pratham and/or Faraz provide square/high-res portraits:
  1. Place files in `meme-capsule-website/team/photos/` named by member ID (`pratham-pandey.*`, `faraz-ahmad.*`).
  2. Run `bash team/process-photos.sh` — strips all EXIF/XMP/ICC metadata (`cwebp -metadata none`) and exports `800x800` and `400x400` WebP images to `public/team/`.
  3. Add `photo: { webp800: '/team/<id>-800.webp', webp400: '/team/<id>-400.webp' }` to that member in `src/constants/team.ts`.
