import { Badge, Route } from './parts'
import { at } from './timeline'
import s from './Scenes.module.css'

const children = [96, 224, 352]
const systems = ['CRM', 'Marketplace', 'API']

function Toggle({ x, y, start }: { x: number; y: number; start: number }) {
  return (
    <g>
      <rect x={x} y={y} width="34" height="18" rx="9" className={s.panel} />
      <rect x={x} y={y} width="34" height="18" rx="9" className={`${s.bright} ${s.in}`} style={at(start, 0.04)} />
      <circle cx={x + 9} cy={y + 9} r="6" fill="#fff" className={s.slide} style={at(start, 0.04, { '--dx': '16px' })} />
    </g>
  )
}

function Company({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 8} ${y + 10}V${y - 10}H${x + 8}V${y + 10}M${x - 3} ${y - 4}H${x + 3}M${x - 3} ${y + 2}H${x + 3}`} stroke="#c2d3ff" strokeWidth="2" fill="none" />
}

/** A right granted on a group spreads to its subsidiaries, syncs to the connected apps and is logged. */
export function SyncScene() {
  return (
    <g>
      <rect x="20" y="200" width="122" height="64" rx="14" className={s.card} />
      <Company x={48} y={232} />
      <Toggle x={88} y={223} start={0.06} />
      <circle cx="105" cy="232" r="26" className={`${s.halo} ${s.pop}`} style={at(0.06, 0.05)} />

      {children.map((y, i) => (
        <g key={y}>
          <Route d={`M142 232H160V${y + 26}H182`} start={0.11 + i * 0.02} />
          <rect x="182" y={y} width="104" height="52" rx="12" className={s.card} />
          <Company x={206} y={y + 26} />
          <Toggle x={236} y={y + 17} start={0.17 + i * 0.03} />
          <Route d={`M286 ${y + 26}C310 ${y + 26} 306 240 334 240`} start={0.29 + i * 0.02} />
        </g>
      ))}

      <rect x="334" y="176" width="120" height="128" rx="18" className={s.card} />
      <rect x="350" y="192" width="26" height="96" rx="6" className={s.panel} />
      <rect x="386" y="196" width="54" height="9" rx="4.5" className={s.bar} />
      <rect x="386" y="214" width="40" height="9" rx="4.5" className={s.bar} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="386" y={240 + i * 16} width="54" height="10" rx="5" className={`${s.bright} ${s.grow}`} style={at(0.34 + i * 0.03, 0.05)} />
      ))}

      {systems.map((name, i) => {
        const y = 100 + i * 113
        return (
          <g key={name}>
            <Route d={`M454 240C478 240 470 ${y + 27} 490 ${y + 27}`} start={0.44 + i * 0.05} span={0.08} />
            <rect x="490" y={y} width="184" height="54" rx="14" className={s.card} />
            <text x="506" y={y + 34} className={s.text}>{name}</text>
            <Badge x={652} y={y + 27} start={0.51 + i * 0.05} />
          </g>
        )
      })}

      {['09:41', '09:41', '09:42'].map((time, i) => (
        <g key={i} className={s.in} style={at(0.66 + i * 0.04)}>
          <circle cx="342" cy={352 + i * 30} r="4" className={s.bright} />
          <text x="356" y={358 + i * 30} className={s.mono} fontSize="15">{time}</text>
          <rect x="414" y={347 + i * 30} width={58 - i * 12} height="9" rx="4.5" className={s.bar} />
        </g>
      ))}
    </g>
  )
}
