import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { MotionConfig, motion } from 'motion/react'
import {
  ArrowLeft,
  ChevronDown,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { CustomCursor } from '../components/CustomCursor'
import { GrainOverlay } from '../components/GrainOverlay'
import { Vignette } from '../components/Vignette'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavbarScroll } from '../hooks/useNavbarScroll'
import { CONFIG, trackInstallClick } from '../constants/config'
import {
  buildTeamJsonLd,
  getVisibleOriginBeats,
  getVisibleTeamMembers,
  type TeamAccentColor,
  type TeamMember,
  type TeamSocialLinks,
} from '../constants/team'

interface AccentPalette {
  border: string
  shadowHex: string
  labelText: string
  badgeClass: string
  chipClass: string
  avatarBg: string
  leftBar: string
  bulletBg: string
}

const ACCENT_STYLES: Record<TeamAccentColor, AccentPalette> = {
  purple: {
    border: 'border-purple',
    shadowHex: '#9b30ff',
    labelText: 'text-purpleLight',
    badgeClass: 'bg-purple text-white border-black',
    chipClass: 'border-purple/70 text-purpleLight bg-bg',
    avatarBg: 'bg-purple text-white',
    leftBar: 'border-purple',
    bulletBg: 'bg-purple',
  },
  gold: {
    border: 'border-gold',
    shadowHex: '#f4c300',
    labelText: 'text-gold',
    badgeClass: 'bg-gold text-[#121212] border-black',
    chipClass: 'border-gold/70 text-goldLight bg-bg',
    avatarBg: 'bg-gold text-[#121212]',
    leftBar: 'border-gold',
    bulletBg: 'bg-gold',
  },
  pink: {
    border: 'border-pink',
    shadowHex: '#dd0061',
    labelText: 'text-pinkLight',
    badgeClass: 'bg-pink text-white border-black',
    chipClass: 'border-pink/70 text-pinkLight bg-bg',
    avatarBg: 'bg-pink text-white',
    leftBar: 'border-pink',
    bulletBg: 'bg-pink',
  },
}

const TEMPLATE_EASE: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98]

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4.5 4.5 L19.5 19.5 M19.5 4.5 L4.5 19.5" />
    </svg>
  )
}

function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
        fill="currentColor"
      />
    </svg>
  )
}

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

interface SocialLinkEntry {
  key: keyof TeamSocialLinks
  label: string
  url: string
  renderIcon: () => React.ReactNode
}

function getMemberSocialEntries(member: TeamMember): SocialLinkEntry[] {
  const entries: SocialLinkEntry[] = []
  const { socialLinks } = member

  if (socialLinks.website) {
    entries.push({
      key: 'website',
      label: 'Portfolio',
      url: socialLinks.website,
      renderIcon: () => <Globe size={16} strokeWidth={2.2} aria-hidden="true" />,
    })
  }
  if (socialLinks.linkedin) {
    entries.push({
      key: 'linkedin',
      label: 'LinkedIn',
      url: socialLinks.linkedin,
      renderIcon: () => <LinkedInIcon size={16} />,
    })
  }
  if (socialLinks.github) {
    entries.push({
      key: 'github',
      label: 'GitHub',
      url: socialLinks.github,
      renderIcon: () => <GitHubIcon size={16} />,
    })
  }
  if (socialLinks.instagram) {
    entries.push({
      key: 'instagram',
      label: 'Instagram',
      url: socialLinks.instagram,
      renderIcon: () => <InstagramIcon size={16} />,
    })
  }
  if (socialLinks.x) {
    entries.push({
      key: 'x',
      label: 'X',
      url: socialLinks.x,
      renderIcon: () => <XIcon size={16} />,
    })
  }
  if (socialLinks.other) {
    entries.push({
      key: 'other',
      label: 'Website',
      url: socialLinks.other,
      renderIcon: () => <ExternalLink size={16} strokeWidth={2.2} aria-hidden="true" />,
    })
  }

  return entries
}

function MemberPortraitFrame({
  member,
  palette,
  isFirst,
}: {
  member: TeamMember
  palette: AccentPalette
  isFirst: boolean
}) {
  if (member.photo) {
    return (
      <div
        className={`w-full aspect-square rounded-none border-2 ${palette.border} bg-surfaceHigh overflow-hidden`}
        style={{ boxShadow: `6px 6px 0px ${palette.shadowHex}` }}
      >
        <img
          src={member.photo.webp800}
          srcSet={`${member.photo.webp400} 400w, ${member.photo.webp800} 800w`}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 360px"
          alt={`Portrait of ${member.name}, ${member.title} at Meme Capsule`}
          width={800}
          height={800}
          loading={isFirst ? 'eager' : 'lazy'}
          fetchPriority={isFirst ? 'high' : undefined}
          decoding="async"
          className="w-full h-full object-cover rounded-none block group-hover:grayscale transition-all duration-300 motion-reduce:transition-none"
        />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={`Initials avatar for ${member.name}, ${member.title} at Meme Capsule`}
      className={`w-full aspect-square rounded-none border-2 border-black ${palette.avatarBg} flex flex-col items-center justify-center relative select-none overflow-hidden transition-all duration-300 group-hover:grayscale-[35%] motion-reduce:transition-none`}
      style={{ boxShadow: `6px 6px 0px ${palette.shadowHex}` }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <span className="font-anton text-7xl sm:text-8xl tracking-wider uppercase relative z-10 leading-none">
        {member.initials}
      </span>
      <span className="font-oswald text-xs font-bold uppercase tracking-[0.22em] mt-3 px-2.5 py-0.5 border border-current relative z-10">
        {member.status}
      </span>
    </div>
  )
}

function MemberIconStrip({
  member,
  palette,
}: {
  member: TeamMember
  palette: AccentPalette
}) {
  const socialEntries = getMemberSocialEntries(member)
  const contactAddress = member.email || CONFIG.contactEmail

  return (
    <div className="flex flex-col items-center gap-2.5 w-full">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {socialEntries.map((entry) => (
          <a
            key={entry.key}
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on ${entry.label}`}
            title={entry.label}
            className={`w-11 h-11 inline-flex items-center justify-center bg-bg border-2 ${palette.border} text-text hover:text-gold hover:bg-surfaceHigh rounded-none transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:transform-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]`}
            style={{ boxShadow: `3px 3px 0px ${palette.shadowHex}` }}
            data-cursor
          >
            {entry.renderIcon()}
          </a>
        ))}

        <a
          href={`mailto:${contactAddress}`}
          aria-label={`Email ${member.name} at ${contactAddress}`}
          title={`Email ${contactAddress}`}
          className={`w-11 h-11 inline-flex items-center justify-center bg-bg border-2 ${palette.border} text-text hover:text-gold hover:bg-surfaceHigh rounded-none transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:transform-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]`}
          style={{ boxShadow: `3px 3px 0px ${palette.shadowHex}` }}
          data-cursor
        >
          <Mail size={16} strokeWidth={2.2} aria-hidden="true" />
        </a>
      </div>

      <a
        href={`mailto:${contactAddress}`}
        className="font-oswald text-xs text-text/80 hover:text-gold transition-colors tracking-wide underline decoration-surfaceHigh underline-offset-4 py-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]"
        data-cursor
      >
        {contactAddress}
      </a>
    </div>
  )
}

function MemberDossierDetails({
  member,
  palette,
}: {
  member: TeamMember
  palette: AccentPalette
}) {
  const storyParagraphs = member.longStory.split('\n\n').filter(Boolean)

  return (
    <details className="group/details w-full text-left border-t border-surfaceHigh pt-4 mt-2">
      <summary
        className={`list-none cursor-pointer min-h-[44px] px-4 py-2.5 bg-bg border-2 ${palette.border} flex items-center justify-between gap-2 font-oswald text-xs font-bold uppercase tracking-[0.18em] text-text hover:text-gold rounded-none transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]`}
        style={{ boxShadow: `3px 3px 0px ${palette.shadowHex}` }}
        data-cursor
      >
        <span>Full Bio, Built &amp; Skills</span>
        <ChevronDown
          size={16}
          strokeWidth={2.5}
          aria-hidden="true"
          className="transition-transform duration-200 group-open/details:rotate-180 motion-reduce:transition-none"
        />
      </summary>

      <div className="pt-5 space-y-5">
        {member.quote && (
          <blockquote className={`border-l-4 ${palette.leftBar} bg-bg p-4 rounded-none`}>
            <div className="flex items-start gap-2.5">
              <Quote size={18} className={`${palette.labelText} shrink-0 mt-1`} aria-hidden="true" />
              <p className="font-oswald text-text text-sm sm:text-base italic leading-relaxed">
                {member.quote.startsWith('“') ? member.quote : <>&ldquo;{member.quote}&rdquo;</>}
              </p>
            </div>
          </blockquote>
        )}

        {member.responsibilities.length > 0 && (
          <section aria-label={`What ${member.name} does`} className="bg-bg border border-surfaceHigh p-4 rounded-none">
            <h4 className={`font-anton text-base uppercase tracking-wider mb-2.5 ${palette.labelText}`}>
              WHAT I DO
            </h4>
            <ul className="space-y-2 font-oswald text-text/90 text-sm leading-snug">
              {member.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className={`w-2 h-2 mt-1.5 shrink-0 rounded-none ${palette.bulletBg}`}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {member.built && (
          <section aria-label={`What ${member.name} has built`} className="bg-bg border border-surfaceHigh p-4 rounded-none">
            <h4 className={`font-anton text-base uppercase tracking-wider mb-2 ${palette.labelText}`}>
              WHAT I&apos;VE BUILT
            </h4>
            <p className="font-oswald text-text/90 text-sm leading-relaxed">{member.built}</p>
          </section>
        )}

        {storyParagraphs.length > 0 && (
          <section aria-label={`${member.name} story`} className="bg-bg border border-surfaceHigh p-4 rounded-none">
            <h4 className={`font-anton text-base uppercase tracking-wider mb-2 ${palette.labelText}`}>
              THE STORY
            </h4>
            <div className="space-y-2.5 font-oswald text-text/90 text-sm leading-relaxed">
              {storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        {member.background && member.background.length > 0 && (
          <section aria-label={`${member.name} background`} className="bg-bg border border-surfaceHigh p-4 rounded-none">
            <h4 className={`font-anton text-base uppercase tracking-wider mb-3 ${palette.labelText}`}>
              BACKGROUND
            </h4>
            <ol className={`space-y-3 border-l-2 ${palette.leftBar} pl-3.5`}>
              {member.background.map((entry) => (
                <li key={`${entry.period}-${entry.title}`} className="relative">
                  <span
                    className={`absolute -left-[19px] top-1.5 w-2 h-2 border border-black rounded-none ${palette.bulletBg}`}
                    aria-hidden="true"
                  />
                  <span className={`font-oswald text-[11px] uppercase tracking-[0.16em] font-semibold block ${palette.labelText}`}>
                    {entry.period}
                  </span>
                  <p className="font-oswald text-text font-semibold text-sm mt-0.5">
                    {entry.title}
                  </p>
                  {entry.detail && (
                    <p className="font-oswald text-text/85 text-xs leading-relaxed mt-0.5">
                      {entry.detail}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        {member.skills.length > 0 && (
          <section aria-label={`${member.name} skills`} className="bg-bg border border-surfaceHigh p-4 rounded-none">
            <h4 className={`font-anton text-base uppercase tracking-wider mb-2.5 ${palette.labelText}`}>
              SKILLS
            </h4>
            <ul className="flex flex-wrap gap-1.5">
              {member.skills.map((skill) => (
                <li
                  key={skill}
                  className={`font-oswald text-xs uppercase tracking-wider px-2 py-0.5 border rounded-none ${palette.chipClass}`}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        )}

        {((member.funFacts && member.funFacts.length > 0) || member.favouriteMeme) && (
          <section
            aria-label={`${member.name} fun facts and favourite meme`}
            className="bg-bg border border-surfaceHigh p-4 rounded-none space-y-3.5"
          >
            {member.funFacts && member.funFacts.length > 0 && (
              <div>
                <h4 className={`font-anton text-base uppercase tracking-wider mb-2 ${palette.labelText}`}>
                  FUN FACTS
                </h4>
                <ul className="space-y-1.5 font-oswald text-text/90 text-sm leading-snug">
                  {member.funFacts.map((fact) => (
                    <li key={fact} className="flex items-start gap-2.5">
                      <span
                        className={`w-1.5 h-1.5 mt-2 shrink-0 rounded-none ${palette.bulletBg}`}
                        aria-hidden="true"
                      />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {member.favouriteMeme && (
              <div className={member.funFacts && member.funFacts.length > 0 ? 'pt-3 border-t border-surfaceHigh' : ''}>
                <h4 className={`font-anton text-base uppercase tracking-wider mb-1.5 ${palette.labelText}`}>
                  FAVOURITE MEME — {member.favouriteMeme.name}
                </h4>
                <p className="font-oswald text-text/90 text-sm leading-relaxed">
                  {member.favouriteMeme.reason}
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </details>
  )
}

function TemplateTeamCard({
  member,
  index,
  isFirst,
  compact = false,
}: {
  member: TeamMember
  index: number
  isFirst: boolean
  compact?: boolean
}) {
  const palette = ACCENT_STYLES[member.accentColor]

  return (
    <motion.article
      id={member.id}
      aria-labelledby={`${member.id}-name`}
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: TEMPLATE_EASE,
      }}
      className={`group flex flex-col items-center gap-6 bg-surface border-2 ${palette.border} rounded-none ${
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      }`}
      style={{ boxShadow: `${compact ? '4px 4px' : '6px 6px'} 0px ${palette.shadowHex}` }}
    >
      <MemberPortraitFrame member={member} palette={palette} isFirst={isFirst} />

      <div className="w-full flex flex-col gap-4 items-center text-center">
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {member.started && (
              <span className="font-oswald text-[11px] uppercase tracking-[0.14em] px-2 py-0.5 border border-surfaceHigh bg-bg text-text/85 rounded-none">
                Since {member.started}
              </span>
            )}
            {member.cityCountry && (
              <span className="inline-flex items-center gap-1 font-oswald text-[11px] uppercase tracking-[0.14em] px-2 py-0.5 border border-surfaceHigh bg-bg text-text/85 rounded-none">
                <MapPin size={11} aria-hidden="true" />
                {member.cityCountry}
              </span>
            )}
            {!member.approved && import.meta.env.DEV && (
              <span className="font-oswald text-[11px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 border border-pink bg-bg text-pinkLight rounded-none">
                DEV ONLY
              </span>
            )}
          </div>

          <h3
            id={`${member.id}-name`}
            className={`${
              compact ? 'text-2xl' : 'text-2xl sm:text-3xl'
            } font-anton uppercase tracking-wide text-text leading-tight`}
          >
            {member.name}
          </h3>

          <p className={`font-oswald font-semibold text-sm uppercase tracking-wider ${palette.labelText}`}>
            {member.title}
          </p>

          <p className="font-oswald text-sm text-text/90 leading-snug max-w-sm mt-1">
            {member.oneLineRole}
          </p>
        </div>

        <MemberIconStrip member={member} palette={palette} />

        <p className="font-oswald text-sm text-text/85 leading-relaxed text-left border-t border-surfaceHigh pt-4 w-full">
          {member.shortBio}
        </p>

        <MemberDossierDetails member={member} palette={palette} />
      </div>
    </motion.article>
  )
}

export default function Team() {
  useScrollReveal()
  const { isHidden, isStuck } = useNavbarScroll()

  const visibleMembers = useMemo(() => getVisibleTeamMembers(), [])
  const founders = useMemo(
    () => visibleMembers.filter((member) => member.tier === 'founder'),
    [visibleMembers]
  )
  const coreAndContributors = useMemo(
    () => visibleMembers.filter((member) => member.tier !== 'founder'),
    [visibleMembers]
  )
  const originBeats = useMemo(
    () => getVisibleOriginBeats(visibleMembers),
    [visibleMembers]
  )
  const firstContributorIsFirstImage = founders.length === 0

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const pageTitle = 'Meet the Team — Meme Capsule'
    const pageDescription =
      'Meet the founders and team behind Meme Capsule, the hand-curated random meme discovery app on Android.'
    const canonicalHref = `${CONFIG.siteUrl}/team`

    document.title = pageTitle
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector)
      if (el) el.setAttribute('content', content)
    }
    setMeta('meta[name="description"]', pageDescription)
    setMeta('meta[property="og:title"]', pageTitle)
    setMeta('meta[property="og:description"]', pageDescription)
    setMeta('meta[property="og:url"]', canonicalHref)
    setMeta('meta[name="twitter:title"]', pageTitle)
    setMeta('meta[name="twitter:description"]', pageDescription)

    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalHref)

    const schemaPayload = buildTeamJsonLd(visibleMembers)
    const existingScript = document.getElementById('team-jsonld')
    if (schemaPayload && schemaPayload.length > 0) {
      const scriptEl =
        existingScript instanceof HTMLScriptElement
          ? existingScript
          : document.createElement('script')
      scriptEl.id = 'team-jsonld'
      scriptEl.type = 'application/ld+json'
      scriptEl.textContent = JSON.stringify(schemaPayload)
      if (!existingScript) {
        document.head.appendChild(scriptEl)
      }
    } else if (existingScript) {
      existingScript.remove()
    }

    return () => {
      const stale = document.getElementById('team-jsonld')
      if (stale) stale.remove()
    }
  }, [visibleMembers])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg flex flex-col relative">
        <CustomCursor />
        <GrainOverlay />
        <Vignette />

        <Navbar isHidden={isHidden} isStuck={isStuck} />

        <main id="main-content" role="main" className="flex-1 w-full">
          {/* ─── Centered Template Header ─── */}
          <section className="pt-28 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-16 bg-[#131313]">
            <div className="mx-auto max-w-7xl flex flex-col items-center">
              <div className="w-full sec-marker">
                <b className="!text-purpleLight">01</b> — THE PEOPLE<span className="rule"></span>
              </div>

              <motion.div
                initial={{ y: -24 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: TEMPLATE_EASE }}
                className="max-w-2xl mx-auto flex flex-col items-center justify-center text-center gap-4"
              >
                <span
                  className="inline-block px-3.5 py-1 border-2 border-purple bg-surface text-gold font-oswald text-xs font-bold uppercase tracking-[0.2em] rounded-none"
                  style={{ boxShadow: '3px 3px 0px #f4c300' }}
                >
                  Team
                </span>

                <h1
                  className="font-anton text-5xl sm:text-6xl md:text-7xl uppercase text-purple tracking-wide leading-none"
                  style={{ textShadow: '4px 4px 0px #f4c300' }}
                >
                  MEET THE TEAM
                </h1>

                <p className="font-oswald font-bold text-gold text-base sm:text-xl uppercase tracking-[0.16em]">
                  The Creative Minds Behind Meme Capsule
                </p>

                {import.meta.env.DEV && visibleMembers.some((m) => !m.approved) && (
                  <div
                    role="status"
                    className="mt-2 inline-block border-2 border-gold bg-surface px-4 py-2 font-oswald text-xs uppercase tracking-[0.16em] text-gold rounded-none"
                    style={{ boxShadow: '4px 4px 0px #9b30ff' }}
                  >
                    Dev Preview: showing unapproved member profiles (excluded from production builds)
                  </div>
                )}
              </motion.div>
            </div>
          </section>

          {/* ─── Founders & Co-Founders Portrait Grid ─── */}
          {founders.length > 0 && (
            <section
              aria-labelledby="founders-heading"
              className="py-8 sm:py-14 px-4 sm:px-6 lg:px-16 bg-[#131313]"
            >
              <div className="mx-auto max-w-7xl">
                <div className="flex items-center justify-center gap-3 mb-10">
                  <div className="w-10 h-10 bg-surface border-2 border-gold flex items-center justify-center text-gold shrink-0 rounded-none">
                    <Users size={20} strokeWidth={2.4} aria-hidden="true" />
                  </div>
                  <h2
                    id="founders-heading"
                    className="font-anton text-3xl sm:text-4xl text-text uppercase tracking-wide"
                  >
                    Founders &amp; Co-Founders
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                  {founders.map((member, index) => (
                    <TemplateTeamCard
                      key={member.id}
                      member={member}
                      index={index}
                      isFirst={index === 0}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ─── Core Team & Contributors Grid ─── */}
          {coreAndContributors.length > 0 && (
            <section
              aria-labelledby="contributors-heading"
              className="py-10 sm:py-16 px-4 sm:px-6 lg:px-16 bg-[#131313] border-t border-purple/20"
            >
              <div className="mx-auto max-w-7xl">
                <div className="flex items-center justify-center gap-3 mb-10">
                  <div className="w-10 h-10 bg-surface border-2 border-purple flex items-center justify-center text-purpleLight shrink-0 rounded-none">
                    <Sparkles size={20} strokeWidth={2.4} aria-hidden="true" />
                  </div>
                  <h2
                    id="contributors-heading"
                    className="font-anton text-3xl sm:text-4xl text-text uppercase tracking-wide"
                  >
                    Core Team &amp; Contributors
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
                  {coreAndContributors.map((member, index) => (
                    <TemplateTeamCard
                      key={member.id}
                      member={member}
                      index={index}
                      isFirst={firstContributorIsFirstImage && index === 0}
                      compact
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ─── Production Gate Placeholder (only when 0 approved profiles exist) ─── */}
          {visibleMembers.length === 0 && (
            <section aria-labelledby="directory-status-heading" className="py-12 sm:py-16 px-4 bg-[#131313]">
              <div className="max-w-3xl mx-auto">
                <div
                  className="border-2 border-purple bg-surface p-8 sm:p-10 rounded-none"
                  style={{ boxShadow: '6px 6px 0px #f4c300' }}
                >
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-purple/30">
                    <div className="w-11 h-11 bg-surfaceHigh border-2 border-purple flex items-center justify-center text-purpleLight rounded-none">
                      <Users size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-oswald text-xs font-semibold uppercase tracking-[0.2em] text-gold block">
                        TEAM DIRECTORY
                      </span>
                      <h2
                        id="directory-status-heading"
                        className="font-anton text-2xl sm:text-3xl text-text uppercase"
                      >
                        Team Profiles Coming Soon
                      </h2>
                    </div>
                  </div>

                  <p className="font-oswald text-text text-base sm:text-lg leading-relaxed">
                    Individual team member profiles, roles, and stories are currently being reviewed by each contributor prior to publication.
                  </p>

                  <div className="mt-6 pt-5 border-t border-surfaceHigh flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="font-oswald text-sm uppercase tracking-wider text-text/85">
                      Press, collaborations, or team enquiries:
                    </span>
                    <a
                      href={`mailto:${CONFIG.contactEmail}`}
                      className="neo-button-primary min-h-[44px] px-5 py-2.5 text-sm font-oswald uppercase tracking-wider inline-flex items-center justify-center gap-2"
                      data-cursor
                    >
                      <Mail size={16} aria-hidden="true" />
                      {CONFIG.contactEmail}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ─── How Meme Capsule Started ─── */}
          {originBeats.length > 0 && (
            <section
              aria-labelledby="origin-heading"
              className="py-12 sm:py-16 px-4 sm:px-6 lg:px-16 bg-[#131313] border-t border-purple/20"
            >
              <div className="mx-auto max-w-7xl">
                <div className="sec-marker">
                  <b className="!text-purpleLight">02</b> — ORIGIN STORY<span className="rule"></span>
                </div>

                <h2
                  id="origin-heading"
                  className="font-anton text-3xl sm:text-4xl text-gold uppercase tracking-wide mb-8 text-center"
                >
                  How Meme Capsule started
                </h2>

                <div
                  className={`grid grid-cols-1 gap-6 ${
                    originBeats.length === 4 || originBeats.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-3'
                  }`}
                >
                  {originBeats.map((beat, idx) => {
                    const accentKey: TeamAccentColor = (['gold', 'purple', 'pink'] as const)[idx % 3]
                    const palette = ACCENT_STYLES[accentKey]
                    return (
                      <div
                        key={beat.id}
                        className={`border-2 ${palette.border} bg-surface p-6 rounded-none flex flex-col`}
                        style={{ boxShadow: `4px 4px 0px ${palette.shadowHex}` }}
                      >
                        <span
                          className={`font-oswald text-xs font-bold uppercase tracking-[0.18em] mb-2 ${palette.labelText}`}
                        >
                          {beat.period}
                        </span>
                        <p className="font-anton text-xl sm:text-2xl text-text uppercase leading-snug mb-3">
                          {beat.heading}
                        </p>
                        <p className="font-oswald text-text/90 text-base leading-relaxed">
                          {beat.body}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )}

          {/* ─── Download CTA & Contact Link ─── */}
          <section
            aria-labelledby="get-app-heading"
            className="py-12 sm:py-16 px-4 bg-[#131313] border-t border-purple/20 text-center"
          >
            <div
              className="max-w-lg mx-auto border-2 border-purple bg-surface p-6 sm:p-10 rounded-none"
              style={{ boxShadow: '6px 6px 0px #f4c300' }}
            >
              <h2 id="get-app-heading" className="font-anton text-3xl sm:text-4xl text-text uppercase mb-2">
                Get the App
              </h2>
              <p className="font-oswald text-text/85 text-base mb-6 sm:mb-8">
                Free on Android. No account required.
              </p>
              <a
                href={CONFIG.getPlayStoreUrl('team_page')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInstallClick('team_page')}
                className="google-play-badge-btn inline-block"
                data-cursor
              >
                <img
                  src="/google-play-badge.svg"
                  alt="Get it on Google Play"
                  className="h-[58px] sm:h-[68px] w-auto mx-auto"
                  width="180"
                  height="53"
                  loading="lazy"
                  decoding="async"
                />
              </a>

              <div className="mt-8 pt-6 border-t border-purple/25">
                <p className="font-oswald text-sm text-text/85 mb-3">
                  Questions, press enquiries, or collaborations?
                </p>
                <a
                  href={`mailto:${CONFIG.contactEmail}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 font-oswald font-semibold text-base text-gold hover:text-purpleLight underline underline-offset-4 px-3 py-2 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]"
                  data-cursor
                >
                  <Mail size={16} aria-hidden="true" />
                  {CONFIG.contactEmail}
                </a>
              </div>
            </div>
          </section>

          {/* ─── Bottom Navigation ─── */}
          <section className="py-8 px-4 sm:px-6 lg:px-16 bg-[#131313] border-t border-purple/20">
            <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/about"
                className="min-h-[44px] inline-flex items-center gap-2 font-oswald font-semibold uppercase text-purpleLight hover:text-gold transition-colors tracking-wider text-sm sm:text-base focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]"
                data-cursor
              >
                <ArrowLeft size={18} aria-hidden="true" />
                BACK TO ABOUT
              </Link>
              <Link
                to="/"
                className="min-h-[44px] inline-flex items-center font-oswald font-semibold uppercase text-text/85 hover:text-gold transition-colors tracking-widest text-sm focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]"
                data-cursor
              >
                HOME →
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
