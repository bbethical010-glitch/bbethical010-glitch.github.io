import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { FAQ } from '../components/FAQ'
import { Footer } from '../components/Footer'
import { CustomCursor } from '../components/CustomCursor'
import { GrainOverlay } from '../components/GrainOverlay'
import { Vignette } from '../components/Vignette'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavbarScroll } from '../hooks/useNavbarScroll'
import { CONFIG, trackInstallClick } from '../constants/config'

const EXPLORE_LINKS = [
  {
    title: 'How It Works',
    desc: 'Zero-algorithm delivery and the 12-meme rolling prefetch engine.',
    to: '/how-it-works/',
  },
  {
    title: 'Live Meme Drop',
    desc: 'Try random drops, reactions, and Meme Vault right in your browser.',
    to: '/live-drop/',
  },
  {
    title: 'Content Guidelines',
    desc: 'NSFW filtering, moderation standards, and DMCA policy.',
    to: '/guidelines/',
  },
  {
    title: 'Privacy Policy',
    desc: 'In-app data erasure, analytics, and DPDP compliance details.',
    to: '/privacy/',
  },
  {
    title: 'About Meme Capsule',
    desc: 'The origin story, quick specs, and official verified channels.',
    to: '/about/',
  },
  {
    title: 'Meet the Team',
    desc: 'The independent creators building Meme Capsule.',
    to: '/team/',
  },
]

export default function FAQPage() {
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
        {/* ─── Page Header ─── */}
        <section className="pt-32 pb-12 px-4 bg-[#131313]">
          <div className="max-w-4xl mx-auto text-center">
            <h1
              className="font-anton text-5xl md:text-7xl uppercase text-purple"
              style={{
                textShadow:
                  '4px 4px 0px #f4c300, -1px -1px 0px #f4c300, 1px -1px 0px #f4c300, -1px 1px 0px #f4c300, 1px 1px 0px #f4c300',
              }}
            >
              Frequently Asked Questions
            </h1>
            <p className="font-oswald font-bold text-gold text-lg uppercase tracking-wider mt-4">
              Everything You Need to Know About Meme Capsule.
            </p>
            <p className="font-oswald text-muted text-base max-w-2xl mx-auto mt-3">
              Clear answers on Android compatibility, offline Meme Vault storage, sharing, safety filtering, and local data erasure.
            </p>
            <div className="border-b-2 border-gold mt-8" />
          </div>
        </section>

        {/* ─── Full FAQ Accordion List ─── */}
        <FAQ />

        {/* ─── Explore Related Pages ─── */}
        <section className="py-14 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-4xl mx-auto">
            <div className="sec-marker">
              <b>02</b> — EXPLORE MORE<span className="rule"></span>
            </div>
            <h2 className="font-anton text-3xl text-text uppercase mb-6">
              More About Meme Capsule
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXPLORE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group border-2 border-purple/60 bg-surface p-4 hover:border-gold transition-colors flex flex-col justify-between"
                  data-cursor
                >
                  <div>
                    <h3 className="font-anton text-lg text-gold uppercase group-hover:text-purpleLight transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-oswald text-sm text-muted mt-1.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 font-oswald text-xs uppercase tracking-widest text-purpleLight group-hover:text-gold transition-colors">
                    Open
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Download CTA ─── */}
        <section className="py-16 px-4 bg-[#131313] border-t border-purple/20 text-center">
          <div className="max-w-md mx-auto">
            <h2 className="font-anton text-3xl text-text uppercase mb-2">Get the App</h2>
            <p className="font-oswald text-muted text-base mb-8">
              Free on Android. No account required.
            </p>
            <a
              href={CONFIG.getPlayStoreUrl('faq_page')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInstallClick('faq_page')}
              className="inline-block transform hover:scale-[1.03] transition-transform duration-300"
              data-cursor
            >
              <img
                src="/google-play-badge.svg"
                alt="Get it on Google Play"
                className="h-[64px] md:h-[72px] w-auto mx-auto"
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
