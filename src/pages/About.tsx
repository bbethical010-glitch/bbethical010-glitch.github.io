import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { CustomCursor } from '../components/CustomCursor'
import { GrainOverlay } from '../components/GrainOverlay'
import { Vignette } from '../components/Vignette'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavbarScroll } from '../hooks/useNavbarScroll'
import { CONFIG, trackInstallClick } from '../constants/config'
import { AboutOfficialChannels } from '../components/SocialConnect'

const QUICK_FACTS: { label: string; value: string; href?: string }[] = [
  { label: 'PLATFORM', value: 'Android' },
  { label: 'DEVELOPER', value: 'Team Meme_Capsule', href: '/team' },
  { label: 'VERSION', value: 'v3.8 (Build 30)' },
  { label: 'LAUNCHED', value: '2026' },
  { label: 'PRICE', value: 'Free' },
  { label: 'CATEGORY', value: 'Entertainment' },
]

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

        {/* ─── Section 1 — Page Header ─── */}
        <section className="pt-32 pb-12 px-4 bg-[#131313]">
          <div className="max-w-4xl mx-auto text-center">
            <h1
              className="font-anton text-5xl md:text-7xl uppercase text-purple"
              style={{
                textShadow: '4px 4px 0px #f4c300, -1px -1px 0px #f4c300, 1px -1px 0px #f4c300, -1px 1px 0px #f4c300, 1px 1px 0px #f4c300',
              }}
            >
              About Meme Capsule
            </h1>
            <h2 className="font-oswald font-bold text-gold text-lg uppercase tracking-wider mt-4">
              The Story. The App. The Chaos.
            </h2>
            <div className="border-b-2 border-gold mt-8" />
          </div>
        </section>

        {/* ─── Section 2 — What Is Meme Capsule (Entity Definition Block) ─── */}
        <section className="py-16 px-4 bg-[#131313]">
          <div className="max-w-[720px] mx-auto">
            <span className="font-oswald text-[11px] font-semibold uppercase tracking-[0.2em] text-muted block mb-6">
              WHAT IS MEME CAPSULE
            </span>
            <div className="font-oswald text-text text-base leading-relaxed space-y-6">
              <p>
                Meme Capsule is a free Android application available on the Google Play Store,
                developed by{' '}
                <Link to="/team" className="text-gold underline hover:text-purple transition-colors" data-cursor>
                  Team Meme_Capsule
                </Link>{' '}
                and launched in 2026. It delivers random memes to users with a single button press.
                The app has no social feed, no algorithm, and no content personalisation of any kind.
                Every meme in the collection is curated from internet culture and filtered to ensure
                it is appropriate for general audiences.
              </p>
              <p>
                Users can save memes to a personal Meme Vault or themed Mood Boards, react and
                share directly to WhatsApp, Instagram, Telegram, and Discord via a flush
                draggable Share Sheet Ribbon, and download favorites straight to their phone gallery.
                Powered by a 12-meme rolling FIFO prefetch engine, every drop arrives with zero
                loading pauses between stacks. The app also blends in a continuous stream of fresh
                internet culture, with automatic safety and spoiler filtering applied. Meme Capsule
                is free of charge and supported by infrequent advertisements.
              </p>
              <p>
                The app is available exclusively for Android devices via the Google Play Store. The
                official website is memecapsule.wtf.
              </p>
            </div>
          </div>
        </section>

        {/* ─── Section 3 — Quick Facts Grid ─── */}
        <section className="py-16 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {QUICK_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="border-2 border-purple bg-surface rounded-none p-4 text-center"
                  style={{ boxShadow: '4px 4px 0px #f4c300' }}
                >
                  <span className="font-oswald text-[10px] font-semibold uppercase tracking-[0.2em] text-muted block mb-2">
                    {fact.label}
                  </span>
                  {fact.href ? (
                    <Link
                      to={fact.href}
                      className="font-anton text-[22px] text-text block leading-tight hover:text-gold transition-colors underline decoration-gold/60 underline-offset-4"
                      data-cursor
                    >
                      {fact.value}
                    </Link>
                  ) : (
                    <span className="font-anton text-[22px] text-text block leading-tight">
                      {fact.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Section 4 — Official Channels ─── */}
        <section className="py-16 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-4xl mx-auto">
            <AboutOfficialChannels />
          </div>
        </section>

        {/* ─── Section 5 — Download CTA ─── */}
        <section className="py-16 px-4 bg-[#131313] border-t border-purple/20 text-center">
          <div className="max-w-md mx-auto">
            <h2 className="font-anton text-3xl text-text uppercase mb-2">Get the App</h2>
            <p className="font-oswald text-muted text-base mb-8">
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
                className="h-[64px] md:h-[72px] w-auto mx-auto"
                width="200"
                height="60"
              />
            </a>
          </div>
        </section>

        {/* ─── Section 6 — Back to Home ─── */}
        <section className="py-8 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/"
              className="font-oswald font-semibold uppercase text-purple hover:text-gold transition-colors inline-flex items-center gap-2 tracking-wider"
              data-cursor
            >
              <ArrowLeft size={18} />
              BACK TO HOME
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
