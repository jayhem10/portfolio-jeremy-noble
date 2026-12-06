import { Route } from './parts'
import { at, formatPercent, formatPrice, type SceneProps } from './timeline'
import s from './Scenes.module.css'

function Buyer({ x, letter, start }: { x: number; letter: string; start: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className={s.pop} style={at(start)}>
        <circle cy="140" r="40" className={s.card} />
        <path d="M-13 158V124H13V158M-6 132H-2M2 132H6M-6 141H-2M2 141H6M-6 150H-2M2 150H6" stroke="#c2d3ff" strokeWidth="2" />
        <circle cx="30" cy="110" r="15" className={s.bright} />
        <text x="30" y="116" textAnchor="middle" fontSize="17" fontWeight="700" fill="#12162f">{letter}</text>
      </g>
      <path d="M0 180V228" className={s.link} />
      <g className={s.pop} style={at(start + 0.05)}>
        <rect x="-27" y="228" width="54" height="68" rx="7" className={s.card} />
        <path d="M-15 246H15M-15 258H15M-15 270H5" stroke="#5d66c9" strokeWidth="4" strokeLinecap="round" />
        <circle cx="13" cy="284" r="6" className={s.bright} />
      </g>
    </g>
  )
}

/** One product, two buyers: each agreement yields its own negotiated price. */
export function PricingScene({ locale }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id="pricing-top" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#798bff" /></linearGradient>
        <linearGradient id="pricing-side" x2="0" y2="1"><stop stopColor="#758aff" /><stop offset="1" stopColor="#1c267b" /></linearGradient>
      </defs>
      <Buyer x={90} letter="A" start={0.04} />
      <Buyer x={590} letter="B" start={0.38} />

      <rect x="250" y="96" width="180" height="250" rx="20" className={s.card} />
      <g transform="translate(340 172)" className={s.breathe}>
        <path d="M-48 0 0 -26 48 0 0 26Z" fill="url(#pricing-top)" />
        <path d="M-48 0 0 26V80L-48 54Z" fill="url(#pricing-side)" />
        <path d="M48 0 0 26V80L48 54Z" fill="#232a7a" stroke="#becaff" strokeWidth=".8" />
      </g>
      <rect x="282" y="282" width="116" height="10" rx="5" className={s.bar} />
      <rect x="282" y="304" width="72" height="10" rx="5" className={s.bar} />

      <Route d="M117 262C180 262 200 220 250 220" start={0.14} span={0.12} />
      <Route d="M563 262C500 262 480 220 430 220" start={0.48} span={0.12} />

      <g className={s.pop} style={at(0.28)}>
        <path d="M300 346V380" className={s.link} />
        <rect x="160" y="380" width="170" height="52" rx="26" className={s.card} />
        <circle cx="188" cy="406" r="14" className={s.bright} />
        <text x="188" y="412" textAnchor="middle" fontSize="16" fontWeight="700" fill="#12162f">A</text>
        <text x="212" y="414" className={s.text}>{formatPrice(locale, 12.4)}</text>
      </g>
      <g className={s.pop} style={at(0.62)}>
        <path d="M380 346V380" className={s.link} />
        <rect x="350" y="380" width="170" height="52" rx="26" className={s.card} stroke="#fff" />
        <circle cx="378" cy="406" r="14" className={s.bright} />
        <text x="378" y="412" textAnchor="middle" fontSize="16" fontWeight="700" fill="#12162f">B</text>
        <text x="402" y="414" className={s.text}>{formatPrice(locale, 10.9)}</text>
      </g>
      <g className={s.pop} style={at(0.7)}>
        <rect x="508" y="360" width="78" height="34" rx="17" className={s.bright} />
        <text x="547" y="383" textAnchor="middle" fontSize="17" fontWeight="700" fill="#12162f">{formatPercent(locale, -0.12, true)}</text>
      </g>
    </g>
  )
}
