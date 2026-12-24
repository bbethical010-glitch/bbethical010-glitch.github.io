export interface FallbackMeme {
  url: string
  title: string
  category: string
  rarity: string
}

// Curated backup memes served via the custom Cloudflare CDN domain
const CDN_BASE = 'https://media.memecapsule.wtf'

export const FALLBACK_MEMES: FallbackMeme[] = [
  {
    url: `${CDN_BASE}/C7VeMb0tjUg.jpg`,
    title: 'Capsule Drop #101',
    category: 'Synced',
    rarity: 'Common',
  },
  {
    url: `${CDN_BASE}/Db5adb1w0rf.webp`,
    title: 'Unhinged Drop #102',
    category: 'Synced',
    rarity: 'Rare',
  },
  {
    url: `${CDN_BASE}/DbXOjEERFrR.jpg`,
    title: 'Chaos Vault #103',
    category: 'Synced',
    rarity: 'Epic',
  },
  {
    url: `${CDN_BASE}/DZjBSX5lHFz_2.jpg`,
    title: 'Unhinged Drop #108',
    category: 'Synced',
    rarity: 'Rare',
  },
  {
    url: `${CDN_BASE}/C5_UT-ExBuw.jpg`,
    title: 'Random Capsule Drop #402',
    category: 'Synced',
    rarity: 'Common',
  },
  {
    url: `${CDN_BASE}/Daggq7NjzJX_3.jpg`,
    title: 'Unhinged Drop #205',
    category: 'Everyday Life',
    rarity: 'Common',
  },
  {
    url: `${CDN_BASE}/C-1AoAgSZdK_2.jpg`,
    title: 'Capsule Drop #206',
    category: 'Everyday Life',
    rarity: 'Rare',
  },
  {
    url: `${CDN_BASE}/DZ_zoyFl2ll_2.jpg`,
    title: 'Dank Core #207',
    category: 'Everyday Life',
    rarity: 'Epic',
  },
  {
    url: `${CDN_BASE}/DKIzIp1N67i_4.jpg`,
    title: 'Chaos Drop #208',
    category: 'Pop Culture',
    rarity: 'Common',
  },
  {
    url: `${CDN_BASE}/DZThR9GjcbE_2.jpg`,
    title: 'Capsule Vault #209',
    category: 'Everyday Life',
    rarity: 'Rare',
  },
]
