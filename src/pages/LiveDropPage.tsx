import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { CustomCursor } from '../components/CustomCursor'
import { GrainOverlay } from '../components/GrainOverlay'
import { Vignette } from '../components/Vignette'
import { DemoAppShell } from '../components/demo/DemoAppShell'
import { CONFIG, trackInstallClick } from '../constants/config'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavbarScroll } from '../hooks/useNavbarScroll'

export default function LiveDropPage() {
  useScrollReveal()
  const { isHidden, isStuck } = useNavbarScroll()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-bg flex flex-col relative overflow-x-clip">
      <CustomCursor />
      <GrainOverlay />
      <Vignette />

      <Navbar isHidden={isHidden} isStuck={isStuck} />

      <main id="main-content" role="main" className="flex-1 w-full">
        {/* ─── Minimal Page Header ─── */}
        <section className="pt-28 sm:pt-32 pb-6 px-4 bg-[#131313] text-center">
          <div className="max-w-3xl mx-auto">
            <h1
              className="font-anton text-4xl sm:text-6xl uppercase text-purple leading-none"
              style={{
                textShadow:
                  '4px 4px 0px #f4c300, -1px -1px 0px #f4c300, 1px -1px 0px #f4c300, -1px 1px 0px #f4c300, 1px 1px 0px #f4c300',
              }}
            >
              Live Meme Drop
            </h1>
            <p className="font-oswald text-muted text-sm sm:text-base uppercase tracking-wider mt-3">
              Tap HIT ME to dispense memes. Swipe, react, vault, and test the app.
            </p>
          </div>
        </section>

        {/* ─── Centered Interactive App Demo ─── */}
        <section className="pb-14 px-4 bg-[#131313]">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <DemoAppShell />
          </div>
        </section>

        {/* ─── Full App CTA ─── */}
        <section className="py-12 px-4 bg-[#131313] border-t border-purple/20 text-center">
          <div className="max-w-md mx-auto">
            <h2 className="font-anton text-2xl sm:text-3xl text-text uppercase mb-2">
              Want Unlimited Drops?
            </h2>
            <p className="font-oswald text-muted text-sm sm:text-base mb-6">
              Get the full Android app for unlimited drops, offline Vault, and custom Mood Boards.
            </p>
            <a
              href={CONFIG.getPlayStoreUrl('live_drop_page')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInstallClick('live_drop_page')}
              className="inline-block transform hover:scale-[1.03] transition-transform duration-300"
              data-cursor
            >
              <img
                src="/google-play-badge.svg"
                alt="Get it on Google Play"
                className="h-[60px] sm:h-[68px] w-auto mx-auto"
                width="180"
                height="53"
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>
        </section>

        {/* ─── Back to Home ─── */}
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
