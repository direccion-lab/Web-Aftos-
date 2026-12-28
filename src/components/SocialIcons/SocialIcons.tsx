// Iconos de redes en SVG: toman el color del texto (currentColor)

export type SocialNetwork = 'instagram' | 'steam' | 'linkedin' | 'x' | 'tiktok'

export interface SocialLink {
  network: SocialNetwork
  url: string
  label: string
}

// Redes del estudio, en el orden en que se muestran
export const STUDIO_SOCIALS: SocialLink[] = [
  { network: 'x', url: 'https://x.com/Aftos_Studio', label: 'X' },
  { network: 'instagram', url: 'https://www.instagram.com/aftos_studio', label: 'Instagram' },
  { network: 'tiktok', url: 'https://www.tiktok.com/@aftos_studio', label: 'TikTok' },
  {
    network: 'steam',
    url: 'https://store.steampowered.com/app/4352080/Afesis_los_cuatro_peldaos/',
    label: 'Steam',
  },
  {
    network: 'linkedin',
    url: 'https://www.linkedin.com/company/aftos-studio/',
    label: 'LinkedIn',
  },
]

export const STUDIO_EMAIL = 'info@aftosstudio.com'

const PATHS: Record<SocialNetwork, React.ReactNode> = {
  x: (
    <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z" />
  ),
  instagram: (
    <>
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="17.6" cy="6.4" r="1.4" />
    </>
  ),
  tiktok: (
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  ),
  steam: (
    <path d="M11.98 0C5.68 0 .51 4.86.02 11.04l6.43 2.66a3.39 3.39 0 0 1 1.91-.59h.19l2.86-4.15V8.9a4.53 4.53 0 1 1 4.52 4.52h-.1l-4.08 2.91v.17a3.4 3.4 0 0 1-6.75.57L.45 15.7A12 12 0 1 0 11.98 0zM7.54 18.21l-1.47-.61a2.55 2.55 0 1 0 1.4-3.48l1.52.63a1.88 1.88 0 1 1-1.45 3.47zm8.4-5.37a3.02 3.02 0 1 0 0-6.03 3.02 3.02 0 0 0 0 6.03zm0-4.52a1.51 1.51 0 1 1 0 3.02 1.51 1.51 0 0 1 0-3.02z" />
  ),
  linkedin: (
    <>
      <rect x="1.5" y="8.2" width="4.6" height="13.3" rx="0.6" />
      <circle cx="3.8" cy="3.9" r="2.6" />
      <path d="M9 8.2h4.4v1.9c.62-1.15 2.15-2.35 4.43-2.35 4.7 0 5.57 3.07 5.57 7.06v6.69h-4.6v-5.93c0-1.42-.03-3.24-1.98-3.24-1.98 0-2.28 1.54-2.28 3.14v6.03H9z" />
    </>
  ),
}

export const SocialIcon = ({ network, size = 24 }: { network: SocialNetwork; size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    {PATHS[network]}
  </svg>
)
