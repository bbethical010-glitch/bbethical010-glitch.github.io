import { useState, useRef, type MouseEvent, useEffect } from 'react'
import { X, ZoomIn, ChevronRight, ChevronLeft } from 'lucide-react'

interface ScreenshotItem {
  id: number
  title: string
  subtitle: string
  url: string
  webpUrl: string
  webpCardUrl: string
  avifUrl: string
  avifCardUrl: string
}

const SCREENSHOTS: ScreenshotItem[] = [
  { 
    id: 1, 
    title: 'Home Screen', 
    subtitle: 'Take The Risk • One Tap Drop', 
    url: '/screenshots/page_02_home.jpg', 
    webpUrl: '/screenshots/page_02_home.webp',
    webpCardUrl: '/screenshots/page_02_home-560.webp',
    avifUrl: '/screenshots/page_02_home.avif',
    avifCardUrl: '/screenshots/page_02_home-560.avif',
  },
  { 
    id: 2, 
    title: 'Meme Loaded', 
    subtitle: 'Default Drop View', 
    url: '/screenshots/page_04_default.jpg', 
    webpUrl: '/screenshots/page_04_default.webp',
    webpCardUrl: '/screenshots/page_04_default-560.webp',
    avifUrl: '/screenshots/page_04_default.avif',
    avifCardUrl: '/screenshots/page_04_default-560.avif',
  },
  { 
    id: 3, 
    title: 'Share Meme', 
    subtitle: 'Multi-App Quick Share Sheet', 
    url: '/screenshots/page_08_share.jpg', 
    webpUrl: '/screenshots/page_08_share.webp',
    webpCardUrl: '/screenshots/page_08_share-560.webp',
    avifUrl: '/screenshots/page_08_share.avif',
    avifCardUrl: '/screenshots/page_08_share-560.avif',
  },
  { 
    id: 4, 
    title: 'Pin to Mood Board', 
    subtitle: 'One-Tap Custom Board Pinning', 
    url: '/screenshots/page_11_pin_sheet.jpg', 
    webpUrl: '/screenshots/page_11_pin_sheet.webp',
    webpCardUrl: '/screenshots/page_11_pin_sheet-560.webp',
    avifUrl: '/screenshots/page_11_pin_sheet.avif',
    avifCardUrl: '/screenshots/page_11_pin_sheet-560.avif',
  },
  { 
    id: 5, 
    title: 'Meme Vault', 
    subtitle: 'Phone Gallery Grid & Filters', 
    url: '/screenshots/page_09_vault_tab.jpg', 
    webpUrl: '/screenshots/page_09_vault_tab.webp',
    webpCardUrl: '/screenshots/page_09_vault_tab-560.webp',
    avifUrl: '/screenshots/page_09_vault_tab.avif',
    avifCardUrl: '/screenshots/page_09_vault_tab-560.avif',
  },
  { 
    id: 6, 
    title: 'Vault Gallery Viewer', 
    subtitle: 'Swipe Pager & Filmstrip', 
    url: '/screenshots/page_12_vault_preview.jpg', 
    webpUrl: '/screenshots/page_12_vault_preview.webp',
    webpCardUrl: '/screenshots/page_12_vault_preview-560.webp',
    avifUrl: '/screenshots/page_12_vault_preview.avif',
    avifCardUrl: '/screenshots/page_12_vault_preview-560.avif',
  },
  { 
    id: 7, 
    title: 'Mood Boards', 
    subtitle: 'Personal Archive & Pinboards', 
    url: '/screenshots/page_10_moodboards.jpg', 
    webpUrl: '/screenshots/page_10_moodboards.webp',
    webpCardUrl: '/screenshots/page_10_moodboards-560.webp',
    avifUrl: '/screenshots/page_10_moodboards.avif',
    avifCardUrl: '/screenshots/page_10_moodboards-560.avif',
  },
]

function PhoneMockup({ item, onClick, delay }: { item: ScreenshotItem, onClick: (item: ScreenshotItem) => void, delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    // Calculate rotation between -12 and 12 degrees for realistic tilt
    const rotateX = ((y - centerY) / centerY) * -12
    const rotateY = ((x - centerX) / centerX) * 12
    
    ref.current.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.05, 1.05, 1.05)`
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    if (ref.current) {
      ref.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    }
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  return (
    <div 
      className="flex-none cursor-pointer p-4 group"
      style={{ scrollSnapAlign: 'center', transitionDelay: `${delay}ms` }}
      data-rv="up"
      onClick={() => onClick(item)}
    >
      {/* 3D Container */}
      <div 
        className="relative perspective-1200"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
      >
        {/* Realistic Android Phone Frame */}
        <div 
          ref={ref}
          className="relative w-[240px] md:w-[280px] rounded-[2.5rem] border-[10px] border-[#18181b] bg-[#09090b] transition-transform duration-150 ease-out preserve-3d"
          style={{ 
            boxShadow: isHovered 
              ? '25px 25px 0px -10px #f4c300, 0 0 0 2px rgba(155,48,255,0.8)' // Neo-brutalist harsh shadow on hover
              : '10px 10px 30px -10px rgba(0,0,0,0.8)' 
          }}
        >
          {/* Phone Screen */}
          <div className="w-full bg-[#131313] relative rounded-[1.75rem] overflow-hidden flex flex-col">
            {/* Top Camera Punch-hole Bezel Strip */}
            <div className="w-full h-6 bg-[#131313] flex items-center justify-center shrink-0 z-20">
              <div className="w-3.5 h-3.5 bg-[#09090b] rounded-full border border-[#27272a] shadow-inner flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#18181b] rounded-full"></div>
              </div>
            </div>

            <div className="w-full aspect-[1080/2220] bg-[#1c1b1b] relative overflow-hidden">
              <picture>
                <source
                  srcSet={`${item.avifCardUrl} 560w, ${item.avifUrl} 1080w`}
                  sizes="(min-width: 768px) 280px, 240px"
                  type="image/avif"
                />
                <source
                  srcSet={`${item.webpCardUrl} 560w, ${item.webpUrl} 1080w`}
                  sizes="(min-width: 768px) 280px, 240px"
                  type="image/webp"
                />
                <img 
                  src={item.webpCardUrl} 
                  alt={`${item.title} — Meme Capsule Android App Screenshot`} 
                  className="w-full h-full object-cover select-none pointer-events-none"
                  loading="lazy"
                  decoding="async"
                  width="560"
                  height="1152"
                />
              </picture>
              
              {/* Hover Action Overlay */}
              <div 
                className={`absolute inset-0 bg-purple/30 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
              >
                <div className="bg-gold text-bg p-4 rounded-none border-2 border-purple shadow-[4px_4px_0px_#dd0061] transform transition-transform duration-300 translate-z-10 group-hover:scale-110">
                  <ZoomIn size={28} strokeWidth={2.5} />
                </div>
              </div>
            </div>
          </div>

          {/* Hardware Buttons */}
          {/* Power Button */}
          <div className="absolute -right-[13px] top-[120px] w-[3px] h-[45px] bg-[#18181b] rounded-r-md border-r border-t border-b border-[#27272a]"></div>
          {/* Volume Buttons */}
          <div className="absolute -left-[13px] top-[100px] w-[3px] h-[80px] bg-[#18181b] rounded-l-md border-l border-t border-b border-[#27272a]"></div>
        </div>
      </div>
      
      {/* Title Below Phone */}
      <div className="mt-8 text-center transition-transform duration-300 group-hover:translate-y-2">
        <span className="font-anton font-bold text-xl text-text uppercase tracking-widest group-hover:text-gold transition-colors block">
          {item.title}
        </span>
        <span className="font-mono text-xs text-muted uppercase mt-1 tracking-wider block">
          {item.subtitle}
        </span>
      </div>
    </div>
  )
}

export function Screenshots() {
  const [selectedItem, setSelectedItem] = useState<ScreenshotItem | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)

  // Prevent scrolling on body when lightbox is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedItem])

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -320, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 320, behavior: 'smooth' })
    }
  }

  const currentIndex = selectedItem ? SCREENSHOTS.findIndex(s => s.id === selectedItem.id) : -1

  const showPrev = (e?: MouseEvent) => {
    e?.stopPropagation()
    if (currentIndex > 0) {
      setSelectedItem(SCREENSHOTS[currentIndex - 1])
    } else {
      setSelectedItem(SCREENSHOTS[SCREENSHOTS.length - 1])
    }
  }

  const showNext = (e?: MouseEvent) => {
    e?.stopPropagation()
    if (currentIndex < SCREENSHOTS.length - 1) {
      setSelectedItem(SCREENSHOTS[currentIndex + 1])
    } else {
      setSelectedItem(SCREENSHOTS[0])
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null)
      if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          setSelectedItem(SCREENSHOTS[currentIndex - 1])
        } else {
          setSelectedItem(SCREENSHOTS[SCREENSHOTS.length - 1])
        }
      }
      if (e.key === 'ArrowRight') {
        if (currentIndex < SCREENSHOTS.length - 1) {
          setSelectedItem(SCREENSHOTS[currentIndex + 1])
        } else {
          setSelectedItem(SCREENSHOTS[0])
        }
      }
    }

    if (selectedItem) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedItem, currentIndex])

  return (
    <>
      <section id="screenshots" className="py-24 px-0 border-t border-purple/20 bg-bg overflow-hidden relative">
        <div className="px-4 max-w-7xl mx-auto mb-16 text-center">
          <div className="sec-marker justify-center" data-rv="fade">
            <span className="rule max-w-[100px]"></span>
            <b>03</b> — WHAT IT LOOKS LIKE
            <span className="rule max-w-[100px]"></span>
          </div>
          <h2 className="font-anton text-5xl md:text-6xl text-text uppercase mt-4" data-rv="up">Explore the App</h2>
          <p className="font-mono text-xs md:text-sm text-muted uppercase tracking-widest mt-3" data-rv="fade">
            Peek-a-boo!
          </p>
        </div>
        
        {/* Carousel Container */}
        <div className="relative max-w-[1400px] mx-auto">
          {/* Scroll Controls (Desktop) */}
          <button 
            onClick={scrollLeft}
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-surface border-2 border-purple p-3 text-gold hover:text-white hover:bg-purple transition-colors shadow-[4px_4px_0px_#dd0061]"
            aria-label="Scroll left"
            data-cursor
          >
            <ChevronLeft size={32} />
          </button>
          
          <button 
            onClick={scrollRight}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-surface border-2 border-purple p-3 text-gold hover:text-white hover:bg-purple transition-colors shadow-[4px_4px_0px_#dd0061]"
            aria-label="Scroll right"
            data-cursor
          >
            <ChevronRight size={32} />
          </button>

          <div 
            ref={carouselRef}
            className="flex overflow-x-auto gap-8 px-8 md:px-24 pb-16 pt-8 scrollbar-hide" 
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {SCREENSHOTS.map((item, idx) => (
              <PhoneMockup 
                key={item.id} 
                item={item} 
                onClick={setSelectedItem} 
                delay={idx * 100} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          onClick={() => setSelectedItem(null)}
          style={{ animation: 'fadeIn 0.3s ease-out' }}
        >
          {/* Close Button */}
          <button 
            className="absolute top-6 right-6 sm:top-10 sm:right-10 text-gold hover:text-white bg-surface border-2 border-purple p-2 shadow-[4px_4px_0px_#dd0061] transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-none z-20"
            aria-label="Close screenshot preview"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedItem(null)
            }}
            data-cursor
          >
            <X size={32} strokeWidth={3} />
          </button>

          {/* Navigation Arrows in Lightbox */}
          <button
            className="hidden sm:flex absolute left-4 sm:left-10 top-1/2 -translate-y-1/2 text-gold hover:text-white bg-surface border-2 border-purple p-3 shadow-[4px_4px_0px_#dd0061] transition-transform hover:scale-110 z-20"
            aria-label="Previous screenshot"
            onClick={showPrev}
            data-cursor
          >
            <ChevronLeft size={32} />
          </button>

          <button
            className="hidden sm:flex absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 text-gold hover:text-white bg-surface border-2 border-purple p-3 shadow-[4px_4px_0px_#dd0061] transition-transform hover:scale-110 z-20"
            aria-label="Next screenshot"
            onClick={showNext}
            data-cursor
          >
            <ChevronRight size={32} />
          </button>

          {/* Large Image Container */}
          <div 
            className="relative h-full max-h-[90vh] aspect-[1080/2220] rounded-[2rem] border-[6px] border-purple overflow-hidden shadow-[0_0_80px_rgba(155,48,255,0.4)]"
            onClick={(e) => e.stopPropagation()} // Prevent close when clicking image
          >
            <picture>
              <source srcSet={selectedItem.avifUrl} type="image/avif" />
              <source srcSet={selectedItem.webpUrl} type="image/webp" />
              <img 
                src={selectedItem.url} 
                alt={`${selectedItem.title} — Meme Capsule Android App Screenshot`} 
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                width="1080"
                height="2220"
              />
            </picture>
            {/* Title Bar at bottom */}
            <div className="absolute bottom-0 left-0 right-0 bg-[#131313]/90 backdrop-blur-md p-6 border-t-[3px] border-purple text-center">
              <span className="font-anton text-2xl sm:text-3xl text-gold uppercase tracking-widest block">{selectedItem.title}</span>
              <span className="font-mono text-xs sm:text-sm text-text/80 uppercase mt-1 tracking-wider block">{selectedItem.subtitle}</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
