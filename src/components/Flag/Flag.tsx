import { useId } from 'react'

// Banderas dibujadas en SVG: se ven igual en Windows, Mac y móvil
// (los emojis de banderas no salen en Windows).
export type FlagCode = 'es' | 'gb' | 'ru'

interface FlagProps {
  code: FlagCode
  width?: number
}

export const Flag = ({ code, width = 22 }: FlagProps) => {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const height = Math.round((width * 2) / 3)
  const common = {
    width,
    height,
    focusable: false,
    style: {
      display: 'block',
      flex: 'none',
      borderRadius: 3,
      boxShadow: '0 0 0 1px rgba(0,0,0,0.15)',
    },
  } as const

  if (code === 'es') {
    return (
      <svg {...common} aria-hidden="true" viewBox="0 0 750 500">
        <rect width="750" height="500" fill="#AA151B" />
        <rect y="125" width="750" height="250" fill="#F1BF00" />
      </svg>
    )
  }

  if (code === 'ru') {
    return (
      <svg {...common} aria-hidden="true" viewBox="0 0 9 6">
        <rect width="9" height="2" fill="#FFFFFF" />
        <rect y="2" width="9" height="2" fill="#0039A6" />
        <rect y="4" width="9" height="2" fill="#D52B1E" />
      </svg>
    )
  }

  // Reino Unido (Union Jack), recortada al centro para el formato 3:2
  const clip = `${id}-flag-clip`
  const diag = `${id}-flag-diag`
  return (
    <svg {...common} aria-hidden="true" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice">
      <clipPath id={clip}>
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id={diag}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath={`url(#${diag})`}
          stroke="#C8102E"
          strokeWidth="4"
        />
        <path d="M30,0 v30 M0,15 h60" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  )
}
