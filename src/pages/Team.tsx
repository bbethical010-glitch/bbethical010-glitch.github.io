import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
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

function XIcon({ size = 18 }: { size?: number }) {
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

function LinkedInIcon({ size = 18 }: { size?: number }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function GitHubIcon({ size = 18 }: { size?: number }) {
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

function InstagramIcon({ size = 18 }: { size?: number }) {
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

  if (socialLinks.linkedin) {
    entries.push({
      key: 'linkedin',
      label: 'LinkedIn',
      url: socialLinks.linkedin,
      renderIcon: () => <LinkedInIcon size={18} />,
    })
  }
  if (socialLinks.github) {
    entries.push({
      key: 'github',
      label: 'GitHub',
      url: socialLinks.github,
      renderIcon: () => <GitHubIcon size={18} />,
    })
  }
  if (socialLinks.instagram) {
    entries.push({
      key: 'instagram',
      label: 'Instagram',
      url: socialLinks.instagram,
      renderIcon: () => <InstagramIcon size={18} />,
    })
  }
  if (socialLinks.x) {
    entries.push({
      key: 'x',
      label: 'X',
      url: socialLinks.x,
      renderIcon: () => <XIcon size={18} />,
    })
  }
  if (socialLinks.website) {
    entries.push({
      key: 'website',
      label: 'Portfolio',
      url: socialLinks.website,
      renderIcon: () => <Globe size={18} strokeWidth={2.2} aria-hidden="true" />,
    })
  }
  if (socialLinks.other) {
    entries.push({
      key: 'other',
      label: 'Website',
      url: socialLinks.other,
      renderIcon: () => <ExternalLink size={18} strokeWidth={2.2} aria-hidden="true" />,
    })
  }

  return entries
}

function MemberAvatar({
  member,
  palette,
  isFirst,
  compact = false,
}: {
  member: TeamMember
  palette: AccentPalette
  isFirst: boolean
  compact?: boolean
}) {
  const sizeClass = compact ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-36 h-36 sm:w-44 sm:h-44'
  const initialsTextClass = compact ? 'text-3xl sm:text-4xl' : 'text-5xl sm:text-6xl'

  if (member.photo) {
    return (
      <div
        className={`${sizeClass} shrink-0 rounded-none border-2 border-black bg-surfaceHigh overflow-hidden`}
        style={{ boxShadow: `4px 4px 0px ${palette.shadowHex}` }}
      >
        <img
          src={member.photo.webp800}
          srcSet={`${member.photo.webp400} 400w, ${member.photo.webp800} 800w`}
          sizes={compact ? '112px' : '(max-width: 640px) 144px, 176px'}
          alt={`Portrait of ${member.name}, ${member.title} at Meme Capsule`}
          width={800}
          height={800}
          loading={isFirst ? undefined : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover rounded-none block"
        />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={`Initials avatar for ${member.name}, ${member.title} at Meme Capsule`}
      className={`${sizeClass} shrink-0 rounded-none border-2 border-black ${palette.avatarBg} flex items-center justify-center select-none`}
      style={{ boxShadow: '4px 4px 0px #000000' }}
    >
      <span className={`font-anton ${initialsTextClass} tracking-wider uppercase`}>
        {member.initials}
      </span>
    </div>
  )
}

function MemberLinksBar({
  member,
  palette,
}: {
  member: TeamMember
  palette: AccentPalette
}) {
  const socialEntries = getMemberSocialEntries(member)
  const contactAddress = member.email || CONFIG.contactEmail
  const contactHref = `mailto:${contactAddress}`

  return (
    <div className="pt-5 mt-6 border-t border-surfaceHigh flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {socialEntries.map((entry) => (
          <a
            key={entry.key}
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on ${entry.label}`}
            title={entry.label}
            className={`min-w-[44px] min-h-[44px] px-3 inline-flex items-center justify-center gap-2 bg-bg border-2 ${palette.border} text-text hover:text-gold rounded-none transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:transform-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]`}
            style={{ boxShadow: `3px 3px 0px ${palette.shadowHex}` }}
            data-cursor
          >
            {entry.renderIcon()}
            <span className="font-oswald text-xs uppercase tracking-wider font-semibold">
              {entry.label}
            </span>
          </a>
        ))}
      </div>

      <a
        href={contactHref}
        aria-label={`Email ${member.name} at ${contactAddress}`}
        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 bg-surfaceHigh border-2 border-black text-text hover:text-gold rounded-none font-oswald text-sm tracking-wide transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:transform-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold focus-visible:outline-offset-[3px]"
        style={{ boxShadow: `3px 3px 0px ${palette.shadowHex}` }}
        data-cursor
      >
        <Mail size={16} strokeWidth={2.2} aria-hidden="true" />
        <span>{contactAddress}</span>
      </a>
    </div>
  )
}

function FounderProfileCard({
  member,
  isFirst,
}: {
  member: TeamMember
  isFirst: boolean
}) {
  const palette = ACCENT_STYLES[member.accentColor]
  const storyParagraphs = member.longStory.split('\n\n').filter(Boolean)

  return (
    <article
      id={member.id}
      aria-labelledby={`${member.id}-name`}
      className={`border-2 ${palette.border} bg-surface rounded-none p-6 sm:p-8 lg:p-10`}
      style={{ boxShadow: `6px 6px 0px ${palette.shadowHex}` }}
    >
      {/* Card Header: Photo/Avatar + Identity */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start pb-6 border-b border-surfaceHigh">
        <MemberAvatar member={member} palette={palette} isFirst={isFirst} />

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span
              className={`inline-block font-oswald text-xs font-bold uppercase tracking-[0.18em] px-2.5 py-1 border-2 rounded-none ${palette.badgeClass}`}
              style={{ boxShadow: '2px 2px 0px #000000' }}
            >
              {member.status}
            </span>

            {member.started && (
              <span className="inline-block font-oswald text-xs uppercase tracking-[0.14em] px-2.5 py-1 border border-surfaceHigh bg-bg text-text/90 rounded-none">
                Since {member.started}
              </span>
            )}

            {member.cityCountry && (
              <span className="inline-flex items-center gap-1.5 font-oswald text-xs uppercase tracking-[0.14em] px-2.5 py-1 border border-surfaceHigh bg-bg text-text/90 rounded-none">
                <MapPin size={13} aria-hidden="true" />
                {member.cityCountry}
              </span>
            )}

            {!member.approved && import.meta.env.DEV && (
              <span className="inline-block font-oswald text-xs font-bold uppercase tracking-[0.14em] px-2.5 py-1 border-2 border-pink bg-bg text-pinkLight rounded-none">
                DEV ONLY · UNAPPROVED
              </span>
            )}
          </div>

          <h3
            id={`${member.id}-name`}
            className="font-anton text-3xl sm:text-4xl md:text-5xl text-text uppercase tracking-wide leading-none"
          >
            {member.name}
          </h3>

          <p className={`font-oswald font-semibold text-base sm:text-lg uppercase tracking-wider mt-2 ${palette.labelText}`}>
            {member.title}
          </p>

          <p className="font-oswald text-text text-base sm:text-lg leading-snug mt-3">
            {member.oneLineRole}
          </p>

          <p className="font-oswald text-text/90 text-base leading-relaxed mt-4">
            {member.shortBio}
          </p>
        </div>
      </div>

      {/* Optional Verbatim Quote */}
      {member.quote && (
        <blockquote
          className={`mt-6 border-l-4 ${palette.leftBar} bg-bg p-4 sm:p-5 rounded-none`}
        >
          <div className="flex items-start gap-3">
            <Quote size={20} className={`${palette.labelText} shrink-0 mt-1`} aria-hidden="true" />
            <p className="font-oswald text-text text-base sm:text-lg italic leading-relaxed">
              {member.quote.startsWith('“') ? (
                member.quote
              ) : (
                <>
                  &ldquo;{member.quote}&rdquo;
                </>
              )}
            </p>
          </div>
        </blockquote>
      )}

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* Left Column: What I Do + What I've Built + Background */}
        <div className="lg:col-span-6 space-y-6">
          {member.responsibilities.length > 0 && (
            <section aria-label={`What ${member.name} does`} className="bg-bg border border-surfaceHigh p-5 rounded-none">
              <h4 className={`font-anton text-lg uppercase tracking-wider mb-3 ${palette.labelText}`}>
                WHAT I DO
              </h4>
              <ul className="space-y-2.5 font-oswald text-text/95 text-base leading-snug">
                {member.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className={`w-2 h-2 mt-2 shrink-0 rounded-none ${palette.bulletBg}`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {member.built && (
            <section aria-label={`What ${member.name} has built`} className="bg-bg border border-surfaceHigh p-5 rounded-none">
              <h4 className={`font-anton text-lg uppercase tracking-wider mb-3 ${palette.labelText}`}>
                WHAT I&apos;VE BUILT
              </h4>
              <p className="font-oswald text-text/90 text-base leading-relaxed">
                {member.built}
              </p>
            </section>
          )}

          {member.background && member.background.length > 0 && (
            <section aria-label={`${member.name} background`} className="bg-bg border border-surfaceHigh p-5 rounded-none">
              <h4 className={`font-anton text-lg uppercase tracking-wider mb-4 ${palette.labelText}`}>
                BACKGROUND
              </h4>
              <ol className={`space-y-4 border-l-2 ${palette.leftBar} pl-4`}>
                {member.background.map((entry) => (
                  <li key={`${entry.period}-${entry.title}`} className="relative">
                    <span
                      className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 border border-black rounded-none ${palette.bulletBg}`}
                      aria-hidden="true"
                    />
                    <span className={`font-oswald text-xs uppercase tracking-[0.16em] font-semibold block ${palette.labelText}`}>
                      {entry.period}
                    </span>
                    <p className="font-oswald text-text font-semibold text-base mt-0.5">
                      {entry.title}
                    </p>
                    {entry.detail && (
                      <p className="font-oswald text-text/85 text-sm leading-relaxed mt-1">
                        {entry.detail}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        {/* Right Column: Longer Story + Skills + Fun Facts & Favourite Meme */}
        <div className="lg:col-span-6 space-y-6">
          {storyParagraphs.length > 0 && (
            <section aria-label={`${member.name} story`} className="bg-bg border border-surfaceHigh p-5 rounded-none">
              <h4 className={`font-anton text-lg uppercase tracking-wider mb-3 ${palette.labelText}`}>
                THE STORY
              </h4>
              <div className="space-y-3 font-oswald text-text/90 text-base leading-relaxed">
                {storyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          )}

          {member.skills.length > 0 && (
            <section aria-label={`${member.name} skills`} className="bg-bg border border-surfaceHigh p-5 rounded-none">
              <h4 className={`font-anton text-lg uppercase tracking-wider mb-3 ${palette.labelText}`}>
                SKILLS
              </h4>
              <ul className="flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <li
                    key={skill}
                    className={`font-oswald text-xs sm:text-sm uppercase tracking-wider px-2.5 py-1 border rounded-none ${palette.chipClass}`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {((member.funFacts && member.funFacts.length > 0) || member.favouriteMeme) && (
            <section aria-label={`${member.name} fun facts and favourite meme`} className="bg-bg border border-surfaceHigh p-5 rounded-none space-y-4">
              {member.funFacts && member.funFacts.length > 0 && (
                <div>
                  <h4 className={`font-anton text-lg uppercase tracking-wider mb-3 ${palette.labelText}`}>
                    FUN FACTS
                  </h4>
                  <ul className="space-y-2 font-oswald text-text/90 text-base leading-snug">
                    {member.funFacts.map((fact) => (
                      <li key={fact} className="flex items-start gap-3">
                        <span
                          className={`w-2 h-2 mt-2 shrink-0 rounded-none ${palette.bulletBg}`}
                          aria-hidden="true"
                        />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {member.favouriteMeme && (
                <div className={member.funFacts && member.funFacts.length > 0 ? 'pt-4 border-t border-surfaceHigh' : ''}>
                  <h4 className={`font-anton text-lg uppercase tracking-wider mb-2 ${palette.labelText}`}>
                    FAVOURITE MEME — {member.favouriteMeme.name}
                  </h4>
                  <p className="font-oswald text-text/90 text-base leading-relaxed">
                    {member.favouriteMeme.reason}
                  </p>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Links & Contact Footer */}
      <MemberLinksBar member={member} palette={palette} />
    </article>
  )
}

function ContributorCard({
  member,
  isFirst,
}: {
  member: TeamMember
  isFirst: boolean
}) {
  const palette = ACCENT_STYLES[member.accentColor]

  return (
    <article
      id={member.id}
      aria-labelledby={`${member.id}-name`}
      className={`border-2 ${palette.border} bg-surface rounded-none p-5 sm:p-6 flex flex-col justify-between`}
      style={{ boxShadow: `4px 4px 0px ${palette.shadowHex}` }}
    >
      <div>
        <div className="flex items-start gap-4 pb-4 border-b border-surfaceHigh">
          <MemberAvatar member={member} palette={palette} isFirst={isFirst} compact />
          <div className="min-w-0 flex-1">
            <span
              className={`inline-block font-oswald text-[11px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 border rounded-none mb-2 ${palette.badgeClass}`}
            >
              {member.status}
            </span>
            <h3
              id={`${member.id}-name`}
              className="font-anton text-2xl text-text uppercase tracking-wide leading-tight"
            >
              {member.name}
            </h3>
            <p className={`font-oswald font-semibold text-sm uppercase tracking-wider mt-1 ${palette.labelText}`}>
              {member.title}
            </p>
            {member.cityCountry && (
              <p className="font-oswald text-xs text-text/80 uppercase tracking-wider mt-1 inline-flex items-center gap-1">
                <MapPin size={12} aria-hidden="true" />
                {member.cityCountry}
              </p>
            )}
          </div>
        </div>

        <p className="font-oswald text-text text-sm sm:text-base leading-snug mt-4">
          {member.oneLineRole}
        </p>

        <p className="font-oswald text-text/90 text-sm leading-relaxed mt-3">
          {member.shortBio}
        </p>

        {member.quote && (
          <blockquote className={`mt-4 border-l-4 ${palette.leftBar} bg-bg p-3 rounded-none`}>
            <p className="font-oswald text-text text-sm italic leading-relaxed">
              {member.quote.startsWith('“') ? (
                member.quote
              ) : (
                <>
                  &ldquo;{member.quote}&rdquo;
                </>
              )}
            </p>
          </blockquote>
        )}

        {member.responsibilities.length > 0 && (
          <div className="mt-4">
            <h4 className={`font-anton text-sm uppercase tracking-wider mb-2 ${palette.labelText}`}>
              WHAT I DO
            </h4>
            <ul className="space-y-1.5 font-oswald text-text/90 text-sm">
              {member.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className={`w-1.5 h-1.5 mt-2 shrink-0 rounded-none ${palette.bulletBg}`} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {member.built && (
          <div className="mt-4">
            <h4 className={`font-anton text-sm uppercase tracking-wider mb-1.5 ${palette.labelText}`}>
              WHAT I&apos;VE BUILT
            </h4>
            <p className="font-oswald text-text/90 text-sm leading-relaxed">{member.built}</p>
          </div>
        )}

        {member.background && member.background.length > 0 && (
          <div className="mt-4">
            <h4 className={`font-anton text-sm uppercase tracking-wider mb-2 ${palette.labelText}`}>
              BACKGROUND
            </h4>
            <ul className={`space-y-2 border-l-2 ${palette.leftBar} pl-3 font-oswald text-sm`}>
              {member.background.map((entry) => (
                <li key={`${entry.period}-${entry.title}`}>
                  <span className={`text-xs uppercase tracking-wider block ${palette.labelText}`}>
                    {entry.period}
                  </span>
                  <span className="text-text font-medium">{entry.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {member.skills.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 mt-4">
            {member.skills.map((skill) => (
              <li
                key={skill}
                className={`font-oswald text-xs uppercase tracking-wider px-2 py-0.5 border rounded-none ${palette.chipClass}`}
              >
                {skill}
              </li>
            ))}
          </ul>
        )}

        {member.funFacts && member.funFacts.length > 0 && (
          <div className="mt-4">
            <h4 className={`font-anton text-sm uppercase tracking-wider mb-1.5 ${palette.labelText}`}>
              FUN FACTS
            </h4>
            <ul className="space-y-1 font-oswald text-text/85 text-sm">
              {member.funFacts.map((fact) => (
                <li key={fact}>• {fact}</li>
              ))}
            </ul>
          </div>
        )}

        {member.favouriteMeme && (
          <div className="mt-4">
            <h4 className={`font-anton text-sm uppercase tracking-wider mb-1 ${palette.labelText}`}>
              FAVOURITE MEME — {member.favouriteMeme.name}
            </h4>
            <p className="font-oswald text-text/85 text-sm leading-relaxed">
              {member.favouriteMeme.reason}
            </p>
          </div>
        )}
      </div>

      <MemberLinksBar member={member} palette={palette} />
    </article>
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
    <div className="min-h-screen bg-bg flex flex-col relative">
      <CustomCursor />
      <GrainOverlay />
      <Vignette />

      <Navbar isHidden={isHidden} isStuck={isStuck} />

      <main id="main-content" role="main" className="flex-1 w-full">
        {/* ─── Hero Page Header ─── */}
        <section className="pt-24 sm:pt-32 pb-10 sm:pb-14 px-4 bg-[#131313]">
          <div className="max-w-5xl mx-auto">
            <div className="sec-marker">
              <b className="!text-purpleLight">01</b> — THE PEOPLE<span className="rule"></span>
            </div>

            <div className="text-center max-w-3xl mx-auto">
              <h1
                className="font-anton text-5xl sm:text-6xl md:text-7xl uppercase text-purple tracking-wide"
                style={{
                  textShadow: '4px 4px 0px #f4c300',
                }}
              >
                MEET THE TEAM
              </h1>
              <p className="font-oswald font-bold text-gold text-base sm:text-xl md:text-2xl uppercase tracking-[0.18em] mt-4">
                The People Behind Meme Capsule
              </p>

              {import.meta.env.DEV && visibleMembers.some((m) => !m.approved) && (
                <div
                  role="status"
                  className="mt-6 inline-block border-2 border-gold bg-surface px-4 py-2 font-oswald text-xs uppercase tracking-[0.16em] text-gold rounded-none"
                  style={{ boxShadow: '4px 4px 0px #9b30ff' }}
                >
                  Dev Preview: showing unapproved member profiles (excluded from production builds)
                </div>
              )}
            </div>

            <div className="h-1 w-full bg-gradient-to-r from-purple via-gold to-pink mt-8 sm:mt-10" />
          </div>
        </section>

        {/* ─── Founders & Co-Founders Section ─── */}
        {founders.length > 0 && (
          <section aria-labelledby="founders-heading" className="py-10 sm:py-14 px-4 bg-[#131313]">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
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

              <div className="space-y-8">
                {founders.map((member, index) => (
                  <FounderProfileCard
                    key={member.id}
                    member={member}
                    isFirst={index === 0}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ─── Core Team & Contributors Section ─── */}
        {coreAndContributors.length > 0 && (
          <section
            aria-labelledby="contributors-heading"
            className="py-10 sm:py-14 px-4 bg-[#131313] border-t border-purple/20"
          >
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {coreAndContributors.map((member, index) => (
                  <ContributorCard
                    key={member.id}
                    member={member}
                    isFirst={firstContributorIsFirstImage && index === 0}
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
            className="py-12 sm:py-16 px-4 bg-[#131313] border-t border-purple/20"
          >
            <div className="max-w-5xl mx-auto">
              <div className="sec-marker">
                <b className="!text-purpleLight">02</b> — ORIGIN STORY<span className="rule"></span>
              </div>

              <h2
                id="origin-heading"
                className="font-anton text-3xl sm:text-4xl text-gold uppercase tracking-wide mb-8"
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
                width="200"
                height="60"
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
        <section className="py-8 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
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
  )
}
