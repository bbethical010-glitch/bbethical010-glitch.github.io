export const DEMO_LIMITS = {
  maxDrops: 10,
  bonusDropsReward: 2,
  maxVaultSaves: 5,
  maxMoodBoards: 2,
  maxDownloads: 2,
} as const

export interface ReactionOption {
  emoji: string
  label: string
}

export const MEME_REACTIONS: ReactionOption[] = [
  { emoji: '💀', label: 'DEAD' },
  { emoji: '🔥', label: 'FIRE' },
  { emoji: '😂', label: 'LMAO' },
  { emoji: '🗿', label: 'BRUH' },
  { emoji: '❤️', label: 'LOVE' },
  { emoji: '👑', label: 'KING' },
  { emoji: '😭', label: 'CRY' },
  { emoji: '🤡', label: 'CLOWN' },
  { emoji: '🤯', label: 'MIND BLOWN' },
  { emoji: '💩', label: 'POOP' },
  { emoji: '💯', label: '100' },
  { emoji: '🫡', label: 'SALUTE' },
]

export const DOUBLE_TAP_STAMPS = ['DANK!', 'SO REAL', 'CERTIFIED'] as const

export const REPORT_REASONS = [
  {
    id: 'offensive_author',
    label: 'OFFENSIVE AUTHOR / USERNAME',
    description: 'Inappropriate or harmful username/handle',
  },
  {
    id: 'hate_speech',
    label: 'HATE SPEECH / HARASSMENT',
    description: 'Attacking individuals, groups, or slurs',
  },
  {
    id: 'nsfw_content',
    label: 'INAPPROPRIATE / NSFW CONTENT',
    description: 'Adult, sexual, or overtly graphic material',
  },
  {
    id: 'violence_danger',
    label: 'VIOLENT OR DANGEROUS CONTENT',
    description: 'Promoting self-harm, weapons, or violence',
  },
  {
    id: 'other',
    label: 'OTHER VIOLATION',
    description: 'Spam, copyright, or other issues',
  },
] as const

export const FX_STYLES = [
  { id: 'classic', label: 'CLASSIC' },
  { id: 'retro', label: 'RETRO SLAM' },
  { id: 'glitch', label: 'NEON GLITCH' },
  { id: 'cassette', label: 'CASSETTE POP' },
] as const

export const STORE_PACKS_PREVIEW = [
  {
    id: 'meme_capsule_pro',
    title: 'COMBO PACK',
    price: '₹199',
    badge: 'BEST VALUE',
    accent: 'gold' as const,
    desc: 'Zero Ads + Unlimited Vault + Unlimited Mood Boards + Triple Drop.',
  },
  {
    id: 'remove_ads_forever',
    title: 'REMOVE ADS',
    price: '₹199',
    badge: 'AD-FREE',
    accent: 'purple' as const,
    desc: 'Strips all screen-transition interstitials across Home, Vault & Boards.',
  },
  {
    id: 'unlimited_mood_boards',
    title: 'UNLIMITED MOOD BOARDS',
    price: '₹49',
    badge: 'CREATOR PASS',
    accent: 'pink' as const,
    desc: 'Create unlimited custom-themed boards to organize your saved drops.',
  },
] as const
