import { useState } from 'react'
import {
  X,
  Share2,
  Copy,
  Check,
  MapPin,
  Plus,
  ShieldAlert,
  Crown,
  Lock,
  ExternalLink,
} from 'lucide-react'
import { type MemeItem } from '../MemeCard'
import { CONFIG, trackInstallClick } from '../../constants/config'
import { REPORT_REASONS, DEMO_LIMITS } from '../../constants/demoConfig'

export interface MoodBoardItem {
  id: string
  name: string
  color: 'purple' | 'gold' | 'pink'
  memes: MemeItem[]
}

interface ShareModalProps {
  meme: MemeItem | null
  onClose: () => void
  onToast: (msg: string) => void
}

export function DemoShareModal({ meme, onClose, onToast }: ShareModalProps) {
  const [copied, setCopied] = useState(false)
  if (!meme) return null

  const shareText = `💊 Caught this wild drop on MEME CAPSULE! 🔥\n"${meme.title || 'Capsule Drop'}"\n\n📲 Download Meme Capsule on Google Play:\n${CONFIG.playStoreUrl}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      onToast('COPIED SHARE PAYLOAD TO CLIPBOARD!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      onToast('COPY READY IN FULL ANDROID APP')
    }
  }

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Meme Capsule Drop',
          text: shareText,
          url: CONFIG.siteUrl,
        })
        onToast('SHARED DROP!')
      } catch {
        // User cancelled share sheet
      }
    } else {
      handleCopy()
    }
  }

  const dispatchTargets = [
    {
      label: 'WHATSAPP',
      bg: 'bg-[#25D366]',
      text: 'text-black',
      url: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
    },
    {
      label: 'X / TWITTER',
      bg: 'bg-[#121212]',
      text: 'text-gold',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
    },
    {
      label: 'TELEGRAM',
      bg: 'bg-[#229ED9]',
      text: 'text-black',
      url: `https://t.me/share/url?url=${encodeURIComponent(CONFIG.playStoreUrl)}&text=${encodeURIComponent(shareText)}`,
    },
    {
      label: 'INSTAGRAM',
      bg: 'bg-pink',
      text: 'text-white',
      action: handleCopy,
    },
    {
      label: 'DISCORD',
      bg: 'bg-[#5865F2]',
      text: 'text-white',
      action: handleCopy,
    },
    {
      label: 'FACEBOOK',
      bg: 'bg-[#1877F2]',
      text: 'text-white',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(CONFIG.siteUrl)}`,
    },
  ]

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] bg-[#131313] border-t-[3px] sm:border-[3px] border-gold shadow-[6px_6px_0px_#9b30ff] p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-purple/30 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-pink inline-block" />
            <h3 className="font-anton text-xl text-text uppercase tracking-wide">SHARE MEME</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Share Sheet"
            className="w-8 h-8 border-2 border-purple/60 bg-surface flex items-center justify-center text-text hover:text-gold"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-surface border-2 border-purple/50 p-2.5 mb-4">
          <img
            src={meme.url}
            alt={meme.title || 'Meme thumbnail'}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            className="w-12 h-12 object-cover border border-black shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="font-anton text-sm text-text uppercase truncate">
              {meme.title || 'Capsule Drop'}
            </p>
            <span className="font-oswald text-[11px] text-[#34c759] uppercase tracking-wider font-semibold">
              READY TO SHARE
            </span>
          </div>
          <span className="bg-gold text-black font-anton text-xs px-2 py-0.5 border border-black shrink-0">
            HD
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-3">
          {dispatchTargets.map((target) =>
            target.url ? (
              <a
                key={target.label}
                href={target.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${target.bg} ${target.text} border-2 border-black py-2.5 px-2 text-center font-anton text-xs tracking-wider uppercase shadow-[3px_3px_0px_#000] hover:-translate-y-0.5 transition-transform`}
              >
                {target.label}
              </a>
            ) : (
              <button
                key={target.label}
                type="button"
                onClick={target.action}
                className={`${target.bg} ${target.text} border-2 border-black py-2.5 px-2 text-center font-anton text-xs tracking-wider uppercase shadow-[3px_3px_0px_#000] hover:-translate-y-0.5 transition-transform`}
              >
                {target.label}
              </button>
            )
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-2.5">
          <button
            type="button"
            onClick={handleNativeShare}
            className="bg-[#00E5FF] text-black border-2 border-black py-2.5 font-anton text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[3px_3px_0px_#000]"
          >
            <Share2 size={14} />
            QUICKSHARE
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="bg-gold text-black border-2 border-black py-2.5 font-anton text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[3px_3px_0px_#000]"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'COPIED!' : 'COPY PAYLOAD'}
          </button>
        </div>
      </div>
    </div>
  )
}

interface PinBoardModalProps {
  meme: MemeItem | null
  boards: MoodBoardItem[]
  onPinToBoard: (boardId: string, meme: MemeItem) => void
  onCreateBoard: (name: string, meme?: MemeItem) => boolean
  onClose: () => void
}

export function DemoPinBoardModal({
  meme,
  boards,
  onPinToBoard,
  onCreateBoard,
  onClose,
}: PinBoardModalProps) {
  const [newBoardName, setNewBoardName] = useState('')
  if (!meme) return null

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = newBoardName.trim()
    if (!trimmed) return
    const created = onCreateBoard(trimmed, meme)
    if (created) {
      setNewBoardName('')
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] bg-surface border-[3px] border-gold shadow-[6px_6px_0px_#9b30ff] p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-purple/30 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-gold" />
            <h3 className="font-anton text-xl text-gold uppercase tracking-wide">
              PIN TO MOOD BOARD
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Pin Modal"
            className="w-8 h-8 border-2 border-purple/60 bg-bg flex items-center justify-center text-text hover:text-gold"
          >
            <X size={16} />
          </button>
        </div>

        <p className="font-oswald text-xs uppercase tracking-wider text-muted mb-3">
          DEMO LIMIT: {boards.length} / {DEMO_LIMITS.maxMoodBoards} BOARDS USED
        </p>

        <div className="space-y-2.5 mb-5">
          {boards.map((board) => {
            const alreadyPinned = board.memes.some((m) => m.id === meme.id)
            return (
              <button
                key={board.id}
                type="button"
                onClick={() => {
                  onPinToBoard(board.id, meme)
                  onClose()
                }}
                className={`w-full border-2 p-3 flex items-center justify-between transition-colors text-left ${
                  alreadyPinned
                    ? 'border-gold bg-gold/15 text-gold'
                    : 'border-purple/60 bg-bg text-text hover:border-gold'
                }`}
              >
                <div>
                  <span className="font-anton text-base uppercase block">{board.name}</span>
                  <span className="font-oswald text-xs text-muted uppercase">
                    {board.memes.length} {board.memes.length === 1 ? 'MEME' : 'MEMES'}
                  </span>
                </div>
                <span className="font-oswald text-xs font-bold uppercase tracking-wider px-2 py-0.5 border border-current">
                  {alreadyPinned ? 'PINNED ✓' : 'PIN HERE'}
                </span>
              </button>
            )
          })}
        </div>

        <form onSubmit={handleCreate} className="border-t border-purple/30 pt-4">
          <label className="font-oswald text-xs uppercase tracking-wider text-muted block mb-2">
            CREATE NEW BOARD
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newBoardName}
              onChange={(e) => setNewBoardName(e.target.value)}
              maxLength={24}
              placeholder="e.g. WORKPLACE CHAOS"
              className="flex-1 bg-bg border-2 border-purple/60 px-3 py-2 font-oswald text-sm text-text placeholder:text-muted focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="neo-button-primary px-4 py-2 text-xs flex items-center gap-1 whitespace-nowrap"
            >
              <Plus size={14} />
              ADD
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

interface ReportModalProps {
  meme: MemeItem | null
  onSubmitReport: (meme: MemeItem, reason: string, details: string) => void
  onClose: () => void
}

export function DemoReportModal({ meme, onSubmitReport, onClose }: ReportModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>(REPORT_REASONS[0].label)
  const [details, setDetails] = useState('')
  if (!meme) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmitReport(meme, selectedReason, details.trim())
    setDetails('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] bg-surface border-[3px] border-pink shadow-[6px_6px_0px_#f4c300] p-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-pink/40 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <ShieldAlert size={18} className="text-pink" />
            <h3 className="font-anton text-xl text-pink uppercase tracking-wide">REPORT CONTENT</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Report Modal"
            className="w-8 h-8 border-2 border-purple/60 bg-bg flex items-center justify-center text-text hover:text-gold"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {REPORT_REASONS.map((reason) => (
            <label
              key={reason.id}
              className={`block border-2 p-2.5 cursor-pointer transition-colors ${
                selectedReason === reason.label
                  ? 'border-pink bg-pink/15'
                  : 'border-surfaceHigh bg-bg hover:border-purple/60'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <input
                  type="radio"
                  name="report_reason"
                  checked={selectedReason === reason.label}
                  onChange={() => setSelectedReason(reason.label)}
                  className="mt-1 accent-[#dd0061]"
                />
                <div>
                  <span className="font-oswald font-bold text-xs uppercase text-text block">
                    {reason.label}
                  </span>
                  <span className="font-oswald text-xs text-muted">{reason.description}</span>
                </div>
              </div>
            </label>
          ))}

          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={2}
            placeholder="Optional context (demo suppresses this meme from your stack)..."
            className="w-full bg-bg border-2 border-purple/50 p-2.5 font-oswald text-xs text-text placeholder:text-muted focus:outline-none focus:border-pink"
          />

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-purple/60 bg-bg text-text font-anton text-sm uppercase py-2.5 hover:border-gold"
            >
              CANCEL
            </button>
            <button
              type="submit"
              className="flex-1 bg-pink text-white border-2 border-black font-anton text-sm uppercase py-2.5 shadow-[3px_3px_0px_#000]"
            >
              SUBMIT REPORT
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

interface LimitModalProps {
  title: string
  message: string
  sourceLabel: string
  onClose: () => void
}

export function DemoLimitModal({ title, message, sourceLabel, onClose }: LimitModalProps) {
  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/85"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] bg-surface border-[3px] border-gold shadow-[8px_8px_0px_#9b30ff] p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-12 bg-bg border-2 border-gold mx-auto mb-4 flex items-center justify-center shadow-[3px_3px_0px_#dd0061]">
          {title.includes('PRO') ? (
            <Crown size={24} className="text-gold" />
          ) : (
            <Lock size={24} className="text-pink" />
          )}
        </div>

        <span className="font-oswald text-[11px] uppercase tracking-[0.2em] text-purpleLight font-bold block mb-1">
          WEB DEMO CAP REACHED
        </span>
        <h3 className="font-anton text-2xl sm:text-3xl text-gold uppercase mb-3">{title}</h3>
        <p className="font-oswald text-sm sm:text-base text-muted leading-relaxed mb-6">{message}</p>

        <div className="space-y-3">
          <a
            href={CONFIG.getPlayStoreUrl(`live_drop_${sourceLabel}`)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInstallClick(`live_drop_${sourceLabel}`)}
            className="neo-button-primary w-full py-3 text-sm flex items-center justify-center gap-2"
          >
            GET FULL APP ON GOOGLE PLAY
            <ExternalLink size={15} />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="w-full border-2 border-purple/60 bg-bg text-text font-oswald text-xs font-bold uppercase tracking-widest py-2.5 hover:border-gold hover:text-gold transition-colors"
          >
            CONTINUE DEMO
          </button>
        </div>
      </div>
    </div>
  )
}
