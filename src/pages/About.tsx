import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Flame, Terminal, Zap } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { CustomCursor } from '../components/CustomCursor'
import { GrainOverlay } from '../components/GrainOverlay'
import { Vignette } from '../components/Vignette'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavbarScroll } from '../hooks/useNavbarScroll'
import { CONFIG, trackInstallClick } from '../constants/config'
import { AboutOfficialChannels } from '../components/SocialConnect'

interface QuickFact {
  label: string
  value: string
  href?: string
  accent: 'purple' | 'gold' | 'pink'
}

const QUICK_FACTS: QuickFact[] = [
  { label: 'PLATFORM', value: 'Android', accent: 'gold' },
  { label: 'DEVELOPER', value: 'Team Meme_Capsule', href: '/team', accent: 'purple' },
  { label: 'VERSION', value: 'v3.8 (Build 30)', accent: 'pink' },
  { label: 'LAUNCHED', value: '2026', accent: 'purple' },
  { label: 'PRICE', value: 'Free', accent: 'pink' },
  { label: 'CATEGORY', value: 'Entertainment', accent: 'gold' },
]

const FACT_STYLES: Record<QuickFact['accent'], { border: string; shadow: string; label: string }> = {
  gold: {
    border: 'border-gold/80',
    shadow: '4px 4px 0px #f4c300',
    label: 'text-gold',
  },
  purple: {
    border: 'border-purple',
    shadow: '4px 4px 0px #9b30ff',
    label: 'text-purpleLight',
  },
  pink: {
    border: 'border-pink/80',
    shadow: '4px 4px 0px #dd0061',
    label: 'text-pinkLight',
  },
}

export default function About() {
  useScrollReveal()
  const { isHidden, isStuck } = useNavbarScroll()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-bg flex flex-col relative">
      <CustomCursor />
      <GrainOverlay />
      <Vignette />
      <Navbar isHidden={isHidden} isStuck={isStuck} />
      <main id="main-content" role="main" className="flex-1 w-full">

        {/* ─── Section 1 — Hero Page Header ─── */}
        <section className="pt-24 sm:pt-32 pb-10 sm:pb-14 px-4 bg-[#131313]">
          <div className="max-w-5xl mx-auto">
            <div className="sec-marker">
              <b>01</b> — ABOUT MEME CAPSULE<span className="rule"></span>
            </div>

            <div className="text-center max-w-3xl mx-auto">
              <h1
                className="font-anton text-5xl sm:text-6xl md:text-7xl uppercase text-purple tracking-wide"
                style={{
                  textShadow:
                    '4px 4px 0px #f4c300, -1px -1px 0px #f4c300, 1px -1px 0px #f4c300, -1px 1px 0px #f4c300, 1px 1px 0px #f4c300',
                }}
              >
                About Us
              </h1>
              <h2 className="font-oswald font-bold text-gold text-base sm:text-xl md:text-2xl uppercase tracking-[0.18em] mt-4">
                The Chaos. The App. The Tale.
              </h2>
            </div>

            <div className="h-1 w-full bg-gradient-to-r from-purple via-gold to-pink mt-8 sm:mt-10" />
          </div>
        </section>

        {/* ─── Section 2 — Origin Story & Core Loop ─── */}
        <section className="py-10 sm:py-16 px-4 bg-[#131313]">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

              {/* Left Column — WTF IS Meme Capsule? (Origin Story) */}
              <div
                className="lg:col-span-7 border-2 border-purple bg-surface p-6 sm:p-8 flex flex-col justify-between"
                style={{ boxShadow: '6px 6px 0px #9b30ff' }}
              >
                <div>
                  <div className="inline-block bg-purple text-white font-anton text-xl sm:text-2xl tracking-wide px-3.5 py-1 border-2 border-black shadow-[3px_3px_0px_#f4c300] mb-6">
                    WTF IS Meme Capsule?
                  </div>

                  <div className="font-oswald text-text text-base sm:text-lg leading-relaxed space-y-5">
                    <p className="text-lg sm:text-xl font-medium text-text leading-snug">
                      It started with three Musketeers:{' '}
                      <Link
                        to="/team"
                        className="text-gold hover:text-purpleLight transition-colors underline decoration-gold/70 underline-offset-4"
                        data-cursor
                      >
                        Pratham, Faraz &amp; Anmol
                      </Link>{' '}
                      (us!).
                      <br />
                      <span className="text-muted text-base sm:text-lg font-normal block mt-2">
                        We were way too deep into the meme culture. We spent an unreasonable amount
                        of time watching, making, and sharing memes (nothing to be ashamed of).
                      </span>
                    </p>

                    <div className="border-l-4 border-pink bg-bg/60 pl-4 pr-3 py-3.5">
                      <p className="text-text/95">
                        We found the current memescape to be algorithmic, AI-driven treadmill. So we
                        decided to save the world by bringing back{' '}
                        <span className="text-gold font-semibold">
                          Classic Internet Essentials: Chaos, Randomness &amp; Communities.
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-purple/30">
                  <p className="font-anton text-xl sm:text-2xl text-gold uppercase tracking-wide">
                    And that&rsquo;s why we built Meme Capsule.
                  </p>
                </div>
              </div>

              {/* Right Column — How the App Works in Practice */}
              <div
                className="lg:col-span-5 border-2 border-gold bg-surface p-6 sm:p-8 flex flex-col justify-between"
                style={{ boxShadow: '6px 6px 0px #f4c300' }}
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-5">
                    <div className="w-9 h-9 bg-surfaceHigh border-2 border-gold flex items-center justify-center text-gold shrink-0">
                      <Zap size={18} strokeWidth={2.5} />
                    </div>
                    <h3 className="font-anton text-xl sm:text-2xl text-text uppercase leading-tight">
                      At its heart, Meme Capsule is a meme discovery application.
                    </h3>
                  </div>

                  <p className="font-oswald text-muted text-base sm:text-[17px] leading-relaxed mb-6">
                    Open it, press the button, and discover something from our growing collection of
                    handpicked memes. Find something you like? Keep it in your{' '}
                    <span className="text-text font-medium">Meme Vault</span>. Want to organise your
                    favourites? Make <span className="text-text font-medium">Mood Boards</span>.
                    Found something that perfectly describes your friend&apos;s current situation?{' '}
                    <span className="text-text font-medium">Share it with them.</span>
                  </p>
                </div>

                <div className="space-y-3 pt-5 border-t border-gold/25 font-oswald">
                  <div className="inline-block bg-surfaceHigh border border-gold/50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                    Simple enough.
                  </div>
                  <p className="text-base sm:text-lg text-pinkLight font-medium">
                    But we&apos;re not particularly interested in stopping there.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ─── Section 3 — Vision Manifesto (THERE'S MORE TO THIS THAN MEMES.) ─── */}
        <section className="py-12 sm:py-16 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-5xl mx-auto">
            <div className="sec-marker">
              <b>02</b> — THE BIGGER PICTURE<span className="rule"></span>
            </div>

            <div
              className="border-2 border-pink bg-surface p-6 sm:p-10"
              style={{ boxShadow: '6px 6px 0px #dd0061' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <div className="w-11 h-11 bg-surfaceHigh border-2 border-pink flex items-center justify-center text-pink shrink-0">
                  <Flame size={22} strokeWidth={2.4} />
                </div>
                <h2 className="font-anton text-2xl sm:text-4xl text-gold uppercase tracking-wide leading-tight">
                  THERE&apos;S MORE TO THIS THAN MEMES.
                </h2>
              </div>

              <p className="font-oswald text-lg sm:text-xl text-purpleLight font-medium leading-relaxed mb-6">
                Behind every meme is a little piece of internet culture. Sometimes there&apos;s a
                whole rabbit hole.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 font-oswald text-base sm:text-lg text-text leading-relaxed mb-6">
                <div className="bg-bg/70 border-l-4 border-purple p-4 sm:p-5">
                  <p>
                    We want Meme Capsule to grow into a place where people don&apos;t just consume
                    memes, but discover, collect, share, participate and find rabbit holes behind
                    memes.
                  </p>
                </div>
                <div className="bg-bg/70 border-l-4 border-gold p-4 sm:p-5">
                  <p>
                    A place with its own identity, its own collections and, eventually, its own
                    community.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-purple/25">
                <p className="font-anton text-xl sm:text-2xl text-text uppercase tracking-wide">
                  That&apos;s the bigger picture.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Section 4 — Wrap-up & Information for NERDS ─── */}
        <section className="py-12 sm:py-16 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-5xl mx-auto">
            <div className="sec-marker">
              <b>03</b> — QUICK SPECS<span className="rule"></span>
            </div>

            {/* THAT'S ABOUT IT. FOR NOW. Summary Banner */}
            <div
              className="border-2 border-purple/80 bg-surfaceHigh/40 p-5 sm:p-8 mb-10 sm:mb-12"
              style={{ boxShadow: '4px 4px 0px #9b30ff' }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
                <div className="md:col-span-5">
                  <h2 className="font-anton text-2xl sm:text-3xl text-gold uppercase tracking-wide leading-tight">
                    THAT&apos;S ABOUT IT. FOR NOW.
                  </h2>
                </div>
                <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 font-oswald text-sm sm:text-base text-text">
                  <div className="bg-surface border border-purple/40 p-3.5">
                    <p>Meme Capsule is free of charge and supported by infrequent advertisements.</p>
                  </div>
                  <div className="bg-surface border border-gold/40 p-3.5">
                    <p>The app is available exclusively for Android devices.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Information for NERDS: Spec Grid */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-surface border-2 border-purple flex items-center justify-center text-gold shrink-0">
                <Terminal size={18} strokeWidth={2.4} />
              </div>
              <p className="font-anton text-2xl sm:text-3xl text-text tracking-wide">
                Information for <span className="text-purple">NERDS:</span>
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {QUICK_FACTS.map((fact) => {
                const style = FACT_STYLES[fact.accent]
                return (
                  <div
                    key={fact.label}
                    className={`border-2 ${style.border} bg-surface rounded-none p-4 sm:p-5 text-center flex flex-col justify-center transition-transform hover:-translate-y-0.5`}
                    style={{ boxShadow: style.shadow }}
                  >
                    <span
                      className={`font-oswald text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] ${style.label} block mb-2`}
                    >
                      {fact.label}
                    </span>
                    {fact.href ? (
                      <Link
                        to={fact.href}
                        className="font-anton text-lg sm:text-[22px] text-text block leading-tight break-words hover:text-gold transition-colors underline decoration-gold/70 underline-offset-4"
                        data-cursor
                      >
                        {fact.value}
                      </Link>
                    ) : (
                      <span className="font-anton text-lg sm:text-[22px] text-text block leading-tight break-words">
                        {fact.value}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ─── Section 5 — Official Channels ─── */}
        <section className="py-12 sm:py-16 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-5xl mx-auto">
            <div className="sec-marker">
              <b>04</b> — OFFICIAL CHANNELS<span className="rule"></span>
            </div>
            <AboutOfficialChannels />
          </div>
        </section>

        {/* ─── Section 6 — Download CTA ─── */}
        <section className="py-12 sm:py-16 px-4 bg-[#131313] border-t border-purple/20 text-center">
          <div
            className="max-w-lg mx-auto border-2 border-purple bg-surface p-6 sm:p-10"
            style={{ boxShadow: '6px 6px 0px #f4c300' }}
          >
            <h2 className="font-anton text-3xl sm:text-4xl text-text uppercase mb-2">Get the App</h2>
            <p className="font-oswald text-muted text-sm sm:text-base mb-6 sm:mb-8">
              Free on Android. No account required.
            </p>
            <a
              href={CONFIG.getPlayStoreUrl('about_page')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInstallClick('about_page')}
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
          </div>
        </section>

        {/* ─── Section 7 — Bottom Navigation ─── */}
        <section className="py-8 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="font-oswald font-semibold uppercase text-purple hover:text-gold transition-colors inline-flex items-center gap-2 tracking-wider text-sm sm:text-base"
              data-cursor
            >
              <ArrowLeft size={18} />
              BACK TO HOME
            </Link>
            <Link
              to="/team"
              className="font-oswald font-semibold uppercase text-muted hover:text-gold transition-colors inline-flex items-center gap-2 tracking-wider text-sm sm:text-base"
              data-cursor
            >
              MEET THE TEAM
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
