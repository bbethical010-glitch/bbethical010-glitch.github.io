import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { CONFIG, trackInstallClick } from '../constants/config'

interface NavbarProps {
  isHidden?: boolean
  isStuck?: boolean
}

type DropdownKey = 'product' | 'about' | 'support' | 'policies'

interface NavLinkItem {
  label: string
  to?: string
  href?: string
  scrollId?: string
  activeMatch?: string
}

interface NavGroup {
  key: DropdownKey
  label: string
  borderAccent: string
  alignRight?: boolean
  desktopItems: NavLinkItem[]
  mobileItems: NavLinkItem[]
}

export function Navbar({ isHidden = false, isStuck = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<Record<DropdownKey, boolean>>({
    product: true,
    about: true,
    support: false,
    policies: false,
  })
  const navRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/'

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false)
    setOpenDropdown(null)
  }, [location.pathname])

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden')
    } else {
      document.body.classList.remove('overflow-hidden')
    }
    return () => {
      document.body.classList.remove('overflow-hidden')
    }
  }, [isOpen])

  // Clear any legacy glitch/acid theme from client storage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('theme-glitch')
      document.documentElement.classList.remove('theme-glitch')
    }
  }, [])

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!openDropdown) return
    const handlePointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [openDropdown])

  const handleScroll = (id: string) => {
    setIsOpen(false)
    setOpenDropdown(null)
    if (location.pathname === '/') {
      if (id === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }

  const toggleMobileSection = (key: DropdownKey) => {
    setMobileExpanded((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const navGroups: NavGroup[] = [
    {
      key: 'product',
      label: 'For Nerds',
      borderAccent: 'border-purple',
      desktopItems: [
        { label: 'Features', href: '/#features', scrollId: 'features' },
        { label: 'How It Works', to: '/how-it-works/', activeMatch: '/how-it-works' },
      ],
      mobileItems: [
        { label: 'Features', href: '/#features', scrollId: 'features' },
        { label: 'How It Works', to: '/how-it-works/', activeMatch: '/how-it-works' },
      ],
    },
    {
      key: 'about',
      label: 'About',
      borderAccent: 'border-gold',
      desktopItems: [
        { label: 'About Us', to: '/about/', activeMatch: '/about' },
        { label: 'Team', to: '/team/', activeMatch: '/team' },
      ],
      mobileItems: [
        { label: 'About Us', to: '/about/', activeMatch: '/about' },
        { label: 'Team', to: '/team/', activeMatch: '/team' },
      ],
    },
    {
      key: 'support',
      label: 'Support',
      borderAccent: 'border-purple',
      desktopItems: [
        { label: 'FAQ', to: '/faq/', activeMatch: '/faq' },
        { label: 'Contact', href: '/#contact', scrollId: 'contact' },
      ],
      mobileItems: [
        { label: 'FAQ', to: '/faq/', activeMatch: '/faq' },
        { label: 'Contact', href: '/#contact', scrollId: 'contact' },
      ],
    },
    {
      key: 'policies',
      label: 'Policies',
      borderAccent: 'border-pink',
      alignRight: true,
      desktopItems: [
        { label: 'Terms of Service', to: '/terms/', activeMatch: '/terms' },
        { label: 'Privacy Policy', to: '/privacy/', activeMatch: '/privacy' },
        { label: 'Content Guidelines', to: '/guidelines/', activeMatch: '/guidelines' },
      ],
      mobileItems: [
        { label: 'Terms of Service', to: '/terms/', activeMatch: '/terms' },
        { label: 'Privacy Policy', to: '/privacy/', activeMatch: '/privacy' },
        { label: 'Content Guidelines', to: '/guidelines/', activeMatch: '/guidelines' },
      ],
    },
  ]

  const isGroupActive = (group: NavGroup) =>
    group.desktopItems.some((item) => item.activeMatch && normalizedPath === item.activeMatch)

  const renderDesktopMenuLink = (item: NavLinkItem, isLast: boolean) => {
    const borderClass = isLast ? '' : 'border-b border-purple/15'
    if (item.scrollId) {
      return (
        <a
          key={item.label}
          href={item.href || '/'}
          onClick={(e) => {
            e.preventDefault()
            handleScroll(item.scrollId!)
          }}
          className={`block font-oswald text-sm uppercase tracking-wider font-semibold text-text hover:bg-surfaceHigh hover:text-gold px-4 py-2.5 transition-colors ${borderClass}`}
          data-cursor
        >
          {item.label}
        </a>
      )
    }
    const isActive = item.activeMatch === normalizedPath
    return (
      <Link
        key={item.label}
        to={item.to!}
        onClick={() => setOpenDropdown(null)}
        className={`block font-oswald text-sm uppercase tracking-wider font-semibold px-4 py-2.5 transition-colors ${borderClass} ${
          isActive ? 'text-gold bg-surfaceHigh/70' : 'text-text hover:bg-surfaceHigh hover:text-gold'
        }`}
        data-cursor
      >
        {item.label}
      </Link>
    )
  }

  const renderMobileSubLink = (item: NavLinkItem) => {
    if (item.scrollId) {
      return (
        <a
          key={item.label}
          href={item.href || '/'}
          onClick={(e) => {
            e.preventDefault()
            handleScroll(item.scrollId!)
          }}
          className="font-oswald text-muted hover:text-gold uppercase font-semibold text-base px-3 py-2 transition-colors"
        >
          {item.label}
        </a>
      )
    }
    const isActive = item.activeMatch === normalizedPath
    return (
      <Link
        key={item.label}
        to={item.to!}
        onClick={() => setIsOpen(false)}
        className={`font-oswald uppercase font-semibold text-base px-3 py-2 transition-colors ${
          isActive ? 'text-gold' : 'text-muted hover:text-gold'
        }`}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 bg-[#131313]/95 backdrop-blur-md border-b-2 border-purple/60 ${
          isHidden && !isOpen ? '-translate-y-full' : 'translate-y-0'
        } ${isStuck ? 'shadow-[0_4px_20px_rgba(0,0,0,0.8)]' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center gap-4 h-16 sm:h-20">
            {/* Brand Logo & Title */}
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-3 cursor-pointer group select-none shrink-0"
              data-cursor
              onClick={(e) => {
                e.preventDefault()
                handleScroll('hero')
              }}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-surface border-2 border-purple p-1 flex items-center justify-center group-hover:rotate-6 transition-transform shadow-[2px_2px_0px_#f4c300]">
                <picture>
                  <source srcSet="/logo-128.avif" type="image/avif" />
                  <source srcSet="/logo-128.webp" type="image/webp" />
                  <img src="/logo-128.webp" alt="Meme Capsule Icon" className="w-full h-full object-contain" width="128" height="128" decoding="async" />
                </picture>
              </div>
              <span className="font-anton text-xl sm:text-2xl lg:text-3xl text-purple uppercase tracking-wider">
                Meme Capsule
              </span>
              <span className="font-anton text-[10px] sm:text-xs text-gold bg-surface px-1.5 py-0.5 border border-gold">
                v1.0
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-5 xl:space-x-7">
              {/* 1. Home */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault()
                  handleScroll('hero')
                }}
                className={`nav-link-anim whitespace-nowrap font-oswald text-sm lg:text-base uppercase font-semibold transition-colors ${
                  location.pathname === '/' ? 'text-gold' : 'text-text hover:text-gold'
                }`}
                data-cursor
              >
                <span>Home</span>
                <span className="alt">Home</span>
              </a>

              {/* 2. Live Drop */}
              <Link
                to="/live-drop/"
                onClick={() => setOpenDropdown(null)}
                className={`nav-link-anim whitespace-nowrap font-oswald text-sm lg:text-base uppercase font-semibold transition-colors ${
                  normalizedPath === '/live-drop' ? 'text-gold' : 'text-text hover:text-gold'
                }`}
                data-cursor
              >
                <span>Live Drop</span>
                <span className="alt">Live Drop</span>
              </Link>

              {/* 2-5. Product, About, Support, Policies */}
              {navGroups.map((group) => {
                const active = isGroupActive(group) || openDropdown === group.key
                const isMenuOpen = openDropdown === group.key
                return (
                  <div
                    key={group.key}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(group.key)}
                    onMouseLeave={() => setOpenDropdown((curr) => (curr === group.key ? null : curr))}
                  >
                    {group.key === 'about' ? (
                      <div className="inline-flex items-center">
                        <Link
                          to="/about/"
                          onClick={() => setOpenDropdown(null)}
                          className={`nav-link-anim font-oswald text-sm lg:text-base uppercase font-semibold transition-colors ${
                            active ? 'text-gold' : 'text-text hover:text-gold'
                          }`}
                          data-cursor
                        >
                          <span>{group.label}</span>
                          <span className="alt">{group.label}</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setOpenDropdown((curr) => (curr === group.key ? null : group.key))}
                          aria-label="Toggle About submenu"
                          aria-expanded={isMenuOpen}
                          aria-haspopup="true"
                          className={`p-1 transition-colors ${active ? 'text-gold' : 'text-text hover:text-gold'}`}
                          data-cursor
                        >
                          <ChevronDown
                            size={14}
                            strokeWidth={2.5}
                            className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180 text-gold' : ''}`}
                          />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setOpenDropdown((curr) => (curr === group.key ? null : group.key))}
                        aria-expanded={isMenuOpen}
                        aria-haspopup="true"
                        className={`inline-flex items-center gap-1 font-oswald text-sm lg:text-base uppercase font-semibold transition-colors py-2 ${
                          active ? 'text-gold' : 'text-text hover:text-gold'
                        }`}
                        data-cursor
                      >
                        <span className="nav-link-anim whitespace-nowrap">
                          <span>{group.label}</span>
                          <span className="alt">{group.label}</span>
                        </span>
                        <ChevronDown
                          size={14}
                          strokeWidth={2.5}
                          className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180 text-gold' : ''}`}
                        />
                      </button>
                    )}

                    {isMenuOpen && (
                      <div className={`absolute top-full pt-2 z-50 ${group.alignRight ? 'right-0' : 'left-0'}`}>
                        <div
                          className="bg-surface border-2 border-purple min-w-[205px] py-1"
                          style={{ boxShadow: '5px 5px 0px #f4c300' }}
                        >
                          {group.desktopItems.map((item, idx) =>
                            renderDesktopMenuLink(item, idx === group.desktopItems.length - 1)
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}

              {/* [DRAFT FEATURE] Editorial Hub tab removed from live navbar. To reactivate, uncomment below:
              <Link
                to="/editorial"
                onClick={() => setIsOpen(false)}
                className="nav-link-anim font-oswald text-text uppercase font-semibold hover:text-gold transition-colors"
                data-cursor
              >
                <span>Editorial</span><span className="alt">Editorial</span>
              </Link>
              */}

              <a
                href={CONFIG.getPlayStoreUrl('navbar_desktop')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInstallClick('navbar_desktop')}
                className="neo-button-primary px-3.5 lg:px-6 py-2 inline-block ml-1 lg:ml-2 text-sm lg:text-base whitespace-nowrap"
                data-cursor
              >
                Get App
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="lg:hidden flex items-center">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="text-gold p-1.5 sm:p-2 border border-purple/40 bg-surface focus:outline-none"
                aria-label="Toggle Menu"
                aria-expanded={isOpen}
                data-cursor
              >
                {isOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-[#131313] border-t-2 border-b-4 border-purple shadow-2xl animate-fadeIn max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="flex flex-col p-4 space-y-1">
              {/* 1. Home */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault()
                  handleScroll('hero')
                }}
                className={`font-oswald text-left uppercase font-bold text-lg p-3 border-b border-purple/30 hover:bg-surface hover:text-gold transition-colors ${
                  location.pathname === '/' ? 'text-gold' : 'text-text'
                }`}
              >
                Home
              </a>

              {/* 2. Live Drop */}
              <Link
                to="/live-drop/"
                onClick={() => setIsOpen(false)}
                className={`font-oswald text-left uppercase font-bold text-lg p-3 border-b border-purple/30 hover:bg-surface hover:text-gold transition-colors flex items-center justify-between ${
                  normalizedPath === '/live-drop' ? 'text-gold' : 'text-text'
                }`}
              >
                <span>Live Drop</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 border border-gold text-gold bg-surface tracking-widest">
                  DEMO
                </span>
              </Link>

              {/* 2-5. Accordion Navigation Groups */}
              {navGroups.map((group) => {
                const expanded = mobileExpanded[group.key]
                const active = isGroupActive(group)
                return (
                  <div key={group.key} className="border-b border-purple/30">
                    <button
                      type="button"
                      onClick={() => toggleMobileSection(group.key)}
                      aria-expanded={expanded}
                      className={`w-full flex items-center justify-between font-oswald text-left uppercase font-bold text-lg p-3 hover:bg-surface hover:text-gold transition-colors ${
                        active ? 'text-gold' : 'text-text'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={2.5}
                        className={`transition-transform duration-200 ${
                          expanded ? 'rotate-180 text-gold' : 'text-muted'
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div
                        className={`flex flex-col pl-4 pb-2 space-y-1 bg-surface/40 border-l-2 ${group.borderAccent} ml-3 mb-2`}
                      >
                        {group.mobileItems.map(renderMobileSubLink)}
                      </div>
                    )}
                  </div>
                )
              })}

              {/* [DRAFT FEATURE] Editorial Hub tab removed from mobile menu. To reactivate, uncomment below:
              <Link
                to="/editorial"
                onClick={() => setIsOpen(false)}
                className="font-oswald text-text text-left uppercase font-bold text-lg p-3 border-b border-purple/30 hover:bg-surface hover:text-gold transition-colors"
              >
                Editorial
              </Link>
              */}

              <div className="pt-4 pb-2">
                <a
                  href={CONFIG.getPlayStoreUrl('navbar_mobile')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-button-primary w-full block text-center py-3 text-lg"
                  onClick={() => {
                    trackInstallClick('navbar_mobile')
                    setIsOpen(false)
                  }}
                >
                  Get App
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Backdrop overlay for mobile menu */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
