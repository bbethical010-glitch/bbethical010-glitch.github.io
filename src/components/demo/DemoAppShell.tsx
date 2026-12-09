import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Settings,
  Crown,
  Sparkles,
  Layers,
  Lock,
  Heart,
  Bookmark,
  MapPin,
  MoreVertical,
  Share2,
  Download,
  Flag,
  Home,
  LayoutGrid,
  Search,
  Trash2,
  Plus,
  X,
  SmilePlus,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
} from 'lucide-react'
import { CONFIG, trackInstallClick } from '../../constants/config'
import {
  DEMO_LIMITS,
  MEME_REACTIONS,
  DOUBLE_TAP_STAMPS,
  FX_STYLES,
  STORE_PACKS_PREVIEW,
} from '../../constants/demoConfig'
import { FALLBACK_MEMES } from '../../constants/fallbackMemes'
import { sniffImageDimensions } from '../../utils/memeDimensions'
import { type MemeItem } from '../MemeCard'
import { MemeStack, type MemeStackHandle } from '../MemeStack'
import {
  DemoShareModal,
  DemoPinBoardModal,
  DemoReportModal,
  DemoLimitModal,
  type MoodBoardItem,
} from './DemoModals'

export type DemoTab = 'home' | 'favorites' | 'boards' | 'settings'

export interface DemoUsageStats {
  dropsUsed: number
  dropsLimit: number
  bonusUsed: boolean
  vaultCount: number
  boardsCount: number
  downloadsUsed: number
  likedCount: number
}

interface DemoAppShellProps {
  onStatsChange?: (stats: DemoUsageStats) => void
}

const TOTAL_POOL_SIZE = DEMO_LIMITS.maxDrops + DEMO_LIMITS.bonusDropsReward

const INITIAL_FALLBACK_QUEUE: MemeItem[] = Array.from({ length: TOTAL_POOL_SIZE }, (_, idx) => {
  const fb = FALLBACK_MEMES[idx % FALLBACK_MEMES.length]
  return {
    ...fb,
    id: `fb-demo-${idx}`,
    naturalWidth: 400,
    naturalHeight: 500,
  }
})

export function DemoAppShell({ onStatsChange }: DemoAppShellProps) {
  const [activeTab, setActiveTab] = useState<DemoTab>('home')
  const [isStarted, setIsStarted] = useState(false)
  const [queue, setQueue] = useState<MemeItem[]>(INITIAL_FALLBACK_QUEUE)
  const [totalSwiped, setTotalSwiped] = useState(0)
  const [dropLimit, setDropLimit] = useState<number>(DEMO_LIMITS.maxDrops)
  const [bonusUsed, setBonusUsed] = useState(false)

  // User interaction state (in-memory for demo session)
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set())
  const [savedMemes, setSavedMemes] = useState<MemeItem[]>([])
  const [boards, setBoards] = useState<MoodBoardItem[]>([
    { id: 'main-vault', name: 'MAIN VAULT', color: 'gold', memes: [] },
  ])
  const [selectedBoardFilter, setSelectedBoardFilter] = useState<string>('all')
  const [newBoardInput, setNewBoardInput] = useState('')
  const [showNewBoardComposer, setShowNewBoardComposer] = useState(false)

  const [reactions, setReactions] = useState<Record<string, string>>({})
  const [doubleTapStamp, setDoubleTapStamp] = useState<string | null>(null)
  const [isShaking, setIsShaking] = useState(false)
  const [downloadsUsed, setDownloadsUsed] = useState(0)

  // Popovers, Modals, and Toasts
  const [showReactionPicker, setShowReactionPicker] = useState(false)
  const [showMoreMenu, setShowMoreMenu] = useState(false)
  const [shareTarget, setShareTarget] = useState<MemeItem | null>(null)
  const [pinTarget, setPinTarget] = useState<MemeItem | null>(null)
  const [reportTarget, setReportTarget] = useState<MemeItem | null>(null)
  const [lightboxMeme, setLightboxMeme] = useState<MemeItem | null>(null)
  const [limitPrompt, setLimitPrompt] = useState<{
    title: string
    message: string
    source: string
  } | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  // Vault UI controls
  const [vaultSearch, setVaultSearch] = useState('')
  const [vaultFilter, setVaultFilter] = useState<'all' | 'liked'>('all')
  const [vaultCols, setVaultCols] = useState<2 | 3>(2)

  // Settings Tab state
  const [settingsSubTab, setSettingsSubTab] = useState<'experience' | 'membership' | 'privacy'>(
    'experience'
  )
  const [recoilEnabled, setRecoilEnabled] = useState(true)
  const [hintsEnabled, setHintsEnabled] = useState(true)
  const [fxStyle, setFxStyle] = useState<string>('classic')

  const stackRef = useRef<MemeStackHandle>(null)
  const seenIds = useRef<Set<string>>(new Set())
  const batchStartedRef = useRef(false)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 2200)
  }, [])

  // Report live stats to parent HUD
  useEffect(() => {
    onStatsChange?.({
      dropsUsed: Math.min(totalSwiped, dropLimit),
      dropsLimit: dropLimit,
      bonusUsed,
      vaultCount: savedMemes.length,
      boardsCount: boards.length,
      downloadsUsed,
      likedCount: likedIds.size,
    })
  }, [
    totalSwiped,
    dropLimit,
    bonusUsed,
    savedMemes.length,
    boards.length,
    downloadsUsed,
    likedIds.size,
    onStatsChange,
  ])

  const fetchSingleMeme = useCallback(async (retriesLeft = 3): Promise<MemeItem> => {
    try {
      const res = await fetch(`${CONFIG.apiBase}/api/random-meme`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      const item = data?.meme || data
      const url = item?.url || item?.imageUrl
      const title = item?.title || 'Capsule Drop'
      const rarity = item?.rarity || 'Common'
      const category = item?.category || 'Synced'
      const id = item?.id || `meme-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

      if (seenIds.current.has(id) && retriesLeft > 0) {
        return await fetchSingleMeme(retriesLeft - 1)
      }
      seenIds.current.add(id)
      const dims = await sniffImageDimensions(url)
      return { id, url, title, rarity, category, naturalWidth: dims.width, naturalHeight: dims.height }
    } catch {
      const chosen = FALLBACK_MEMES[Math.floor(Math.random() * FALLBACK_MEMES.length)]
      const fallbackId = `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      const dims = await sniffImageDimensions(chosen.url)
      return {
        ...chosen,
        id: fallbackId,
        naturalWidth: dims.width,
        naturalHeight: dims.height,
      }
    }
  }, [])

  // Prefetch 12 candidate memes concurrently on mount
  useEffect(() => {
    if (batchStartedRef.current) return
    batchStartedRef.current = true
    let cancelled = false

    FALLBACK_MEMES.forEach((fb) => {
      const img = new Image()
      img.src = fb.url
    })

    const loadBatch = async () => {
      try {
        const results = await Promise.all(
          Array.from({ length: TOTAL_POOL_SIZE }, () => fetchSingleMeme())
        )
        if (!cancelled && results.length === TOTAL_POOL_SIZE) {
          results.forEach((m) => {
            const img = new Image()
            img.src = m.url
          })
          setQueue(results)
        }
      } catch {
        // Fallback queue already primed
      }
    }
    loadBatch()

    return () => {
      cancelled = true
    }
  }, [fetchSingleMeme])

  const activeMeme = isStarted && totalSwiped < dropLimit ? queue[totalSwiped] || null : null
  const dropsRemaining = Math.max(0, dropLimit - totalSwiped)

  const handleStart = () => {
    if (isStarted) return
    setIsStarted(true)
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'meme_preview_click', {
        event_category: 'engagement',
        event_label: 'live_drop_demo_start',
      })
    }
  }

  const handleBonusDrop = () => {
    if (bonusUsed) {
      setLimitPrompt({
        title: 'BONUS DROP CLAIMED',
        message:
          'You already claimed your bonus demo drops. Download Meme Capsule on Android for unlimited drops and rewarded bonus capsules.',
        source: 'bonus_used',
      })
      return
    }
    setBonusUsed(true)
    setDropLimit(DEMO_LIMITS.maxDrops + DEMO_LIMITS.bonusDropsReward)
    showToast(`+${DEMO_LIMITS.bonusDropsReward} BONUS DROPS UNLOCKED!`)
    if (!isStarted) setIsStarted(true)
  }

  const handleSaveToVault = useCallback(
    (meme: MemeItem) => {
      const exists = savedMemes.some((m) => m.id === meme.id)
      if (exists) {
        setSavedMemes((prev) => prev.filter((m) => m.id !== meme.id))
        showToast('REMOVED FROM DEMO VAULT')
        return
      }
      if (savedMemes.length >= DEMO_LIMITS.maxVaultSaves) {
        setLimitPrompt({
          title: 'DEMO VAULT FULL (5/5)',
          message: `The web demo limits Vault saves to ${DEMO_LIMITS.maxVaultSaves} memes. Get Meme Capsule on Android for 100 free offline saves (or unlimited in Pro).`,
          source: 'vault_cap',
        })
        return
      }
      setSavedMemes((prev) => [meme, ...prev])
      showToast(`SECURED IN VAULT! (${savedMemes.length + 1}/${DEMO_LIMITS.maxVaultSaves})`)
    },
    [savedMemes, showToast]
  )

  const handleDismiss = useCallback(
    (direction: 'left' | 'right' | 'up') => {
      setShowMoreMenu(false)
      setShowReactionPicker(false)
      const dismissedMeme = queue[totalSwiped]
      if (direction === 'up' && dismissedMeme) {
        handleSaveToVault(dismissedMeme)
      }
      setTotalSwiped((prev) => prev + 1)
    },
    [queue, totalSwiped, handleSaveToVault]
  )

  const handleDimensionsLoaded = useCallback((id: string, width: number, height: number) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, naturalWidth: width, naturalHeight: height } : item))
    )
  }, [])

  const handleToggleLike = (meme: MemeItem) => {
    setLikedIds((prev) => {
      const next = new Set(prev)
      if (next.has(meme.id)) {
        next.delete(meme.id)
      } else {
        next.add(meme.id)
        showToast('LIKED!')
      }
      return next
    })
  }

  const handleDoubleTap = () => {
    if (!activeMeme) return
    if (!likedIds.has(activeMeme.id)) {
      setLikedIds((prev) => new Set(prev).add(activeMeme.id))
    }
    const stamp = DOUBLE_TAP_STAMPS[Math.floor(Math.random() * DOUBLE_TAP_STAMPS.length)]
    setDoubleTapStamp(stamp)
    if (recoilEnabled) {
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 300)
    }
    setTimeout(() => setDoubleTapStamp(null), 700)
  }

  const handleSelectReaction = (emoji: string) => {
    if (!activeMeme) return
    setReactions((prev) => ({ ...prev, [activeMeme.id]: emoji }))
    setShowReactionPicker(false)
    showToast(`REACTED ${emoji}`)
  }

  const handlePinToBoard = (boardId: string, meme: MemeItem) => {
    setBoards((prev) =>
      prev.map((b) => {
        if (b.id !== boardId) return b
        const exists = b.memes.some((m) => m.id === meme.id)
        return exists ? b : { ...b, memes: [meme, ...b.memes] }
      })
    )
    if (!savedMemes.some((m) => m.id === meme.id) && savedMemes.length < DEMO_LIMITS.maxVaultSaves) {
      setSavedMemes((prev) => [meme, ...prev])
    }
    showToast('PINNED TO MOOD BOARD!')
  }

  const handleCreateBoard = (name: string, memeToPin?: MemeItem): boolean => {
    if (boards.length >= DEMO_LIMITS.maxMoodBoards) {
      setLimitPrompt({
        title: `MOOD BOARD LIMIT (${DEMO_LIMITS.maxMoodBoards}/${DEMO_LIMITS.maxMoodBoards})`,
        message: `Web demo supports up to ${DEMO_LIMITS.maxMoodBoards} Mood Boards. Download the Android app to create boards and unlock Unlimited Mood Boards in Pro.`,
        source: 'board_cap',
      })
      return false
    }
    const colors: MoodBoardItem['color'][] = ['purple', 'pink', 'gold']
    const newBoard: MoodBoardItem = {
      id: `board-${Date.now()}`,
      name: name.toUpperCase(),
      color: colors[boards.length % colors.length],
      memes: memeToPin ? [memeToPin] : [],
    }
    setBoards((prev) => [...prev, newBoard])
    showToast(`BOARD "${newBoard.name}" CREATED!`)
    return true
  }

  const handleUnpin = (boardId: string, memeId: string) => {
    setBoards((prev) =>
      prev.map((b) =>
        b.id === boardId ? { ...b, memes: b.memes.filter((m) => m.id !== memeId) } : b
      )
    )
    showToast('UNPINNED FROM BOARD')
  }

  const handleDeleteBoard = (boardId: string) => {
    if (boardId === 'main-vault') return
    setBoards((prev) => prev.filter((b) => b.id !== boardId))
    if (selectedBoardFilter === boardId) setSelectedBoardFilter('all')
    showToast('BOARD REMOVED')
  }

  const handleDownloadMeme = async (meme: MemeItem) => {
    if (downloadsUsed >= DEMO_LIMITS.maxDownloads) {
      setLimitPrompt({
        title: `DEMO DOWNLOADS USED (${DEMO_LIMITS.maxDownloads}/${DEMO_LIMITS.maxDownloads})`,
        message: `Web demo allows ${DEMO_LIMITS.maxDownloads} downloads per session. Install the Android app for direct MediaStore saving into Pictures/Meme Capsule with zero watermarks.`,
        source: 'download_cap',
      })
      return
    }
    setDownloadsUsed((prev) => prev + 1)
    try {
      const response = await fetch(meme.url)
      const blob = await response.blob()
      const objectUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = objectUrl
      a.download = `${(meme.title || 'meme-capsule').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(objectUrl)
      showToast(`DOWNLOADED! (${downloadsUsed + 1}/${DEMO_LIMITS.maxDownloads} DEMO)`)
    } catch {
      window.open(meme.url, '_blank', 'noopener,noreferrer')
      showToast(`OPENED IMAGE (${downloadsUsed + 1}/${DEMO_LIMITS.maxDownloads} DEMO)`)
    }
  }

  const handleSubmitReport = (meme: MemeItem, reason: string) => {
    showToast(`REPORTED (${reason.split('/')[0].trim()})`)
    if (activeMeme && activeMeme.id === meme.id) {
      stackRef.current?.dismiss('left')
    }
  }

  const filteredVault = useMemo(() => {
    return savedMemes.filter((m) => {
      if (vaultFilter === 'liked' && !likedIds.has(m.id)) return false
      if (vaultSearch.trim()) {
        const q = vaultSearch.toLowerCase()
        const hay = `${m.title || ''} ${m.category || ''} ${m.rarity || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [savedMemes, vaultFilter, vaultSearch, likedIds])

  const allPinnedPairs = useMemo(() => {
    const items: { board: MoodBoardItem; meme: MemeItem }[] = []
    boards.forEach((b) => {
      if (selectedBoardFilter !== 'all' && b.id !== selectedBoardFilter) return
      b.memes.forEach((m) => items.push({ board: b, meme: m }))
    })
    return items
  }, [boards, selectedBoardFilter])

  const isLiked = activeMeme ? likedIds.has(activeMeme.id) : false
  const isSaved = activeMeme ? savedMemes.some((m) => m.id === activeMeme.id) : false
  const isPinned = activeMeme
    ? boards.some((b) => b.memes.some((m) => m.id === activeMeme.id))
    : false

  return (
    <div
      className="w-full max-w-[460px] mx-auto bg-[#131313] border-[3px] border-purple flex flex-col relative overflow-hidden"
      style={{ boxShadow: '8px 8px 0px #f4c300' }}
    >
      {/* Toast Notification Banner */}
      {toast && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-[80] bg-gold text-black border-2 border-black px-3.5 py-1.5 font-anton text-xs sm:text-sm uppercase tracking-wider shadow-[4px_4px_0px_#9b30ff] whitespace-nowrap">
          {toast}
        </div>
      )}

      {/* ─── Top App Header ─── */}
      <header className="bg-[#18181b] border-b-2 border-gold px-3.5 py-3 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'settings' ? 'home' : 'settings')}
          aria-label="Open Demo Settings"
          className={`w-9 h-9 border-2 flex items-center justify-center transition-colors ${
            activeTab === 'settings'
              ? 'bg-purple text-white border-black shadow-[2px_2px_0px_#f4c300]'
              : 'bg-surface border-purple/70 text-purple hover:border-gold hover:text-gold'
          }`}
          data-cursor
        >
          <Settings size={18} />
        </button>

        <div className="text-center min-w-0">
          <span className="font-anton text-lg sm:text-xl text-text uppercase tracking-wider block leading-none">
            MEME CAPSULE
          </span>
          <span className="font-oswald text-[10px] uppercase tracking-[0.18em] text-gold block mt-0.5">
            {dropsRemaining} / {dropLimit} DROPS LEFT
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            setLimitPrompt({
              title: 'UNLOCK PRO IN ANDROID APP',
              message:
                'Web demo gives you a limited taste of Meme Capsule. Download the Android app for unlimited drops, offline Vault, and optional Go Pro upgrades.',
              source: 'header_go_pro',
            })
          }
          className="bg-gold text-black border-2 border-black px-2.5 py-1.5 font-anton text-xs uppercase tracking-wider flex items-center gap-1 shadow-[2px_2px_0px_#9b30ff] hover:-translate-y-0.5 transition-transform shrink-0"
          data-cursor
        >
          <Crown size={13} />
          GO PRO
        </button>
      </header>

      {/* ─── Main App Viewport ─── */}
      <div className="flex-1 min-h-[540px] sm:min-h-[580px] p-4 flex flex-col justify-between bg-[#131313] relative">
        {/* TAB 1: HOME (CAPSULE DISPENSER + STACK) */}
        {activeTab === 'home' && (
          <div className="flex-1 flex flex-col items-center justify-center">
            {!isStarted ? (
              /* Waiting Screen (Matching app screenshot page_02_home) */
              <div className="w-full flex flex-col items-center justify-center py-4">
                <div className="border-2 border-black bg-pink text-white px-3 py-1 font-anton text-xs uppercase tracking-wider -rotate-2 shadow-[3px_3px_0px_#f4c300] mb-4">
                  MEME NETWORK READY
                </div>
                <h2 className="font-anton text-3xl sm:text-4xl text-text uppercase tracking-tight leading-none text-center">
                  TAKE THE RISK.
                </h2>
                <p className="font-oswald text-xs sm:text-sm text-muted uppercase tracking-[0.18em] mt-1.5 mb-7 text-center">
                  ONE TAP. ONE CAPSULE DROP.
                </p>

                {/* Giant HIT ME Button */}
                <button
                  type="button"
                  onClick={handleStart}
                  className="relative w-full bg-purple text-white border-[3px] border-gold shadow-[6px_6px_0px_#f4c300] py-8 px-4 flex items-center justify-center active:translate-x-1 active:translate-y-1 active:shadow-none transition-all group hover:brightness-110 cursor-pointer mb-5"
                  data-cursor
                >
                  <span
                    className="font-anton text-5xl sm:text-6xl uppercase tracking-tight"
                    style={{ textShadow: '3px 3px 0px #dd0061' }}
                  >
                    HIT ME
                  </span>
                </button>

                {/* Secondary Row: BONUS DROP & TRIPLE LOCK */}
                <div className="grid grid-cols-2 gap-3 w-full">
                  <button
                    type="button"
                    onClick={handleBonusDrop}
                    className="bg-pinkLight text-black border-2 border-black py-3 px-3 font-anton text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[3px_3px_0px_#9b30ff] hover:-translate-y-0.5 transition-transform"
                    data-cursor
                  >
                    <Sparkles size={15} />
                    {bonusUsed ? 'BONUS USED' : 'BONUS DROP'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLimitPrompt({
                        title: 'TRIPLE DROP LOCKED',
                        message:
                          'Triple Drop spawns 3 memes at once! Available exclusively in the full Android app on Google Play.',
                        source: 'triple_lock',
                      })
                    }
                    className="bg-surface border-2 border-gold/60 text-text py-3 px-3 font-anton text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[3px_3px_0px_#dd0061] hover:border-gold transition-colors"
                    data-cursor
                  >
                    <Layers size={15} className="text-muted" />
                    <Lock size={13} className="text-gold" />
                    TRIPLE
                  </button>
                </div>
              </div>
            ) : totalSwiped >= dropLimit ? (
              /* Demo Quota Complete Screen */
              <div className="w-full border-2 border-purple bg-surface p-6 text-center shadow-[6px_6px_0px_#f4c300]">
                <span className="font-oswald text-[11px] uppercase tracking-[0.2em] text-pinkLight font-bold block mb-2">
                  WEB DEMO COMPLETE
                </span>
                <h3 className="font-anton text-3xl text-gold uppercase mb-2">
                  ALL {dropLimit} DROPS USED
                </h3>
                <p className="font-oswald text-sm text-muted leading-relaxed mb-5">
                  You&apos;ve reached the web demo drop limit. Get the Android app for unlimited
                  random drops, full offline Meme Vault, and direct gallery downloads.
                </p>

                <div className="grid grid-cols-3 gap-2 mb-5">
                  <div className="bg-bg border border-purple/50 p-2">
                    <span className="font-anton text-xl text-purpleLight block">{totalSwiped}</span>
                    <span className="font-oswald text-[10px] text-muted uppercase">DROPPED</span>
                  </div>
                  <div className="bg-bg border border-gold/50 p-2">
                    <span className="font-anton text-xl text-gold block">{savedMemes.length}</span>
                    <span className="font-oswald text-[10px] text-muted uppercase">VAULTED</span>
                  </div>
                  <div className="bg-bg border border-pink/50 p-2">
                    <span className="font-anton text-xl text-pinkLight block">{likedIds.size}</span>
                    <span className="font-oswald text-[10px] text-muted uppercase">LIKED</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {!bonusUsed && (
                    <button
                      type="button"
                      onClick={handleBonusDrop}
                      className="w-full bg-pink text-white border-2 border-black py-2.5 font-anton text-sm uppercase tracking-wider shadow-[3px_3px_0px_#f4c300]"
                    >
                      CLAIM +{DEMO_LIMITS.bonusDropsReward} BONUS DEMO DROPS
                    </button>
                  )}
                  <a
                    href={CONFIG.getPlayStoreUrl('live_drop_quota_complete')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackInstallClick('live_drop_quota_complete')}
                    className="neo-button-primary w-full py-3 text-sm flex items-center justify-center gap-2"
                    data-cursor
                  >
                    GET UNLIMITED ON GOOGLE PLAY
                    <ExternalLink size={15} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveTab('favorites')}
                    className="w-full border-2 border-purple/60 bg-bg text-text font-oswald text-xs uppercase tracking-widest py-2 hover:border-gold hover:text-gold"
                  >
                    VIEW MY DEMO VAULT ({savedMemes.length})
                  </button>
                </div>
              </div>
            ) : (
              /* Active Meme Card Stack + 4-Button App CTA Bar */
              <div className="w-full flex flex-col items-center">
                {/* Swipe Deck */}
                <div className="w-full flex items-center justify-center py-1">
                  <MemeStack
                    ref={stackRef}
                    queue={queue}
                    totalSwiped={totalSwiped}
                    maxTotalMemes={dropLimit}
                    maxPoolSize={TOTAL_POOL_SIZE}
                    openPlayStoreOnComplete={false}
                    showTeachingHand={hintsEnabled}
                    activeReaction={activeMeme ? reactions[activeMeme.id] || null : null}
                    doubleTapStamp={doubleTapStamp}
                    isShaking={isShaking}
                    onDoubleTap={handleDoubleTap}
                    onDismiss={handleDismiss}
                    onDimensionsLoaded={handleDimensionsLoaded}
                  />
                </div>

                {/* Quick Navigation / Swipe Controls for Desktop + Mobile */}
                <div className="flex items-center justify-between w-full max-w-[356px] mt-3 gap-2">
                  <button
                    type="button"
                    onClick={() => stackRef.current?.dismiss('left')}
                    className="flex-1 bg-surface border border-purple/40 hover:border-pink text-muted hover:text-text py-1.5 px-2 font-oswald text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-colors"
                  >
                    <ChevronLeft size={14} />
                    SKIP
                  </button>
                  <button
                    type="button"
                    onClick={() => stackRef.current?.dismiss('up')}
                    className="flex-1 bg-surface border border-purple/40 hover:border-purple text-muted hover:text-purpleLight py-1.5 px-2 font-oswald text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-colors"
                  >
                    <ChevronUp size={14} />
                    VAULT &amp; NEXT
                  </button>
                  <button
                    type="button"
                    onClick={() => stackRef.current?.dismiss('right')}
                    className="flex-1 bg-surface border border-purple/40 hover:border-gold text-muted hover:text-gold py-1.5 px-2 font-oswald text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-colors"
                  >
                    NEXT DROP
                    <ChevronRight size={14} />
                  </button>
                </div>

                {/* 4-Column App CTA Bar: LIKE -> VAULT -> PIN -> MORE */}
                <div className="grid grid-cols-4 gap-2 w-full max-w-[356px] mt-3 relative z-40 select-none">
                  {/* Reaction Picker Dock above CTA Row */}
                  {showReactionPicker && activeMeme && (
                    <div className="absolute left-0 right-0 bottom-full mb-2.5 z-50 bg-[#121118] border-[3px] border-black shadow-[4px_4px_0px_#f4c300] p-1.5">
                      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-0.5">
                        {MEME_REACTIONS.map((r) => {
                          const selected = reactions[activeMeme.id] === r.emoji
                          return (
                            <button
                              key={r.emoji}
                              type="button"
                              onClick={() => handleSelectReaction(r.emoji)}
                              className={`shrink-0 flex flex-col items-center justify-center w-11 h-12 border-2 border-black transition-transform active:scale-95 ${
                                selected ? 'bg-pink text-black' : 'bg-[#22202a] text-gold hover:bg-[#2d2a38]'
                              }`}
                            >
                              <span className="text-lg leading-none">{r.emoji}</span>
                              <span className="font-oswald text-[8px] font-bold uppercase mt-0.5">
                                {r.label}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* MORE Popover above MORE button */}
                  {showMoreMenu && activeMeme && (
                    <div className="absolute right-0 bottom-full mb-2.5 z-50 w-44 bg-bg border-[3px] border-black shadow-[5px_5px_0px_#00E5FF]">
                      <button
                        type="button"
                        onClick={() => {
                          setShowMoreMenu(false)
                          setShareTarget(activeMeme)
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 bg-purple text-white font-anton text-xs uppercase tracking-wider border-b-2 border-black text-left hover:brightness-110"
                      >
                        <Share2 size={15} />
                        SHARE
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowMoreMenu(false)
                          handleDownloadMeme(activeMeme)
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 bg-gold text-black font-anton text-xs uppercase tracking-wider border-b-2 border-black text-left hover:brightness-105"
                      >
                        <Download size={15} />
                        DOWNLOAD
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowMoreMenu(false)
                          setReportTarget(activeMeme)
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 bg-pink text-white font-anton text-xs uppercase tracking-wider text-left hover:brightness-110"
                      >
                        <Flag size={15} />
                        REPORT
                      </button>
                    </div>
                  )}

                  {/* 1. LIKE (Tap = Like, Hold/Context = Reactions) */}
                  <div className="relative">
                    <button
                      type="button"
                      onPointerDown={() => {
                        longPressTimerRef.current = setTimeout(() => {
                          setShowMoreMenu(false)
                          setShowReactionPicker(true)
                        }, 420)
                      }}
                      onPointerUp={() => {
                        if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current)
                      }}
                      onPointerLeave={() => {
                        if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current)
                      }}
                      onContextMenu={(e) => {
                        e.preventDefault()
                        setShowMoreMenu(false)
                        setShowReactionPicker((prev) => !prev)
                      }}
                      onClick={() => {
                        setShowMoreMenu(false)
                        if (activeMeme) handleToggleLike(activeMeme)
                      }}
                      className={`w-full h-[52px] border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                        isLiked
                          ? 'bg-pink border-black text-black'
                          : 'bg-[#1b1216] border-pink text-pink hover:bg-pink/15'
                      }`}
                    >
                      <Heart size={19} strokeWidth={2.5} fill={isLiked ? '#000' : 'none'} />
                      <span className="font-oswald font-bold text-[10px] uppercase tracking-wider leading-none">
                        {isLiked ? 'LIKED' : 'LIKE'}
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="Open Reaction Picker"
                      title="Pick Reaction"
                      onClick={(e) => {
                        e.stopPropagation()
                        setShowMoreMenu(false)
                        setShowReactionPicker((prev) => !prev)
                      }}
                      className="absolute -top-2 -right-1 w-5 h-5 bg-gold text-black border border-black flex items-center justify-center shadow-[1px_1px_0px_#000]"
                    >
                      <SmilePlus size={11} />
                    </button>
                  </div>

                  {/* 2. VAULT */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowMoreMenu(false)
                      setShowReactionPicker(false)
                      if (activeMeme) handleSaveToVault(activeMeme)
                    }}
                    className={`h-[52px] border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                      isSaved
                        ? 'bg-purple border-black text-black'
                        : 'bg-[#1a1222] border-purple text-purpleLight hover:bg-purple/15'
                    }`}
                  >
                    <Bookmark size={19} strokeWidth={2.5} fill={isSaved ? '#000' : 'none'} />
                    <span className="font-oswald font-bold text-[10px] uppercase tracking-wider leading-none">
                      {isSaved ? 'SAVED' : 'VAULT'}
                    </span>
                  </button>

                  {/* 3. PIN */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowMoreMenu(false)
                      setShowReactionPicker(false)
                      if (activeMeme) setPinTarget(activeMeme)
                    }}
                    className={`h-[52px] border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                      isPinned
                        ? 'bg-gold border-black text-black'
                        : 'bg-[#211c11] border-gold text-gold hover:bg-gold/15'
                    }`}
                  >
                    <MapPin size={19} strokeWidth={2.5} fill={isPinned ? '#000' : 'none'} />
                    <span className="font-oswald font-bold text-[10px] uppercase tracking-wider leading-none">
                      {isPinned ? 'PINNED' : 'PIN'}
                    </span>
                  </button>

                  {/* 4. MORE */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowReactionPicker(false)
                      setShowMoreMenu((prev) => !prev)
                    }}
                    className={`h-[52px] border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                      showMoreMenu
                        ? 'bg-[#00E5FF] border-black text-black'
                        : 'bg-[#0e1d22] border-[#00E5FF] text-[#00E5FF] hover:bg-[#00E5FF]/15'
                    }`}
                  >
                    <MoreVertical size={19} strokeWidth={2.5} />
                    <span className="font-oswald font-bold text-[10px] uppercase tracking-wider leading-none">
                      MORE
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: VAULT (SAVED MEMES) */}
        {activeTab === 'favorites' && (
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between border-b border-purple/30 pb-3 mb-3">
              <div>
                <h2 className="font-anton text-2xl text-pinkLight uppercase leading-none">
                  MEME VAULT
                </h2>
                <span className="font-oswald text-[11px] text-muted uppercase tracking-wider">
                  {savedMemes.length} / {DEMO_LIMITS.maxVaultSaves} DEMO SAVES
                </span>
              </div>
              <div className="flex gap-1">
                {([2, 3] as const).map((cols) => (
                  <button
                    key={cols}
                    type="button"
                    onClick={() => setVaultCols(cols)}
                    className={`px-2 py-1 border text-xs font-anton ${
                      vaultCols === cols
                        ? 'bg-gold text-black border-black'
                        : 'bg-surface border-purple/50 text-muted'
                    }`}
                  >
                    {cols}X
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mb-3">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={vaultSearch}
                onChange={(e) => setVaultSearch(e.target.value)}
                placeholder="SEARCH VAULT..."
                className="w-full bg-surface border-2 border-purple/50 pl-8 pr-3 py-1.5 font-oswald text-xs uppercase text-text placeholder:text-muted focus:outline-none focus:border-gold"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="bg-surface border border-purple/40 p-2 text-center">
                <span className="font-oswald text-[9px] text-muted uppercase block">VIEWED</span>
                <span className="font-anton text-lg text-purpleLight">{totalSwiped}</span>
              </div>
              <div className="bg-surface border border-gold/40 p-2 text-center">
                <span className="font-oswald text-[9px] text-muted uppercase block">VAULT</span>
                <span className="font-anton text-lg text-gold">{savedMemes.length}</span>
              </div>
              <div className="bg-surface border border-pink/40 p-2 text-center">
                <span className="font-oswald text-[9px] text-muted uppercase block">LIKED</span>
                <span className="font-anton text-lg text-pinkLight">{likedIds.size}</span>
              </div>
            </div>

            <div className="flex gap-2 mb-3">
              {(['all', 'liked'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setVaultFilter(f)}
                  className={`px-3 py-1 border font-oswald text-xs font-bold uppercase ${
                    vaultFilter === f
                      ? 'bg-purple text-white border-black'
                      : 'bg-surface text-muted border-purple/40'
                  }`}
                >
                  {f === 'all' ? `ALL (${savedMemes.length})` : '❤️ LIKED'}
                </button>
              ))}
            </div>

            {filteredVault.length === 0 ? (
              <div className="flex-1 border-2 border-dashed border-purple/40 p-6 flex flex-col items-center justify-center text-center">
                <Bookmark size={26} className="text-purple mb-2" />
                <p className="font-anton text-lg text-text uppercase mb-1">VAULT IS EMPTY</p>
                <p className="font-oswald text-xs text-muted mb-4">
                  Tap VAULT or swipe up on any meme drop to save up to {DEMO_LIMITS.maxVaultSaves}{' '}
                  memes in the demo.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('home')}
                  className="neo-button-primary px-4 py-2 text-xs"
                >
                  GO TO DROPS
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-2.5 max-h-[300px] overflow-y-auto pr-1 ${
                  vaultCols === 2 ? 'grid-cols-2' : 'grid-cols-3'
                }`}
              >
                {filteredVault.map((m) => (
                  <div
                    key={m.id}
                    className="bg-surface border-2 border-purple/60 flex flex-col overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxMeme(m)}
                      className="aspect-square bg-black overflow-hidden block w-full"
                    >
                      <img src={m.url} alt={m.title || 'Saved meme'} className="w-full h-full object-cover" />
                    </button>
                    <div className="flex items-center justify-between p-1.5 border-t border-purple/30">
                      <button
                        type="button"
                        onClick={() => handleDownloadMeme(m)}
                        aria-label="Download saved meme"
                        className="text-purpleLight hover:text-gold p-1"
                      >
                        <Download size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setShareTarget(m)}
                        aria-label="Share saved meme"
                        className="text-gold hover:text-white p-1"
                      >
                        <Share2 size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPinTarget(m)}
                        aria-label="Pin saved meme"
                        className="text-pinkLight hover:text-gold p-1"
                      >
                        <MapPin size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveToVault(m)}
                        aria-label="Remove from Vault"
                        className="text-pink hover:text-white p-1"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MOOD BOARDS */}
        {activeTab === 'boards' && (
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between border-b border-purple/30 pb-3 mb-3">
              <div>
                <span className="font-oswald text-[10px] text-gold uppercase tracking-widest block">
                  YOUR PERSONAL ARCHIVE
                </span>
                <h2 className="font-anton text-2xl text-purpleLight uppercase leading-none">
                  MOOD BOARDS
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (boards.length >= DEMO_LIMITS.maxMoodBoards) {
                    setLimitPrompt({
                      title: `BOARD LIMIT (${DEMO_LIMITS.maxMoodBoards}/${DEMO_LIMITS.maxMoodBoards})`,
                      message:
                        'Web demo supports up to 2 Mood Boards. Install the Android app to unlock custom boards and Unlimited Mood Boards in Pro.',
                      source: 'boards_new_btn',
                    })
                  } else {
                    setShowNewBoardComposer((prev) => !prev)
                  }
                }}
                className="neo-button-primary px-3 py-1.5 text-xs flex items-center gap-1"
              >
                <Plus size={13} />
                NEW BOARD
              </button>
            </div>

            {showNewBoardComposer && (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!newBoardInput.trim()) return
                  const ok = handleCreateBoard(newBoardInput.trim())
                  if (ok) {
                    setNewBoardInput('')
                    setShowNewBoardComposer(false)
                  }
                }}
                className="flex gap-2 mb-3 bg-surface p-2 border border-gold"
              >
                <input
                  type="text"
                  value={newBoardInput}
                  onChange={(e) => setNewBoardInput(e.target.value)}
                  maxLength={24}
                  placeholder="BOARD NAME..."
                  className="flex-1 bg-bg border border-purple/50 px-2.5 py-1.5 font-oswald text-xs text-text focus:outline-none focus:border-gold"
                />
                <button type="submit" className="bg-gold text-black font-anton text-xs px-3">
                  CREATE
                </button>
              </form>
            )}

            <div className="flex flex-wrap gap-2 mb-3">
              <button
                type="button"
                onClick={() => setSelectedBoardFilter('all')}
                className={`px-2.5 py-1 border font-oswald text-xs font-bold uppercase ${
                  selectedBoardFilter === 'all'
                    ? 'bg-purple text-white border-black'
                    : 'bg-surface text-muted border-purple/40'
                }`}
              >
                ALL PINS ({boards.reduce((acc, b) => acc + b.memes.length, 0)})
              </button>
              {boards.map((b) => (
                <div key={b.id} className="inline-flex items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedBoardFilter(b.id)}
                    className={`px-2.5 py-1 border font-oswald text-xs font-bold uppercase ${
                      selectedBoardFilter === b.id
                        ? 'bg-gold text-black border-black'
                        : 'bg-surface text-muted border-gold/40'
                    }`}
                  >
                    {b.name} ({b.memes.length})
                  </button>
                  {b.id !== 'main-vault' && (
                    <button
                      type="button"
                      onClick={() => handleDeleteBoard(b.id)}
                      aria-label={`Delete ${b.name}`}
                      className="ml-1 text-pink hover:text-white p-1"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {allPinnedPairs.length === 0 ? (
              <div className="flex-1 border-2 border-dashed border-gold/40 p-6 flex flex-col items-center justify-center text-center">
                <LayoutGrid size={26} className="text-gold mb-2" />
                <p className="font-anton text-lg text-text uppercase mb-1">NO PINNED MEMES YET</p>
                <p className="font-oswald text-xs text-muted mb-4">
                  Tap PIN on any meme drop to organize it into themed Mood Boards (max{' '}
                  {DEMO_LIMITS.maxMoodBoards} boards in demo).
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('home')}
                  className="neo-button-primary px-4 py-2 text-xs"
                >
                  DROP MEMES
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
                {allPinnedPairs.map(({ board, meme }) => (
                  <div
                    key={`${board.id}-${meme.id}`}
                    className="bg-surface border-2 border-gold/60 relative flex flex-col overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => handleUnpin(board.id, meme.id)}
                      aria-label="Unpin meme"
                      className="absolute top-1.5 right-1.5 z-10 w-6 h-6 bg-pink text-white border border-black flex items-center justify-center"
                    >
                      <X size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxMeme(meme)}
                      className="aspect-square bg-black overflow-hidden block w-full"
                    >
                      <img src={meme.url} alt={meme.title || 'Pinned meme'} className="w-full h-full object-cover" />
                    </button>
                    <div className="p-2 flex items-center justify-between border-t border-gold/25">
                      <span className="font-oswald text-[10px] text-gold uppercase truncate">
                        {board.name}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDownloadMeme(meme)}
                          aria-label="Download pinned meme"
                          className="text-muted hover:text-gold"
                        >
                          <Download size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setShareTarget(meme)}
                          aria-label="Share pinned meme"
                          className="text-muted hover:text-purpleLight"
                        >
                          <Share2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SETTINGS (EXPERIENCE / MEMBERSHIP / PRIVACY) */}
        {activeTab === 'settings' && (
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between border-b border-purple/30 pb-3 mb-3">
              <h2 className="font-anton text-2xl text-text uppercase">APP SETTINGS</h2>
              <span className="bg-purple/20 border border-purple px-2 py-0.5 font-oswald text-[10px] text-purpleLight uppercase tracking-wider">
                CONFIG
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 mb-4">
              {(['experience', 'membership', 'privacy'] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSettingsSubTab(sub)}
                  className={`py-2 border-2 font-anton text-xs uppercase tracking-wider ${
                    settingsSubTab === sub
                      ? 'bg-gold text-black border-black shadow-[2px_2px_0px_#9b30ff]'
                      : 'bg-surface text-muted border-purple/40 hover:text-text'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>

            {settingsSubTab === 'experience' && (
              <div className="space-y-3">
                <div className="bg-surface border border-purple/50 p-3 flex items-center justify-between">
                  <div>
                    <span className="font-anton text-sm text-text uppercase block">
                      CARD RECOIL &amp; SHAKE
                    </span>
                    <span className="font-oswald text-xs text-muted">
                      Visual recoil feedback on double-tap stamps
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRecoilEnabled((v) => !v)}
                    className={`px-3 py-1 border-2 border-black font-anton text-xs ${
                      recoilEnabled ? 'bg-gold text-black' : 'bg-bg text-muted'
                    }`}
                  >
                    {recoilEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="bg-surface border border-purple/50 p-3 flex items-center justify-between">
                  <div>
                    <span className="font-anton text-sm text-text uppercase block">
                      GESTURE TEACHING OVERLAY
                    </span>
                    <span className="font-oswald text-xs text-muted">
                      Show swipe tutorial hand on card #1
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHintsEnabled((v) => !v)}
                    className={`px-3 py-1 border-2 border-black font-anton text-xs ${
                      hintsEnabled ? 'bg-gold text-black' : 'bg-bg text-muted'
                    }`}
                  >
                    {hintsEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="bg-surface border border-purple/50 p-3">
                  <span className="font-anton text-sm text-text uppercase block mb-2">
                    ARCADE FX STYLE
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {FX_STYLES.map((style) => (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => {
                          setFxStyle(style.id)
                          showToast(`FX STYLE: ${style.label}`)
                        }}
                        className={`py-2 px-2 border text-xs font-oswald font-bold uppercase ${
                          fxStyle === style.id
                            ? 'bg-purple text-white border-black'
                            : 'bg-bg text-muted border-purple/40'
                        }`}
                      >
                        {style.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {settingsSubTab === 'membership' && (
              <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                <div className="bg-bg border border-gold/60 p-3 text-center">
                  <span className="font-oswald text-[10px] uppercase tracking-widest text-gold block">
                    CURRENT MODE: WEB DEMO (LIMITED)
                  </span>
                  <p className="font-oswald text-xs text-muted mt-1">
                    Full store packs live inside the Android app on Google Play:
                  </p>
                </div>
                {STORE_PACKS_PREVIEW.map((pack) => (
                  <div
                    key={pack.id}
                    className="bg-surface border-2 border-purple/60 p-3 flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-oswald text-[10px] text-gold font-bold uppercase block">
                        {pack.badge}
                      </span>
                      <span className="font-anton text-base text-text uppercase block">
                        {pack.title} · {pack.price}
                      </span>
                      <span className="font-oswald text-xs text-muted">{pack.desc}</span>
                    </div>
                    <a
                      href={CONFIG.getPlayStoreUrl(`live_drop_store_${pack.id}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-button-primary px-3 py-1.5 text-xs shrink-0"
                    >
                      APP
                    </a>
                  </div>
                ))}
              </div>
            )}

            {settingsSubTab === 'privacy' && (
              <div className="space-y-3">
                <div className="bg-surface border border-purple/50 p-3">
                  <span className="font-anton text-sm text-text uppercase block mb-2">
                    DEMO SESSION FOOTPRINT
                  </span>
                  <div className="grid grid-cols-2 gap-2 font-oswald text-xs text-muted">
                    <span>Drops used: {totalSwiped}/{dropLimit}</span>
                    <span>Vault saves: {savedMemes.length}/{DEMO_LIMITS.maxVaultSaves}</span>
                    <span>Mood Boards: {boards.length}/{DEMO_LIMITS.maxMoodBoards}</span>
                    <span>Downloads: {downloadsUsed}/{DEMO_LIMITS.maxDownloads}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLikedIds(new Set())
                    setReactions({})
                    showToast('CLEARED LIKES & REACTIONS')
                  }}
                  className="w-full bg-surface border-2 border-purple/60 hover:border-gold py-2.5 font-anton text-xs text-text uppercase"
                >
                  CLEAR LIKES &amp; REACTIONS
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSavedMemes([])
                    setBoards([{ id: 'main-vault', name: 'MAIN VAULT', color: 'gold', memes: [] }])
                    showToast('EMPTIED DEMO VAULT & BOARDS')
                  }}
                  className="w-full bg-surface border-2 border-pink/70 hover:bg-pink hover:text-white py-2.5 font-anton text-xs text-pinkLight uppercase transition-colors"
                >
                  EMPTY DEMO VAULT &amp; BOARDS
                </button>

                <div className="flex items-center justify-between pt-2 border-t border-purple/30 font-oswald text-xs uppercase">
                  <Link to="/privacy" className="text-gold underline hover:text-purpleLight">
                    Privacy Policy
                  </Link>
                  <Link to="/terms" className="text-muted underline hover:text-gold">
                    Terms of Service
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ─── Bottom App Navigation Dock (Exact 4 Tabs from App) ─── */}
      <nav
        aria-label="Demo app tabs"
        className="bg-[#18181b] border-t-[3px] border-purple/80 px-3 py-2.5 grid grid-cols-4 gap-2 shrink-0"
      >
        {[
          { key: 'home' as const, label: 'Home', icon: Home },
          { key: 'favorites' as const, label: 'Vault', icon: Bookmark, badge: savedMemes.length },
          { key: 'boards' as const, label: 'Boards', icon: LayoutGrid },
          { key: 'settings' as const, label: 'Settings', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setShowMoreMenu(false)
                setShowReactionPicker(false)
                setActiveTab(tab.key)
              }}
              aria-label={tab.label}
              title={tab.label}
              className={`relative h-11 border-2 flex items-center justify-center transition-all ${
                active
                  ? 'bg-purple text-white border-black shadow-[3px_3px_0px_#f4c300]'
                  : 'bg-surface text-muted border-purple/30 hover:border-gold hover:text-gold'
              }`}
              data-cursor
            >
              <Icon size={20} strokeWidth={2.4} />
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span className="absolute -top-1.5 -right-1 bg-gold text-black border border-black font-anton text-[10px] px-1 leading-tight">
                  {tab.badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Lightbox Preview inside Vault/Boards */}
      {lightboxMeme && (
        <div
          className="fixed inset-0 z-[95] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxMeme(null)}
        >
          <div
            className="max-w-md w-full bg-surface border-[3px] border-purple shadow-[6px_6px_0px_#f4c300] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-anton text-sm text-gold uppercase truncate">
                {lightboxMeme.title || 'Saved Meme'}
              </span>
              <button
                type="button"
                onClick={() => setLightboxMeme(null)}
                className="w-7 h-7 border border-purple bg-bg flex items-center justify-center text-text"
              >
                <X size={15} />
              </button>
            </div>
            <img
              src={lightboxMeme.url}
              alt={lightboxMeme.title || 'Saved meme preview'}
              className="w-full max-h-[65vh] object-contain bg-black"
            />
          </div>
        </div>
      )}

      {/* App Action Modals */}
      <DemoShareModal
        meme={shareTarget}
        onClose={() => setShareTarget(null)}
        onToast={showToast}
      />
      <DemoPinBoardModal
        meme={pinTarget}
        boards={boards}
        onPinToBoard={handlePinToBoard}
        onCreateBoard={handleCreateBoard}
        onClose={() => setPinTarget(null)}
      />
      <DemoReportModal
        meme={reportTarget}
        onSubmitReport={handleSubmitReport}
        onClose={() => setReportTarget(null)}
      />
      {limitPrompt && (
        <DemoLimitModal
          title={limitPrompt.title}
          message={limitPrompt.message}
          sourceLabel={limitPrompt.source}
          onClose={() => setLimitPrompt(null)}
        />
      )}
    </div>
  )
}
