// Iconos de redes en SVG: toman el color del texto (currentColor)

export type SocialNetwork = 'instagram' | 'steam' | 'linkedin' | 'x'

export interface SocialLink {
  network: SocialNetwork
  url: string
  label: string
}

// Redes del estudio (sin X ni TikTok)
export const STUDIO_SOCIALS: SocialLink[] = [
  { network: 'instagram', url: 'https://www.instagram.com/aftos_studio', label: 'Instagram' },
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
