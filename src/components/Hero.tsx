import { Link } from 'react-router-dom'
import { Sparkles, ChevronDown } from 'lucide-react'
import { CONFIG, trackInstallClick } from '../constants/config'
// [DRAFT FEATURE] HeroPhoneMockup is preserved in codebase but deactivated from live hero.
// To reactivate, uncomment below:
// import { HeroPhoneMockup } from './HeroPhoneMockup'

export function Hero() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden bg-[#131313]"
      style={{
        backgroundImage: `linear-gradient(rgba(155, 48, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(155, 48, 255, 0.08) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }}
    >
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-90 origin-center font-anton text-[8vh] text-surfaceHigh opacity-50 whitespace-nowrap pointer-events-none select-none">
        MEME CAPSULE
      </div>

      <div className="flex flex-col items-center z-10 px-4 text-center max-w-4xl mx-auto w-full">
        {/* Play Store Tag */}
        <div 
          className="border border-gold text-gold text-xs uppercase tracking-widest py-1.5 px-4 rounded-full mb-6 font-oswald font-bold flex items-center gap-2 bg-surface/90 shadow-sm"
        >
          <Sparkles size={14} className="text-gold animate-pulse" />
          Now on Google Play
        </div>
        
        {/* App Logo (Critical LCP element: rendered immediately with explicit box & priority) */}
        <div className="mb-6 flex items-center justify-center">
          <div 
            className="relative w-28 h-28 md:w-36 md:h-36 aspect-square bg-surface border-4 border-purple p-2 flex items-center justify-center transform hover:rotate-3 hover:scale-105 transition-all duration-300 group cursor-pointer" 
            style={{ boxShadow: '8px 8px 0px #f4c300' }}
            data-cursor
            onClick={() => {
              trackInstallClick('hero_logo')
              window.open(CONFIG.getPlayStoreUrl('hero_logo'), '_blank')
            }}
          >
            <picture className="w-full h-full block">
              <source
                srcSet="/logo-288.avif 288w, /logo.avif 512w"
                sizes="(min-width: 768px) 144px, 112px"
                type="image/avif"
              />
              <source
                srcSet="/logo-288.webp 288w, /logo.webp 512w"
                sizes="(min-width: 768px) 144px, 112px"
                type="image/webp"
              />
              <img 
                src="/logo-288.webp" 
                alt="Meme Capsule Official Logo" 
                className="w-full h-full object-contain filter drop-shadow-md select-none pointer-events-none" 
                width="288"
                height="288"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
              />
            </picture>
            <div className="absolute -bottom-3 -right-3 bg-gold text-bg font-anton text-xs px-2.5 py-0.5 border-2 border-purple shadow-sm">
              OFFICIAL
            </div>
          </div>
        </div>
        
        {/* Main Logo / Title Headline (visible immediately on first paint) */}
        <h1 
          className="font-anton text-6xl sm:text-7xl md:text-8xl lg:text-9xl uppercase flex flex-col items-center leading-none tracking-tight select-none my-2"
        >
          <span className="text-text">
            MEME
          </span>
          <span 
            className="text-purple" 
            style={{ 
              textShadow: '4px 4px 0px #f4c300, -1px -1px 0px #f4c300, 1px -1px 0px #f4c300, -1px 1px 0px #f4c300, 1px 1px 0px #f4c300' 
            }}
          >
            CAPSULE
          </span>
        </h1>
        
        <h2 className="font-oswald text-gold text-xl md:text-2xl tracking-wide mt-6 font-semibold uppercase">
          One Tap. One Meme. Pure Chaos.
        </h2>
        
        <p className="font-oswald text-muted text-base md:text-lg max-w-[600px] mt-4">
          {CONFIG.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 mt-10 items-center justify-center">
          <a
            href={CONFIG.getPlayStoreUrl('hero_badge')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInstallClick('hero_badge')}
            className="google-play-badge-btn inline-block"
            data-cursor
          >
            <img src="/google-play-badge.svg" alt="Get it on Google Play" className="h-[64px] md:h-[72px] w-auto" width="180" height="53" decoding="async" />
          </a>
          <Link to="/live-drop" className="neo-button-secondary px-8 py-4 text-lg inline-block" data-cursor>
            See it in Action
          </Link>
        </div>

        {/* [DRAFT FEATURE] Flagship Phone Mockup (deactivated; see HeroPhoneMockup.tsx to reactivate):
        <div className="w-full mt-6" data-rv="up" style={{ transitionDelay: '480ms' }}>
          <HeroPhoneMockup />
        </div>
        */}
      </div>
      
      {/* Subtle Scroll Down Arrow */}
      <div 
        className="mt-12 text-gold/80 hover:text-gold cursor-pointer transition-colors animate-bounce flex items-center justify-center" 
        onClick={() => handleScroll('features')}
        data-cursor
        aria-label="Scroll to features"
      >
        <ChevronDown size={36} strokeWidth={2.5} />
      </div>
    </section>
  )
}
