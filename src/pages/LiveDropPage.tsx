import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Download,
  Heart,
  Layers,
  LayoutGrid,
  Lock,
  Share2,
  Sliders,
  Sparkles,
  Zap,
} from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { CustomCursor } from '../components/CustomCursor'
import { GrainOverlay } from '../components/GrainOverlay'
import { Vignette } from '../components/Vignette'
import { DemoAppShell, type DemoUsageStats } from '../components/demo/DemoAppShell'
import { DEMO_LIMITS } from '../constants/demoConfig'
import { CONFIG, trackInstallClick } from '../constants/config'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavbarScroll } from '../hooks/useNavbarScroll'

const INITIAL_STATS: DemoUsageStats = {
  dropsUsed: 0,
  dropsLimit: DEMO_LIMITS.maxDrops,
  bonusUsed: false,
  vaultCount: 0,
  boardsCount: 1,
  downloadsUsed: 0,
  likedCount: 0,
}

const DEMO_CONTROLS = [
  {
    icon: Zap,
    title: 'HIT ME + BONUS DROP',
    description:
      'Tap HIT ME to uncork fresh memes. Trigger +2 BONUS DROP once per session for extra chaos, or preview TRIPLE lock.',
    accent: 'text-gold border-gold',
  },
  {
    icon: Heart,
    title: 'SWIPE, DOUBLE-TAP & 12 REACTIONS',
    description:
      'Drag cards or press ← / → to cycle drops. Double-tap any meme for a custom stamp, or open LIKE for all 12 app reactions.',
    accent: 'text-pinkLight border-pink',
  },
  {
    icon: Bookmark,
    title: 'VAULT & MOOD BOARDS',
    description:
      'Save up to 5 drops in your Meme Vault with search + lightbox preview, and organize favorites across 2 custom Mood Boards.',
    accent: 'text-purpleLight border-purple',
  },
  {
    icon: Share2,
    title: 'SHARE, DOWNLOAD & SETTINGS',
    description:
      'Open MORE (⋮) to share links, export up to 2 demo downloads, or report content. Switch FX & membership previews in Settings.',
    accent: 'text-gold border-gold',
  },
] as const

const COMPARISON_ROWS = [
  {
    feature: 'Daily Meme Drops',
    demo: `${DEMO_LIMITS.maxDrops} Drops (+${DEMO_LIMITS.bonusDropsReward} Bonus)`,
    android: 'Unlimited + Triple Drop Mode',
  },
  {
    feature: 'Meme Vault Storage',
    demo: `${DEMO_LIMITS.maxVaultSaves} Session Saves`,
    android: 'Unlimited Local Vault & Filters',
  },
  {
    feature: 'Mood Boards',
    demo: `${DEMO_LIMITS.maxMoodBoards} Custom Boards`,
    android: 'Unlimited Boards & Pinning',
  },
  {
    feature: 'Gallery Downloads',
    demo: `${DEMO_LIMITS.maxDownloads} Demo Exports`,
    android: 'Unlimited High-Res Downloads',
  },
  {
    feature: 'Themes, FX & Packs',
    demo: 'Interactive UI Preview',
    android: 'GoldVault, CyberCore & 15+ FxPacks',
  },
] as const

export default function LiveDropPage() {
  useScrollReveal()
  const { isHidden, isStuck } = useNavbarScroll()
  const [stats, setStats] = useState<DemoUsageStats>(INITIAL_STATS)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const dropsRemaining = Math.max(0, stats.dropsLimit - stats.dropsUsed)

  return (
    <div className="min-h-screen bg-bg flex flex-col relative overflow-x-clip">
      <CustomCursor />
      <GrainOverlay />
      <Vignette />

      <Navbar isHidden={isHidden} isStuck={isStuck} />

      <main id="main-content" role="main" className="flex-1 w-full">
        {/* ─── Compact Header ─── */}
        <section className="pt-28 sm:pt-32 pb-6 sm:pb-8 px-4 bg-[#131313]">
          <div className="max-w-7xl mx-auto">
            <div className="sec-marker" data-rv="fade">
              <b>LIVE</b> — INTERACTIVE SANDBOX <span className="rule"></span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mt-3">
              <div>
                <h1
                  className="font-anton text-4xl sm:text-6xl lg:text-7xl uppercase text-purple leading-none"
                  style={{
                    textShadow:
                      '4px 4px 0px #f4c300, -1px -1px 0px #f4c300, 1px -1px 0px #f4c300, -1px 1px 0px #f4c300, 1px 1px 0px #f4c300',
                  }}
                >
                  Live Meme Drop
                </h1>
                <p className="font-oswald text-muted text-base sm:text-lg max-w-2xl mt-3 leading-relaxed">
                  Test-drive the real Meme Capsule experience right in your browser: Hit Me capsule drops, 12 reactions, Vault saves, Mood Boards, and app settings — capped with demo limits.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={CONFIG.getPlayStoreUrl('live_drop_header')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInstallClick('live_drop_header')}
                  className="neo-button-primary px-5 py-3 text-sm sm:text-base inline-flex items-center gap-2"
                  data-cursor
                >
                  <Sparkles size={16} />
                  GET UNLIMITED APP
                </a>
                <Link
                  to="/how-it-works"
                  className="bg-surface border-2 border-purple text-text hover:border-gold hover:text-gold px-4 py-3 font-oswald font-bold text-sm uppercase tracking-wider transition-colors"
                  data-cursor
                >
                  HOW IT WORKS
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Live Quota Telemetry HUD + Interactive App Workspace ─── */}
        <section className="pb-16 px-4 bg-[#131313]">
          <div className="max-w-7xl mx-auto">
            {/* Live Usage Quotas Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
              <div className="bg-[#1c1b1b] border-2 border-purple p-3.5 shadow-[4px_4px_0px_#f4c300]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-oswald text-[11px] uppercase tracking-widest text-muted">
                    DROPS LEFT
                  </span>
                  <span
                    className={`font-oswald text-[10px] font-bold uppercase px-1.5 py-0.5 border ${
                      stats.bonusUsed
                        ? 'border-gold text-gold bg-bg'
                        : 'border-purple text-purpleLight bg-bg'
                    }`}
                  >
                    {stats.bonusUsed ? '+2 BONUS ACTIVE' : '+2 BONUS READY'}
                  </span>
                </div>
                <div className="font-anton text-2xl sm:text-3xl text-gold leading-none">
                  {dropsRemaining}{' '}
                  <span className="text-muted text-base sm:text-lg">/ {stats.dropsLimit}</span>
                </div>
              </div>

              <div className="bg-[#1c1b1b] border-2 border-purple p-3.5 shadow-[4px_4px_0px_#9b30ff]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-oswald text-[11px] uppercase tracking-widest text-muted">
                    VAULT SAVES
                  </span>
                  <Bookmark size={14} className="text-gold" />
                </div>
                <div className="font-anton text-2xl sm:text-3xl text-text leading-none">
                  {stats.vaultCount}{' '}
                  <span className="text-muted text-base sm:text-lg">
                    / {DEMO_LIMITS.maxVaultSaves}
                  </span>
                </div>
              </div>

              <div className="bg-[#1c1b1b] border-2 border-purple p-3.5 shadow-[4px_4px_0px_#dd0061]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-oswald text-[11px] uppercase tracking-widest text-muted">
                    MOOD BOARDS
                  </span>
                  <LayoutGrid size={14} className="text-purpleLight" />
                </div>
                <div className="font-anton text-2xl sm:text-3xl text-text leading-none">
                  {stats.boardsCount}{' '}
                  <span className="text-muted text-base sm:text-lg">
                    / {DEMO_LIMITS.maxMoodBoards}
                  </span>
                </div>
              </div>

              <div className="bg-[#1c1b1b] border-2 border-purple p-3.5 shadow-[4px_4px_0px_#f4c300]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-oswald text-[11px] uppercase tracking-widest text-muted">
                    DOWNLOADS
                  </span>
                  <Download size={14} className="text-pinkLight" />
                </div>
                <div className="font-anton text-2xl sm:text-3xl text-text leading-none">
                  {stats.downloadsUsed}{' '}
                  <span className="text-muted text-base sm:text-lg">
                    / {DEMO_LIMITS.maxDownloads}
                  </span>
                </div>
              </div>
            </div>

            {/* 2-Column Main Stage: Interactive App Demo + Controls & Full App Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left / Top Interactive App Viewport */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <DemoAppShell onStatsChange={setStats} />

                <div className="w-full max-w-[460px] mt-4 bg-[#1c1b1b] border-2 border-purple/50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-oswald uppercase tracking-wider">
                  <span className="text-muted">
                    SWIPE CARD • DOUBLE-TAP • USE <span className="text-gold">← / →</span> KEYS
                  </span>
                  <span className="text-pinkLight font-bold">
                    LIKES GIVEN: {stats.likedCount}
                  </span>
                </div>
              </div>

              {/* Right / Bottom Guide + Comparison Card */}
              <div className="lg:col-span-6 space-y-6">
                {/* Interactive Guide */}
                <div
                  className="bg-[#1c1b1b] border-2 border-purple p-5 sm:p-6"
                  style={{ boxShadow: '6px 6px 0px #9b30ff' }}
                >
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-purple/30">
                    <div>
                      <span className="font-oswald text-xs font-bold uppercase tracking-[0.2em] text-gold block">
                        SANDBOX GUIDE
                      </span>
                      <h2 className="font-anton text-2xl sm:text-3xl text-text uppercase">
                        EVERY APP TOOL, RIGHT HERE
                      </h2>
                    </div>
                    <Sliders size={22} className="text-purpleLight shrink-0" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {DEMO_CONTROLS.map((item) => {
                      const IconComponent = item.icon
                      return (
                        <div
                          key={item.title}
                          className="bg-[#131313] border border-purple/40 p-4 flex flex-col gap-2"
                        >
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`w-8 h-8 border-2 flex items-center justify-center shrink-0 bg-[#1c1b1b] ${item.accent}`}
                            >
                              <IconComponent size={16} />
                            </div>
                            <h3 className="font-anton text-base text-text uppercase leading-tight">
                              {item.title}
                            </h3>
                          </div>
                          <p className="font-oswald text-xs sm:text-sm text-muted leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Web Demo vs Android Comparison */}
                <div
                  className="bg-[#1c1b1b] border-2 border-gold p-5 sm:p-6"
                  style={{ boxShadow: '6px 6px 0px #f4c300' }}
                >
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-gold/30">
                    <div>
                      <span className="font-oswald text-xs font-bold uppercase tracking-[0.2em] text-pinkLight block">
                        FULL ANDROID RELEASE · v3.8
                      </span>
                      <h2 className="font-anton text-2xl sm:text-3xl text-gold uppercase">
                        DEMO SANDBOX VS. FULL APP
                      </h2>
                    </div>
                    <Layers size={22} className="text-gold shrink-0" />
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-purple/40 font-anton text-xs sm:text-sm uppercase tracking-wider">
                          <th className="py-2 pr-3 text-muted">FEATURE</th>
                          <th className="py-2 px-3 text-purpleLight">WEB DEMO</th>
                          <th className="py-2 pl-3 text-gold">ANDROID APP</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-purple/20 font-oswald text-xs sm:text-sm">
                        {COMPARISON_ROWS.map((row) => (
                          <tr key={row.feature}>
                            <td className="py-2.5 pr-3 text-text font-semibold uppercase">
                              {row.feature}
                            </td>
                            <td className="py-2.5 px-3 text-muted">
                              <span className="inline-flex items-center gap-1.5">
                                <Lock size={12} className="text-pinkLight shrink-0" />
                                {row.demo}
                              </span>
                            </td>
                            <td className="py-2.5 pl-3 text-text">
                              <span className="inline-flex items-center gap-1.5">
                                <Check size={13} className="text-gold shrink-0" />
                                {row.android}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-6 pt-5 border-t border-gold/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <span className="font-anton text-lg text-text uppercase block">
                        READY FOR UNLIMITED DROPS?
                      </span>
                      <span className="font-oswald text-xs sm:text-sm text-muted">
                        Free on Android. Zero login walls. Offline Vault included.
                      </span>
                    </div>
                    <a
                      href={CONFIG.getPlayStoreUrl('live_drop_comparison')}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackInstallClick('live_drop_comparison')}
                      className="inline-block shrink-0 transform hover:scale-[1.03] transition-transform duration-200"
                      data-cursor
                    >
                      <img
                        src="/google-play-badge.svg"
                        alt="Get it on Google Play"
                        className="h-[52px] w-auto"
                        width="175"
                        height="52"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Bottom Navigation Bar ─── */}
        <section className="py-8 px-4 bg-[#131313] border-t border-purple/20">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="font-oswald font-semibold uppercase text-purple hover:text-gold transition-colors inline-flex items-center gap-2 tracking-wider"
              data-cursor
            >
              <ArrowLeft size={18} />
              BACK TO HOME
            </Link>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/how-it-works"
                className="font-oswald font-semibold uppercase text-muted hover:text-gold transition-colors inline-flex items-center gap-1.5 tracking-wider text-sm"
                data-cursor
              >
                HOW IT WORKS
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/about"
                className="font-oswald font-semibold uppercase text-muted hover:text-gold transition-colors inline-flex items-center gap-1.5 tracking-wider text-sm"
                data-cursor
              >
                ABOUT THE APP
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
