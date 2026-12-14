import { CONFIG } from './config'

export type TeamAccentColor = 'purple' | 'gold' | 'pink'
export type TeamTier = 'founder' | 'core' | 'contributor'

export interface TeamBackgroundItem {
  period: string
  title: string
  detail?: string
}

export interface TeamSocialLinks {
  linkedin?: string
  github?: string
  instagram?: string
  x?: string
  website?: string
  other?: string
}

export interface TeamPhoto {
  webp800: string
  webp400: string
}

export interface TeamFavouriteMeme {
  name: string
  reason: string
}

export interface TeamMember {
  id: string
  /**
   * Approval gate: defaults to false.
   * Unapproved members render ONLY in Vite dev mode (import.meta.env.DEV) and
   * are excluded from production builds, prerendered HTML, JSON-LD, and llms.txt.
   */
  approved: boolean
  tier: TeamTier
  status: string
  name: string
  pronouns?: string
  title: string
  started?: string
  cityCountry?: string
  oneLineRole: string
  shortBio: string
  longStory: string
  responsibilities: string[]
  built?: string
  background?: TeamBackgroundItem[]
  skills: string[]
  funFacts?: string[]
  favouriteMeme?: TeamFavouriteMeme
  quote?: string
  socialLinks: TeamSocialLinks
  /** Only populated when the member ticked "Contact email" and provided one. */
  email?: string
  /** Processed square WebP portraits (800x800 and 400x400, EXIF-stripped). */
  photo?: TeamPhoto
  accentColor: TeamAccentColor
  initials: string
}

export interface TeamOriginBeat {
  id: string
  period: string
  heading: string
  body: string
  requiresMembers: string[]
}

const ACCENT_ROTATION: TeamAccentColor[] = ['purple', 'gold', 'pink']

export function resolveAccentColor(preference: string | undefined, index: number): TeamAccentColor {
  const normalized = (preference || '').trim().toLowerCase()
  if (normalized === 'purple') return 'purple'
  if (normalized === 'gold') return 'gold'
  if (normalized === 'pink') return 'pink'
  return ACCENT_ROTATION[index % ACCENT_ROTATION.length]
}

/**
 * Single source of truth for team members derived strictly from
 * `team/Meme Capsule - Team Page Profile (Responses) - Form Responses 1.csv`.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'pratham-pandey',
    approved: true,
    tier: 'founder',
    status: 'Founder',
    name: 'Pratham Pandey',
    pronouns: 'He/Him',
    title: 'Founder, Lead Frontend for Play Store App and Website',
    started: 'April 2026',
    cityCountry: 'Bengaluru',
    oneLineRole:
      'Designs the Android app and website frontend, oversees operations, and leads scaling and user acquisition strategy.',
    shortBio:
      'Pratham Pandey started Meme Capsule in April 2026 right after his computer science board exam, turning a fluke idea into an Android app and website. He designs the frontend for both, oversees daily operations, and drives Play Store configuration, scaling, and user acquisition. Pursuing a BCom (Hons.) at Christ University, he wants users to know Meme Capsule is a three-person side project built to help netizens relax without unhealthy addiction.',
    longStory:
      "Meme Capsule began as a fluke idea that popped into Pratham's head right after his computer science board exam. With free time before college and a goal to experience real-world app development, he started building in April 2026 and brought friends aboard to develop it further.\n\nHis proudest contribution is the brand kit. While almost everything in the app evolved from its earliest version—refined with help from his friends—the brand identity has stayed constant. One of the toughest technical hurdles was getting the meme curation workflow right; early on, it was broken at nearly every step, and working closely with a teammate to fix it was essential.\n\nPratham describes himself as someone who took a random idea and used random tools to deliver random content to real people. He wants Meme Capsule to become part of daily internet life: a place to spend quality time and chill, giving tangible value to memes without turning into another data-hungry conglomerate or unhealthy habit.",
    responsibilities: [
      'Frontend for both Android app and website',
      'Meme curation',
      'Revenue strategy',
      'Backend engineering',
      'App store listing management',
    ],
    built:
      'Built the foundation for both the Android app and the website, led ad implementation and Play Store configuration, helped fix curation bugs, and worked on curation improvements and scaling plans for the project.',
    background: [
      {
        period: 'April 2026 — Present',
        title: 'Founder, Meme Capsule',
        detail:
          'Started the project right after his computer science board exam and built the initial Android app, website foundation, and brand kit.',
      },
      {
        period: 'Current',
        title: 'BCom (Hons.), Christ University (Central Campus)',
        detail: 'Currently pursuing undergraduate studies.',
      },
      {
        period: 'Notable Project',
        title: 'Convertix (Google Play)',
        detail: 'Built a file-format converter app available on Google Play.',
      },
    ],
    skills: [
      'Frontend design',
      'Backend engineering',
      'Antigravity',
      'GitHub',
      'Hostinger',
      'OpenCode',
      'Codex',
      'Claude Code',
    ],
    funFacts: [
      'Enjoys discussing and building business models that serve real people and solve real-world problems.',
      'Loves movies and TV shows.',
      'In three words: Ambitious, Realist, Efficient.',
    ],
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/pratham-pandey-132a77384',
      github: 'https://github.com/bbethical010-glitch',
      instagram: 'https://www.instagram.com/pratham07.io',
      website: 'https://pratham07work-cyber.github.io/portfolio',
    },
    email: 'pratham07work@gmail.com',
    accentColor: resolveAccentColor('Gold', 0),
    initials: 'PP',
  },
  {
    id: 'faraz-ahmad',
    approved: true,
    tier: 'founder',
    status: 'Co-founder',
    name: 'Faraz Ahmad',
    pronouns: 'He/Him',
    title: 'Co-Founder & Product Lead / Product Strategist',
    started: 'April 2026',
    oneLineRole:
      'Leads product strategy, creative direction, branding, content strategy, and marketing.',
    shortBio:
      'Faraz Ahmad joined Meme Capsule in April 2026 as Co-Founder, leading product strategy, creative direction, branding, content strategy, and marketing. Building on Pratham\'s initial concept and prototype, he helped shape the curation-first philosophy and community vision. Alive, learning, unfortunately—and guided by "sar neeche, kaam oopar"—he wants Meme Capsule to have a distinct sense of taste rather than become another stream of recycled content.',
    longStory:
      'Faraz joined Meme Capsule in April 2026 for three reasons: it was fun, it seemed impossible, and it pushed him past what he already knew. Building a product around fleeting, disposable memes people usually consume for a few seconds felt like a genuinely strange problem worth solving.\n\nBuilding on Pratham\'s initial concept and prototype, he helped refine the product vision, improve UX, shape the brand identity, and build the editorial and social strategy around a curation-first philosophy. One key challenge was keeping the capsule experience engaging without adding friction—recognising that extra loading screens and cluttered options broke browsing rhythm, so capsules needed to act as an entry point rather than a barrier.\n\nAs Faraz puts it, their ambitions remain their biggest limitation, and he wants Meme Capsule to reach a point where execution matches ambition—becoming a home for internet culture with real taste.',
    responsibilities: [
      'Product strategy',
      'Brand identity, direction, and creative execution',
      'Marketing strategy, launch planning, and audience growth',
    ],
    built:
      'Worked across product, design, branding, content, and marketing to help launch Meme Capsule, building an editorially curated experience while exploring how community participation can make discovery more engaging.',
    skills: [
      'Product strategy',
      'UX/UI & interaction design',
      'Brand development',
      'Creative direction',
      'Editorial systems',
      'Content strategy',
      'Copywriting',
      'Social media marketing',
      'Product positioning',
      'AI-assisted research & creative workflows',
      'Writing',
      'Research',
      'Product thinking',
    ],
    funFacts: [
      'Biggest fear is the same as his biggest hope: that he is seen.',
      'Cannot watch Coco without crying.',
      'People call him a nerd.',
      'In three words: alive, learning, unfortunately.',
    ],
    favouriteMeme: {
      name: 'Mistri Maan Jao',
      reason:
        'An absurdist commentary on institutional decay, the erosion of the rule of law, and the dissonance between formal authority and lived reality—where informal coercion supersedes institutional legitimacy. Kafkaesque and almost authoritarian in its absurdity, though the context behind it is tragic.',
    },
    quote:
      "Go deeper and weirder and make something that is so human and so weird that it can't be duplicated by an algorithm.",
    socialLinks: {
      linkedin: 'https://in.linkedin.com/in/faraz-ahmad-9a0153390',
    },
    email: 'thesplashsnize@gmail.com',
    accentColor: resolveAccentColor('Purple', 1),
    initials: 'FA',
  },
  {
    id: 'anmol-verma',
    approved: true,
    tier: 'founder',
    status: 'Co-founder',
    name: 'Anmol Verma',
    pronouns: 'He/Him',
    title: 'Lead Backend Developer & AI Workflow Architect',
    started: 'Late April – early May 2026',
    oneLineRole:
      'Builds the engine behind every drop — and personally tests it, down to the APK, before launch.',
    shortBio:
      'Anmol Verma joined Meme Capsule in late April to early May 2026 as Co-Founder, Lead Backend Developer, and AI Workflow Architect. Curious, creative, and resourceful, he builds the serverless drop engine, Cloudflare D1 and R2 ingestion pipeline, multi-judge consensus workbenches, and AI-assisted curation tools. He focuses on combining fast background delivery with reliable human-reviewed quality—without relying on endless, algorithm-driven feeds.',
    longStory:
      'Anmol was drawn to Meme Capsule by the challenge of building something genuinely different from typical social media—replacing endless, algorithm-driven feeds with a spontaneous, fun experience while solving real technical problems with AI and automation.\n\nHe is proudest of making drops feel effortless through background prefetching and building the AI-assisted curation tools that help human judges compare decisions and maintain collection quality without repetitive manual work. One of his hardest engineering challenges was eliminating conflicting status and active flags across the database so newly ingested memes, unreviewed backlogs, AI or human evaluations, and explicitly excluded items stay cleanly separated—ensuring public delivery APIs serve only memes with a confirmed keep decision.\n\nAnmol enjoys exploring new tools, debugging until ideas become real, and blending creative production with backend engineering. He wants Meme Capsule to grow into a reliable, polished home for spontaneous memes without ever losing the simplicity that makes it different.',
    responsibilities: [
      'Building and maintaining the core drop engine and backend logic while preserving Meme Capsule’s anti-doomscrolling philosophy',
      'Developing the curation workbenches and multi-judge consensus system for human review and conflict handling',
      'Building and improving AI-judging tools and automated workflows with safe review controls',
      'Managing the meme ingestion and curation pipeline across Cloudflare R2 media and D1 review status',
      'Implementing backend features, refining admin and moderation tools, and running end-to-end testing—including the Android APK—before release',
    ],
    built:
      'Built the core internal workbenches (/admin, /curate, and /ai-judge) and improved /superadmin and /reports. Engineered the multi-judge consensus workflow, separated excluded memes from the unreviewed backlog, proposed instant background delivery with FIFO prefetching in the web preview, and designed the swipe-card, CTA interaction mockup, and custom share-sheet concept implemented by Pratham on Android.',
    skills: [
      'Cloudflare Pages Functions',
      'Cloudflare D1 (SQLite)',
      'Cloudflare R2',
      'TypeScript',
      'JavaScript',
      'React',
      'SQL',
      'Serverless Architecture',
      'Database Design & Integrity',
      'Multi-Judge Consensus Systems',
      'AI-Assisted Curation',
      'Gemini Vision',
      'NVIDIA NIM Vision Models',
      'FIFO Prefetching',
      'End-to-End Testing',
      'Prompt & Context Engineering',
      'AI Automation & Workflows',
      'Video Editing',
      'Cinematography',
      'Scriptwriting',
      'Git & GitHub',
    ],
    favouriteMeme: {
      name: '“Ohh hell nawhhh…”',
      reason:
        'An old-man reaction meme that is ridiculously relatable and one of his most-used group chat stickers—fitting any situation too absurd, cursed, or unbelievable for a proper response. Sometimes "hell nah" is genuinely all you need to say.',
    },
    quote:
      '“Maybe the things we build are only elaborate ways of asking existence to make sense.”〜 ChatGPT (by my prompt) 🥀',
    socialLinks: {},
    accentColor: resolveAccentColor('Purple', 2),
    initials: 'AV',
  },
]

/**
 * Origin story beats built strictly from facts stated in member responses.
 * Flagged in TEAM_REVIEW.md for editorial sign-off.
 */
export const TEAM_ORIGIN_BEATS: TeamOriginBeat[] = [
  {
    id: 'spark-april-2026',
    period: 'April 2026',
    heading: 'A post-exam fluke idea turns into a build',
    body: 'Right after his computer science board exam, Pratham Pandey had free time before college and wanted real-world app development experience. What started as a fluke idea became the first Android app prototype, website foundation, and brand kit—before he invited friends aboard to build it out further.',
    requiresMembers: ['pratham-pandey'],
  },
  {
    id: 'product-curation-shift',
    period: 'April 2026',
    heading: 'Shaping the curation-first direction',
    body: 'Faraz Ahmad joined in April 2026—drawn in because the idea felt fun, slightly absurd, and worth pushing beyond what he already knew. Building on Pratham’s initial concept and prototype, he helped refine the product vision, reduce browsing friction around capsules, and establish the brand, editorial, and social strategy.',
    requiresMembers: ['pratham-pandey', 'faraz-ahmad'],
  },
  {
    id: 'backend-curation-engine',
    period: 'Late April – early May 2026',
    heading: 'Engineering instant drops & curation integrity',
    body: 'Anmol Verma joined to build the serverless backend on Cloudflare Pages, D1, and R2—creating the /admin, /curate, and /ai-judge workbenches, multi-judge consensus resolution, and background FIFO prefetching so public drops stay instant and curated.',
    requiresMembers: ['anmol-verma'],
  },
  {
    id: 'three-person-project',
    period: 'Today',
    heading: 'A three-person project, not a data conglomerate',
    body: 'Built as a side project by three people rather than a data-hungry corporation, Meme Capsule focuses on fixing the curation workflow behind the scenes so users can spend relaxed time discovering internet culture without algorithmic feeds.',
    requiresMembers: ['pratham-pandey'],
  },
]

export function getVisibleTeamMembers(): TeamMember[] {
  return TEAM_MEMBERS.filter((member) => member.approved || import.meta.env.DEV)
}

export function getVisibleOriginBeats(members: TeamMember[]): TeamOriginBeat[] {
  const visibleIds = new Set(members.map((m) => m.id))
  return TEAM_ORIGIN_BEATS.filter((beat) =>
    beat.requiresMembers.every((id) => visibleIds.has(id))
  )
}

export function getMemberSameAsLinks(member: TeamMember): string[] {
  return Object.values(member.socialLinks).filter(
    (url): url is string => Boolean(url && !url.startsWith('mailto:'))
  )
}

export function buildOrganizationFoundersJsonLd(members: TeamMember[]) {
  return members
    .filter((member) => member.tier === 'founder')
    .map((member) => ({
      '@type': 'Person',
      '@id': `${CONFIG.siteUrl}/team#${member.id}`,
      name: member.name,
      url: `${CONFIG.siteUrl}/team#${member.id}`,
    }))
}

export function buildTeamJsonLd(members: TeamMember[]) {
  if (members.length === 0) return null

  return members.map((member) => {
    const sameAs = getMemberSameAsLinks(member)
    const node: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${CONFIG.siteUrl}/team#${member.id}`,
      name: member.name,
      url: `${CONFIG.siteUrl}/team#${member.id}`,
      jobTitle: member.title,
      description: member.shortBio,
      worksFor: {
        '@id': `${CONFIG.siteUrl}/#organization`,
      },
    }

    if (member.photo?.webp800) {
      node.image = `${CONFIG.siteUrl}${member.photo.webp800}`
    }

    if (sameAs.length > 0) {
      node.sameAs = sameAs
    }

    return node
  })
}
