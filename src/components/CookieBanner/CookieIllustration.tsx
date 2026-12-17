// Galleta mordida con borde amarillo, dibujada en SVG para que se vea nítida en cualquier pantalla.

// Contorno algo irregular, como el de una galleta horneada
const EDGE =
  'M142.3 80.0C142.8 84.4 140.5 89.1 139.2 93.5C137.8 97.9 136.3 102.3 134.1 106.2C131.8 110.2 128.7 113.8 125.6 117.1C122.5 120.4 119.1 123.7 115.3 126.2C111.5 128.8 107.0 129.9 102.9 132.3C98.8 134.8 95.3 139.3 90.8 140.8C86.3 142.3 80.8 141.9 76.0 141.4C71.2 140.9 66.5 139.0 62.0 137.7C57.4 136.4 52.8 135.3 48.6 133.4C44.3 131.5 40.3 129.0 36.6 126.3C32.9 123.6 29.8 120.3 26.5 117.0C23.2 113.8 19.4 110.6 16.9 106.7C14.4 102.8 11.8 98.3 11.4 93.8C10.9 89.4 13.8 84.5 14.3 80.0C14.8 75.5 13.6 71.1 14.4 66.8C15.1 62.5 16.9 58.2 18.8 54.2C20.6 50.1 22.7 45.9 25.5 42.3C28.3 38.6 31.9 35.4 35.5 32.4C39.2 29.4 42.9 25.7 47.4 24.2C51.8 22.8 57.5 24.3 62.3 23.8C67.1 23.3 71.3 21.9 76.0 21.4C80.7 20.9 85.7 20.1 90.4 20.7C95.1 21.4 99.8 23.3 104.1 25.3C108.4 27.2 112.7 29.7 116.4 32.5C120.2 35.3 123.9 38.5 126.5 42.2C129.2 45.9 130.6 50.5 132.2 54.6C133.8 58.8 134.5 62.9 136.2 67.1C137.9 71.4 141.8 75.6 142.3 80.0Z'

const CHIPS = [
  'M44 44c4-3 10-2 12 2s-1 9-6 10-9-1-9-5 1-5 3-7Z',
  'M82 36c5-2 10 1 10 5s-4 8-9 7-7-4-6-7 2-4 5-5Z',
  'M28 76c3-4 9-4 11 0s0 9-5 9-8-1-8-4 1-3 2-5Z',
  'M66 70c5-3 11 0 11 5s-5 8-10 7-6-5-5-8 2-3 4-4Z',
  'M100 66c4-1 8 2 8 6s-4 7-8 6-6-3-5-6 2-5 5-6Z',
  'M50 104c4-4 11-3 12 2s-3 9-8 9-8-3-7-6 1-3 3-5Z',
  'M86 102c3-3 9-2 10 2s-2 8-7 8-6-3-6-6 1-3 3-4Z',
  'M116 92c3-2 8 0 8 4s-3 6-7 6-5-3-4-5 1-4 3-5Z',
  'M70 126c3-2 7-1 8 2s-1 6-5 6-6-2-5-5 1-2 2-3Z',
  'M22 100c2-2 6-1 6 2s-2 5-5 4-4-2-3-4 1-1 2-2Z',
]

export const CookieIllustration = () => (
  <svg
    viewBox="0 0 160 152"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <radialGradient id="aftos-cookie-dough" cx="42%" cy="38%" r="70%">
        <stop offset="0" stopColor="#EDC07A" />
        <stop offset="0.55" stopColor="#D9A257" />
        <stop offset="1" stopColor="#A9692C" />
      </radialGradient>
      <mask id="aftos-cookie-bite">
        <rect width="160" height="152" fill="#fff" />
        <circle cx="134" cy="40" r="21" fill="#000" />
        <circle cx="146" cy="66" r="16" fill="#000" />
        <circle cx="114" cy="19" r="15" fill="#000" />
      </mask>
      <filter id="aftos-cookie-outline" x="-15%" y="-15%" width="130%" height="130%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="grown" />
        <feFlood floodColor="#FFD758" />
        <feComposite in2="grown" operator="in" result="ring" />
        <feMerge>
          <feMergeNode in="ring" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g filter="url(#aftos-cookie-outline)">
      <g mask="url(#aftos-cookie-bite)">
        <path d={EDGE} fill="url(#aftos-cookie-dough)" />
        <path
          d={EDGE}
          transform="translate(76 80) scale(0.93) translate(-76 -80)"
          fill="none"
          stroke="#9C5F25"
          strokeOpacity="0.35"
          strokeWidth="7"
        />
        <ellipse cx="58" cy="60" rx="14" ry="8" fill="#F4D49A" opacity="0.5" />
        <ellipse cx="96" cy="88" rx="12" ry="6" fill="#B5752F" opacity="0.35" />
        <ellipse cx="44" cy="92" rx="9" ry="5" fill="#B5752F" opacity="0.3" />
        {CHIPS.map((d) => (
          <path key={d} d={d} fill="#4B2814" />
        ))}
        <circle cx="47" cy="46" r="2" fill="#7A4524" />
        <circle cx="84" cy="39" r="1.8" fill="#7A4524" />
        <circle cx="69" cy="72" r="2" fill="#7A4524" />
      </g>
    </g>
    <circle cx="150" cy="30" r="3.4" fill="#D9A257" />
    <circle cx="156" cy="45" r="2.4" fill="#C98E45" />
    <circle cx="143" cy="14" r="1.8" fill="#D9A257" />
  </svg>
)
