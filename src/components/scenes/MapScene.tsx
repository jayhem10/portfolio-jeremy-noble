import type { ReactNode } from 'react'
import { Route } from './parts'
import { at, formatKilometres, type SceneProps } from './timeline'
import s from './Scenes.module.css'

const user = { x: 330, y: 270 }
const nearest = { x: 380, y: 190 }

const networks = [
  { color: '#b5b6ff', pins: [[250, 200], [420, 330], [560, 150], [140, 390]] },
  { color: '#8fc1ff', pins: [[380, 190], [232, 322], [600, 380], [108, 196]] },
  { color: '#e7b8ff', pins: [[300, 352], [470, 232], [560, 300], [176, 120]] },
] as const

/** The third network is filtered out to show how filters narrow the map. */
const HIDDEN = 2

function Shape({ kind, x, y, size = 8, color }: { kind: number; x: number; y: number; size?: number; color: string }) {
  const shapes: ReactNode[] = [
    <circle key="c" cx={x} cy={y} r={size} fill={color} />,
    <rect key="s" x={x - size} y={y - size} width={size * 2} height={size * 2} rx="3" fill={color} />,
    <path key="d" d={`M${x} ${y - size * 1.25}L${x + size * 1.25} ${y}L${x} ${y + size * 1.25}L${x - size * 1.25} ${y}Z`} fill={color} />,
  ]
  return shapes[kind]
}

const inside = (x: number, y: number) => Math.hypot(x - user.x, y - user.y) < 120

/** Branches from several networks: filter one out, locate the user and route to the nearest branch. */
export function MapScene({ locale }: SceneProps) {
  return (
    <g>
      <rect x="20" y="36" width="640" height="428" rx="24" className={s.panel} opacity=".55" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M20 ${110 + i * 26}C160 ${80 + i * 24} 260 ${170 + i * 22} 420 ${120 + i * 25}S600 ${90 + i * 27} 660 ${120 + i * 24}`}
          stroke="#3a4192" strokeWidth="1.4" opacity={0.25 + (i % 4) * 0.12} fill="none" />
      ))}
      <path d="M60 464 300 36M20 330 660 210M420 464 520 36" stroke="#4b53b8" strokeWidth="9" strokeLinecap="round" opacity=".28" />

      {networks.map(({ color }, n) => (
        <g key={n} className={s.pop} style={at(0.03 + n * 0.03)}>
          <g className={n === HIDDEN ? s.fade : undefined} style={n === HIDDEN ? at(0.42, 0.05) : undefined}>
            <rect x={40 + n * 84} y="54" width="74" height="36" rx="18" className={s.card} />
            <Shape kind={n} x={62 + n * 84} y={72} size={7} color={color} />
            <text x={78 + n * 84} y="79" className={s.text} fontSize="19">4</text>
          </g>
        </g>
      ))}

      <circle cx={user.x} cy={user.y} r="120" className={`${s.halo} ${s.pop}`} style={at(0.3, 0.08)} />
      {networks.map(({ color, pins }, n) =>
        pins.map(([x, y], i) => (
          <g key={`${n}-${i}`} className={s.pop} style={at(0.1 + (n * 4 + i) * 0.012)}>
            <g className={n === HIDDEN ? s.fade : undefined} style={n === HIDDEN ? at(0.44, 0.05) : undefined}>
              {n !== HIDDEN && inside(x, y) && <circle cx={x} cy={y} r="17" className={`${s.halo} ${s.pop}`} style={at(0.54 + i * 0.02)} />}
              <Shape kind={n} x={x} y={y} color={color} />
            </g>
          </g>
        )),
      )}

      <g className={s.pop} style={at(0.24)}>
        <circle cx={user.x} cy={user.y} r="20" fill="#fff" opacity=".18" className={s.breathe} />
        <circle cx={user.x} cy={user.y} r="9" fill="#fff" />
      </g>
      <g className={s.in} style={at(0.62)}>
        <Route d={`M${user.x} ${user.y}C${user.x + 6} 236 ${nearest.x - 30} 220 ${nearest.x - 8} ${nearest.y + 12}`} start={0.64} span={0.08} />
      </g>
      <g className={s.pop} style={at(0.73)}>
        <rect x={nearest.x + 20} y={nearest.y - 52} width="100" height="38" rx="19" className={s.bright} />
        <text x={nearest.x + 70} y={nearest.y - 26} textAnchor="middle" fontSize="18" fontWeight="700" fill="#12162f">{formatKilometres(locale, 1.2)}</text>
      </g>
    </g>
  )
}
