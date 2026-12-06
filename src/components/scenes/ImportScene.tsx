import { Badge } from './parts'
import { at, formatNumber, type SceneProps } from './timeline'
import s from './Scenes.module.css'

const lanes = [150, 240, 330]
const rows = 8

function Gear({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={s.spin}>
        <circle r="13" stroke="#b5b6ff" strokeWidth="6" strokeDasharray="4.2 2.6" fill="none" />
        <circle r="6" fill="#12162f" stroke="#b5b6ff" strokeWidth="2" />
      </g>
    </g>
  )
}

/** A large CSV is split into batches handled by background workers while a formatted XLSX fills up. */
export function ImportScene({ locale }: SceneProps) {
  return (
    <g>
      <path d="M24 120H122L150 148V360H24Z" className={s.card} />
      <path d="M122 120V148H150" stroke="#c2d3ff" strokeWidth="1.5" fill="none" />
      <rect x="40" y="134" width="56" height="26" rx="13" className={s.bright} />
      <text x="68" y="153" textAnchor="middle" fontSize="14" fontWeight="700" fill="#12162f">CSV</text>
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x="42" y={178 + i * 15} width={i % 3 ? 90 : 76} height="5" rx="2.5" className={s.bar} />
      ))}
      <text x="87" y="392" textAnchor="middle" className={s.mono}>{formatNumber(locale, 120000)}</text>

      {lanes.map((y, lane) => (
        <g key={y}>
          <path d={`M164 ${y}H430`} className={s.link} />
          {[0, 1, 2].map((k) => (
            <g key={k} className={s.travel} style={at(0.05 + k * 0.22 + lane * 0.06, 0.16, { '--dx': '214px' })}>
              <rect x="170" y={y - 15} width="44" height="30" rx="7" className={s.card} stroke="#fff" />
              <path d={`M179 ${y - 6}H205M179 ${y}H205M179 ${y + 6}H197`} stroke="#b5b6ff" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          ))}
          <Gear x={456} y={y} />
        </g>
      ))}

      <rect x="164" y="400" width="306" height="12" rx="6" className={s.panel} />
      <rect x="164" y="400" width="306" height="12" rx="6" className={`${s.bright} ${s.grow}`} style={at(0.06, 0.74)} />

      <rect x="496" y="96" width="166" height="300" rx="14" className={s.card} />
      <rect x="496" y="96" width="166" height="42" rx="14" className={s.bright} />
      <text x="579" y="124" textAnchor="middle" fontSize="15" fontWeight="700" fill="#12162f">XLSX</text>
      <path d="M552 138V396M608 138V396" stroke="#2a3070" strokeWidth="1.5" />
      {Array.from({ length: rows }, (_, i) => (
        <g key={i} className={s.in} style={at(0.2 + i * 0.075, 0.03)}>
          <path d={`M496 ${168 + i * 28}H662`} stroke="#2a3070" strokeWidth="1.5" />
          <rect x="508" y={150 + i * 28} width="32" height="7" rx="3.5" className={s.bar} />
          <rect x="564" y={150 + i * 28} width="32" height="7" rx="3.5" className={s.bar} />
          <rect x="620" y={150 + i * 28} width="28" height="7" rx="3.5" className={i % 4 === 1 ? s.bright : s.bar} />
        </g>
      ))}
      <Badge x={656} y={100} r={15} start={0.82} />
    </g>
  )
}
