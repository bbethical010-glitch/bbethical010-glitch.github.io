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
    title: 'One Tap. One Meme.',
    subtitle: 'Skip the scroll and get quick laughs',
    url: '/screenshots/01-one-tap-one-meme.jpg',
    webpUrl: '/screenshots/01-one-tap-one-meme.webp',
    webpCardUrl: '/screenshots/01-one-tap-one-meme-560.webp',
    avifUrl: '/screenshots/01-one-tap-one-meme.avif',
    avifCardUrl: '/screenshots/01-one-tap-one-meme-560.avif',
  },
  {
    id: 2,
    title: 'Tap for a Drop',
    subtitle: 'Hit the button for a fresh surprise',
    url: '/screenshots/02-tap-for-a-drop.jpg',
    webpUrl: '/screenshots/02-tap-for-a-drop.webp',
    webpCardUrl: '/screenshots/02-tap-for-a-drop-560.webp',
    avifUrl: '/screenshots/02-tap-for-a-drop.avif',
    avifCardUrl: '/screenshots/02-tap-for-a-drop-560.avif',
  },
  {
    id: 3,
    title: 'React Your Way',
    subtitle: 'Hold like to pick a reaction',
    url: '/screenshots/03-react-your-way.jpg',
    webpUrl: '/screenshots/03-react-your-way.webp',
    webpCardUrl: '/screenshots/03-react-your-way-560.webp',
    avifUrl: '/screenshots/03-react-your-way.avif',
    avifCardUrl: '/screenshots/03-react-your-way-560.avif',
  },
  {
    id: 4,
    title: 'Save Your Favorites',
    subtitle: 'Keep every favorite meme in one place',
    url: '/screenshots/04-save-your-favorites.jpg',
    webpUrl: '/screenshots/04-save-your-favorites.webp',
    webpCardUrl: '/screenshots/04-save-your-favorites-560.webp',
    avifUrl: '/screenshots/04-save-your-favorites.avif',
    avifCardUrl: '/screenshots/04-save-your-favorites-560.avif',
  },
  {
    id: 5,
    title: 'Swipe Your Vault',
    subtitle: 'Browse saved memes in a clean gallery',
    url: '/screenshots/05-swipe-your-vault.jpg',
    webpUrl: '/screenshots/05-swipe-your-vault.webp',
    webpCardUrl: '/screenshots/05-swipe-your-vault-560.webp',
    avifUrl: '/screenshots/05-swipe-your-vault.avif',
    avifCardUrl: '/screenshots/05-swipe-your-vault-560.avif',
  },
  {
    id: 6,
    title: 'Group by Mood',
    subtitle: 'Pin memes into neat themed boards',
    url: '/screenshots/06-group-by-mood.jpg',
    webpUrl: '/screenshots/06-group-by-mood.webp',
    webpCardUrl: '/screenshots/06-group-by-mood-560.webp',
    avifUrl: '/screenshots/06-group-by-mood.avif',
    avifCardUrl: '/screenshots/06-group-by-mood-560.avif',
  },
  {
    id: 7,
    title: 'Pick Any Color',
    subtitle: 'Name a board and pick its color',
    url: '/screenshots/07-pick-any-color.jpg',
    webpUrl: '/screenshots/07-pick-any-color.webp',
    webpCardUrl: '/screenshots/07-pick-any-color-560.webp',
    avifUrl: '/screenshots/07-pick-any-color.avif',
    avifCardUrl: '/screenshots/07-pick-any-color-560.avif',
  },
  {
    id: 8,
    title: 'Switch Your Theme',
    subtitle: 'Change the look with five color kits',
    url: '/screenshots/08-switch-your-theme.jpg',
    webpUrl: '/screenshots/08-switch-your-theme.webp',
    webpCardUrl: '/screenshots/08-switch-your-theme-560.webp',
    avifUrl: '/screenshots/08-switch-your-theme.avif',
    avifCardUrl: '/screenshots/08-switch-your-theme-560.avif',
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
        {/* Poster Card (images already include phone bezel & headline) */}
        <div 
          ref={ref}
          className="relative w-[240px] md:w-[280px] aspect-[9/16] rounded-none border-[3px] border-purple bg-[#131313] overflow-hidden transition-transform duration-150 ease-out preserve-3d"
          style={{ 
            boxShadow: isHovered 
              ? '14px 14px 0px #f4c300, 0 0 0 2px rgba(155,48,255,0.9)'
              : '8px 8px 0px rgba(155,48,255,0.35)'
          }}
        >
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
              alt={`${item.title} — ${item.subtitle} | Meme Capsule Android App`} 
              className="w-full h-full object-cover select-none pointer-events-none"
              loading="lazy"
              decoding="async"
              width="560"
              height="996"
            />
          </picture>
          
          {/* Hover Action Overlay */}
          <div 
            className={`absolute inset-0 bg-purple/25 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="bg-gold text-bg p-4 rounded-none border-2 border-purple shadow-[4px_4px_0px_#dd0061] transform transition-transform duration-300 translate-z-10 group-hover:scale-110">
              <ZoomIn size={28} strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Title Below Card */}
      <div className="mt-6 text-center transition-transform duration-300 group-hover:translate-y-1">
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
            className="relative flex flex-col max-h-[92vh] max-w-[92vw] rounded-none border-[4px] border-purple bg-[#131313] overflow-hidden shadow-[0_0_80px_rgba(155,48,255,0.4)]"
            onClick={(e) => e.stopPropagation()} // Prevent close when clicking image
          >
            <div className="flex items-center justify-center bg-[#131313]">
              <picture>
                <source srcSet={selectedItem.avifUrl} type="image/avif" />
                <source srcSet={selectedItem.webpUrl} type="image/webp" />
                <img 
                  src={selectedItem.url} 
                  alt={`${selectedItem.title} — ${selectedItem.subtitle} | Meme Capsule Android App`} 
                  className="max-h-[78vh] w-auto aspect-[9/16] object-contain"
                  loading="eager"
                  decoding="async"
                  width="1080"
                  height="1920"
                />
              </picture>
            </div>
            {/* Title Bar below image */}
            <div className="bg-[#131313] px-6 py-4 border-t-[3px] border-purple text-center shrink-0">
              <span className="font-anton text-xl sm:text-2xl text-gold uppercase tracking-widest block">{selectedItem.title}</span>
              <span className="font-mono text-xs sm:text-sm text-text/80 uppercase mt-1 tracking-wider block">{selectedItem.subtitle}</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
