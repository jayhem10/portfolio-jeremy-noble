import Image from 'next/image'
import type { Locale } from '@/i18n/config'
import room from '@/assets/media/homehub.webp'
import { Badge, Comet, Route, Ticker } from './scenes/parts'
import { at, formatCelsius, formatPercent } from './scenes/timeline'
import scene from './scenes/Scenes.module.css'
import styles from './PersonalProjects.module.css'

const lamp = { x: 356, y: 128 }
const sensor = { x: 151, y: 199 }
const dock = { x: 413, y: 295 }
const cleaningPath = 'M413 295L344 320L240 284L204 301L315 340'

/** Each colour is shown between two points of the step, while the panel tracks the same choice. */
const colours = [
  { id: 'warm', glow: '#ffcf96', edge: '#ff9b5c', from: 0.03, until: 0.32 },
  { id: 'cool', glow: '#b8e8ff', edge: '#7499ff', from: 0.3, until: 0.56 },
  { id: 'violet', glow: '#dcb8ff', edge: '#9a6bff', from: 0.54, until: 0.78 },
]

function Lights() {
  return (
    <>
      <defs>
        {colours.map(({ id, glow, edge }) => (
          <radialGradient key={id} id={`lamp-${id}`}>
            <stop stopColor="#fff" stopOpacity=".94" />
            <stop offset=".36" stopColor={glow} stopOpacity=".7" />
            <stop offset="1" stopColor={edge} stopOpacity="0" />
          </radialGradient>
        ))}
        {colours.map(({ id, edge }) => (
          <radialGradient key={id} id={`tint-${id}`}>
            <stop stopColor={edge} stopOpacity=".8" />
            <stop offset=".6" stopColor={edge} stopOpacity=".45" />
            <stop offset="1" stopColor={edge} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      {/* Tints the whole room: a separate group, since a blend mode nested in another one stays isolated. */}
      <g className={styles.tint}>
        {colours.map(({ id, from, until }) => (
          <ellipse key={id} cx="330" cy="210" rx="300" ry="220" fill={`url(#tint-${id})`} className={scene.between} style={at(from, 0.04, { '--until': until })} />
        ))}
      </g>
      <g className={styles.intensity}>
        {colours.map(({ id, from, until }) => (
          <g key={id} className={scene.between} style={at(from, 0.04, { '--until': until })}>
            <ellipse cx="356" cy="159" rx="119" ry="128" fill={`url(#lamp-${id})`} />
            <path d="M338 126L260 285Q362 330 467 275L375 126Z" fill={`url(#lamp-${id})`} opacity=".65" />
          </g>
        ))}
      </g>
      <Route d={`M${lamp.x} ${lamp.y}L300 72H196`} start={0.02} />
      <circle cx={lamp.x} cy={lamp.y} r="12" fill="#10132c99" stroke="white" />
      <circle cx={lamp.x} cy={lamp.y} r="5" fill="white" />

      {/* Control panel: brightness slider, colour swatches and the "all off" button. */}
      <g transform="translate(40 24)">
        <rect width="156" height="98" rx="16" className={scene.card} />
        <g transform="translate(22 28)" stroke="#ffd9a0" strokeWidth="2" strokeLinecap="round">
          <circle r="5" fill="#ffd9a0" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => <path key={angle} d="M0 -9V-12" transform={`rotate(${angle})`} />)}
        </g>
        <rect x="40" y="24" width="102" height="8" rx="4" className={scene.panel} />
        <rect x="40" y="24" width="102" height="8" rx="4" fill="#fff" className={styles.level} />
        {colours.map(({ id, glow, from, until }, i) => (
          <g key={id}>
            <circle cx={30 + i * 28} cy="68" r="9" fill={glow} />
            <circle cx={30 + i * 28} cy="68" r="14" className={`${scene.halo} ${scene.between}`} stroke="#fff" style={at(from, 0.03, { '--until': until })} />
          </g>
        ))}
        <circle cx="130" cy="68" r="14" className={scene.card} />
        <circle cx="130" cy="68" r="14" className={`${scene.bright} ${scene.in}`} style={at(0.78, 0.02)} />
        <path d="M125 63A7 7 0 1 0 135 63M130 59V68" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
    </>
  )
}

function Sensors({ locale }: { locale: Locale }) {
  const times = [0.04, 0.36, 0.6]
  return (
    <>
      <g transform={`translate(${sensor.x} ${sensor.y})`} stroke="#d6fbff" strokeWidth="2">
        {[0, 1, 2].map((i) => <circle className={styles.wave} style={{ animationDelay: i * 0.54 + 's' }} key={i} r={19 + 12 * i} />)}
      </g>
      <Route d={`M${sensor.x} ${sensor.y}L124 152`} start={0.02} />
      <circle cx={sensor.x} cy={sensor.y} r="12" fill="#10132c99" stroke="white" />
      <circle cx={sensor.x} cy={sensor.y} r="5" fill="white" />

      <rect x="16" y="22" width="222" height="130" rx="16" className={scene.card} />
      <rect x="16" y="22" width="222" height="130" rx="16" fill="none" stroke="#ffc78a" strokeWidth="2.5" className={scene.in} style={at(0.62, 0.02)} />
      <path d="M40 62V44a4 4 0 0 1 8 0V62a8 8 0 1 1-8 0Z" stroke="#ffb59a" strokeWidth="2" fill="none" />
      <circle cx="44" cy="69" r="4" fill="#ffb59a" />
      <Ticker x={62} y={68} values={[21.4, 21.6, 21.9].map((v) => formatCelsius(locale, v))} times={times} />
      <path d="M44 96C44 96 36 106 36 112A8 8 0 0 0 52 112C52 106 44 96 44 96Z" stroke="#9fd3ff" strokeWidth="2" fill="none" />
      <Ticker x={62} y={124} values={[0.48, 0.57, 0.67].map((v) => formatPercent(locale, v))} times={times} />
      <path d="M150 74H226" stroke="#ffc78a" strokeWidth="1.6" strokeDasharray="4 4" />
      <path d="M150 132L164 126L178 128L192 112L208 96L226 66" pathLength="1" stroke="#9fd3ff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none"
        className={scene.draw} style={at(0.04, 0.58)} />
      <Badge x={232} y={28} start={0.64} warn />

      <g className={scene.pop} style={at(0.7)}>
        <rect x="300" y="24" width="174" height="54" rx="16" className={scene.card} stroke="#ffc78a" />
        <path d="M322 58V46a8 8 0 0 1 16 0V58l3 3H319ZM327 64a3 3 0 0 0 6 0" stroke="#ffc78a" strokeWidth="2" fill="none" strokeLinejoin="round" />
        <rect x="352" y="40" width="96" height="9" rx="4.5" className={scene.warn} />
        <rect x="352" y="56" width="64" height="8" rx="4" className={scene.bar} />
      </g>
    </>
  )
}

function Vacuum() {
  return (
    <>
      <path d={cleaningPath} pathLength="1" stroke="#ebfaff" strokeWidth="2" fill="none" className={scene.draw} style={at(0.12, 0.62)} />
      <Route d={`M${dock.x} ${dock.y}L430 332`} />
      <Comet d={`M430 332L${dock.x} ${dock.y}`} start={0.07} span={0.05} />
      <circle cx={dock.x} cy={dock.y} r="12" fill="#10132c99" stroke="white" />
      <g className={scene.along} style={{ ...at(0.12, 0.62), offsetPath: `path("${cleaningPath}")` }}>
        <ellipse cy="6" rx="24" ry="10" fill="#121435" stroke="#8192ff" />
        <ellipse rx="24" ry="10" fill="#d2deff" stroke="white" />
        <ellipse cx="6" cy="-1" rx="7" ry="3" fill="#393d96" />
      </g>

      <rect x="372" y="332" width="162" height="50" rx="16" className={scene.card} />
      <circle cx="396" cy="357" r="13" className={scene.bright} />
      <path d="M392 350V364L403 357Z" fill="#12162f" />
      <circle cx="396" cy="357" r="21" className={`${scene.halo} ${scene.pop}`} style={at(0.03, 0.04)} />
      <text x="416" y="363" fontSize="15" fill="#f6f9ff">Python · FastAPI</text>
      <Badge x={528} y={334} start={0.8} />
    </>
  )
}

export function HomeNetwork({ step, locale }: { step: number; locale: Locale }) {
  return (
    <span className={styles.home} data-step={step} aria-hidden="true">
      <Image src={room} alt="" sizes="(min-width:900px) 50vw, 94vw" placeholder="blur" />
      {step >= 0 && (
        <svg key={step} viewBox="0 0 600 400" fill="none" className={scene.scene}>
          {step === 0 && <Lights />}
          {step === 1 && <Sensors locale={locale} />}
          {step === 2 && <Vacuum />}
        </svg>
      )}
    </span>
  )
}
