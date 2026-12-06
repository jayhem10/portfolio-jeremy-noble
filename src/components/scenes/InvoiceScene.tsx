import { Badge, Route } from './parts'
import { at } from './timeline'
import s from './Scenes.module.css'

const zones = [
  { x: 56, y: 124, width: 146, height: 46 },
  { x: 178, y: 68, width: 84, height: 32 },
  { x: 56, y: 216, width: 206, height: 88 },
  { x: 150, y: 348, width: 112, height: 40 },
]
const fields = [110, 190, 270, 350]
const TOTAL = 3

/** An invoice is scanned, its fields are pre-filled, and a doubtful total is corrected by a person. */
export function InvoiceScene() {
  return (
    <g>
      <g transform="rotate(-3 155 250)">
        <rect x="40" y="50" width="230" height="400" rx="10" className={s.card} />
        <rect x="60" y="70" width="40" height="40" rx="8" className={s.bright} opacity=".85" />
        <rect x="64" y="136" width="120" height="9" rx="4.5" className={s.bar} />
        <rect x="64" y="152" width="88" height="9" rx="4.5" className={s.bar} />
        <rect x="188" y="80" width="64" height="9" rx="4.5" className={s.bar} />
        <path d="M60 210H250" stroke="#2a3070" strokeWidth="2" />
        {[232, 258, 284].map((y) => (
          <g key={y}>
            <rect x="64" y={y - 4} width="110" height="8" rx="4" className={s.bar} />
            <rect x="206" y={y - 4} width="44" height="8" rx="4" className={s.bar} />
          </g>
        ))}
        <path d="M60 336H250" stroke="#2a3070" strokeWidth="2" />
        <rect x="160" y="362" width="90" height="14" rx="7" className={s.bright} />

        <g className={s.travel} style={at(0.04, 0.2, { '--dy': '380px' })}>
          <rect x="34" y="56" width="242" height="6" rx="3" fill="#fff" />
          <rect x="34" y="40" width="242" height="22" fill="#b5b6ff" opacity=".18" />
        </g>
        {zones.map((zone, i) => (
          <rect key={i} {...zone} rx="8" className={`${s.zone} ${s.pop}`} style={at(0.26 + i * 0.04)} />
        ))}
      </g>

      {fields.map((y, i) => (
        <Route key={y} d={`M268 ${zones[i]!.y + zones[i]!.height / 2}C330 ${zones[i]!.y + 20} 340 ${y + 33} 404 ${y + 33}`} start={0.4 + i * 0.05} />
      ))}

      <rect x="404" y="76" width="256" height="352" rx="18" className={s.card} />
      {fields.map((y, i) => (
        <g key={y}>
          <rect x="424" y={y} width={54 + (i % 2) * 18} height="8" rx="4" className={s.bar} opacity=".7" />
          <rect x="424" y={y + 16} width="196" height="34" rx="9" className={s.panel} />
          <rect x="436" y={y + 29} width={110 - i * 8} height="9" rx="4.5"
            className={`${i === TOTAL ? s.warn : s.bright} ${s.grow}`} style={at(0.46 + i * 0.05, 0.05)} />
          {i === TOTAL
            ? <g className={s.between} style={at(0.66, 0.03, { '--until': 0.78 })}><Badge x={638} y={y + 33} warn /></g>
            : <Badge x={638} y={y + 33} start={0.5 + i * 0.05} />}
        </g>
      ))}
      <rect x="436" y={fields[TOTAL]! + 29} width="86" height="9" rx="4.5" className={`${s.bright} ${s.in}`} style={at(0.78, 0.03)} />
      <Badge x={638} y={fields[TOTAL]! + 33} start={0.79} />
      <g className={s.travel} style={at(0.7, 0.1, { '--dx': '-60px', '--dy': '-50px' })}>
        <path d="M590 444l0 26 7-7 6 12 5-2-6-12 10 0Z" fill="#fff" stroke="#12162f" strokeWidth="1.5" />
      </g>
      <Badge x={648} y={84} r={16} start={0.86} />
    </g>
  )
}
