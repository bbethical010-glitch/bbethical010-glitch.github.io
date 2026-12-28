export interface CanvasDimensions {
  width: number
  height: number
}

interface CachedDimensionEntry {
  width: number
  height: number
  expiresAt: number
}

const DIM_CACHE_STORAGE_KEY = 'mc_meme_dims_cache_v1'
const DIM_CACHE_TTL_MS = 30 * 60 * 1000 // 30 minutes
const DIM_CACHE_MAX_ENTRIES = 200

// In-memory cache for sniffed image natural dimensions (hydrated from sessionStorage)
export const memeDimensionCache = new Map<string, { width: number; height: number }>()
let storageHydrated = false

function hydrateDimensionCache() {
  if (storageHydrated || typeof window === 'undefined') return
  storageHydrated = true
  try {
    const raw = window.sessionStorage.getItem(DIM_CACHE_STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw) as Record<string, CachedDimensionEntry>
    const now = Date.now()
    for (const [url, entry] of Object.entries(parsed)) {
      if (entry && entry.width > 0 && entry.height > 0 && entry.expiresAt > now) {
        memeDimensionCache.set(url, { width: entry.width, height: entry.height })
      }
    }
  } catch {
    // Ignore storage read / JSON errors
  }
}

function persistDimensionCache(url: string, dims: { width: number; height: number }) {
  if (typeof window === 'undefined') return
  try {
    const raw = window.sessionStorage.getItem(DIM_CACHE_STORAGE_KEY)
    const now = Date.now()
    const next: Record<string, CachedDimensionEntry> = raw ? JSON.parse(raw) : {}
    for (const [key, entry] of Object.entries(next)) {
      if (!entry || entry.expiresAt <= now) delete next[key]
    }
    next[url] = { width: dims.width, height: dims.height, expiresAt: now + DIM_CACHE_TTL_MS }
    const keys = Object.keys(next)
    if (keys.length > DIM_CACHE_MAX_ENTRIES) {
      keys
        .sort((a, b) => next[a].expiresAt - next[b].expiresAt)
        .slice(0, keys.length - DIM_CACHE_MAX_ENTRIES)
        .forEach((k) => delete next[k])
    }
    window.sessionStorage.setItem(DIM_CACHE_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota / privacy-mode errors
  }
}

/**
 * Computes viewport-constrained optimal card dimensions verbatim from Meme Capsule APK spec:
 * maxW = min(viewportWidth * 0.88, 380)
 * maxH = min(viewportHeight * 0.52, 460)
 * minW = min(230, maxW)
 * minH = 190
 */
export function computeCanvasDimensions(
  naturalWidth: number,
  naturalHeight: number,
  viewportWidth: number,
  viewportHeight: number
): CanvasDimensions {
  const maxW = Math.min(viewportWidth * 0.88, 380)
  const maxH = Math.min(viewportHeight * 0.52, 460)
  const minW = Math.min(230, maxW)
  const minH = 190

  const safeNaturalWidth = naturalWidth > 0 ? naturalWidth : 400
  const safeNaturalHeight = naturalHeight > 0 ? naturalHeight : 500
  const ratio = safeNaturalWidth / safeNaturalHeight

  let width: number
  let height: number

  if (ratio >= maxW / maxH) {
    // Landscape / Wide Memes: Constrained by Max Width
    width = maxW
    height = maxW / ratio
    if (height < minH) {
      height = minH
      width = Math.min(minH * ratio, viewportWidth * 0.92)
    }
  } else {
    // Portrait / Tall Memes: Constrained by Max Height
    height = maxH
    width = maxH * ratio
    if (width < minW) {
      width = minW
      height = Math.min(minW / ratio, maxH)
    }
  }

  return {
    width: Math.round(width),
    height: Math.round(height),
  }
}

/**
 * Sniffs image natural dimensions and caches them in memory + sessionStorage (30m TTL).
 */
export function sniffImageDimensions(url: string): Promise<{ width: number; height: number }> {
  hydrateDimensionCache()
  if (memeDimensionCache.has(url)) {
    return Promise.resolve(memeDimensionCache.get(url)!)
  }
  return new Promise((resolve) => {
    let resolved = false
    const finish = (dims: { width: number; height: number }, persist = false) => {
      if (resolved) return
      resolved = true
      clearTimeout(timer)
      if (persist) {
        memeDimensionCache.set(url, dims)
        persistDimensionCache(url, dims)
      }
      resolve(dims)
    }

    const timer = setTimeout(() => {
      finish({ width: 400, height: 500 }, false)
    }, 1500)

    const img = new Image()
    img.src = url
    if (img.complete && img.naturalWidth > 0) {
      finish({ width: img.naturalWidth, height: img.naturalHeight }, true)
    } else {
      img.onload = () => {
        finish({ width: img.naturalWidth, height: img.naturalHeight }, true)
      }
      img.onerror = () => {
        finish({ width: 400, height: 500 }, false)
      }
    }
  })
}
