import type { Locale } from '@/i18n/config'
import { Comet, Ticker } from './scenes/parts'
import { at, formatPercent, formatPrice } from './scenes/timeline'
import scene from './scenes/Scenes.module.css'
import styles from './PersonalProjects.module.css'

const icons = [
  'M1 0H3V1H4V2H7V1H8V0H10V1H9V2H10V3H11V7H10V5H9V7H8V6H3V7H2V5H1V7H0V3H1V2H2V1H1ZM3 3V4H4V3ZM7 3V4H8V3Z',
  'M1 1H4V2H5V3H6V2H7V1H10V2H11V5H10V6H9V7H8V8H7V9H6V10H5V9H4V8H3V7H2V6H1V5H0V2H1Z',
  'M5 0H6V2H7V4H11V5H10V6H9V7H8V9H9V11H8V10H6V9H5V10H3V11H2V9H3V7H2V6H1V5H0V4H4V2H5Z',
]
const consoles = [
  'M-9 -13H9V13H-9ZM-6 -10H6V0H-6Z',
  'M-15 -8H15V8H-15ZM-10 -3H-2V3H-10ZM6 0A3 3 0 1 0 6.1 0Z',
  'M-17 -7H17V7H-17ZM-8 -4H8V4H-8ZM-13 0A2 2 0 1 0 -12.9 0ZM13 0A2 2 0 1 0 13.1 0Z',
]
const valueLine = 'M0 237L65 157L115 190L171 103L222 124L289 37'

function Cartridge({ index }: { index: number }) {
  return (
    <g transform={['', 'translate(0 -6)', 'translate(0 -10)'][index]}>
      <path d="M-91 -100H73L94 -79V100Q94 112 82 112H-81Q-94 112 -94 99V-90Z"
        fill="#252050" stroke="#d2d1ff" strokeWidth="2"/>
      <path d="M-91 -110H73L94 -89V91Q94 102 82 102H-81Q-94 102 -94 91V-98Z"
        fill="url(#game-shell)" stroke="#e1dcff" strokeWidth="2"/>
      <rect x="-86" y="-101" width="172" height="196" rx="10" fill="#0e0e40" opacity=".48" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={'M' + (-65 + 10*i) + ' -91v23m0 143v14'} stroke="#b7baff" strokeWidth="4" opacity=".66" />
      ))}
      <rect x="-76" y="-65" width="152" height="132" rx="8" fill="url(#foil)" stroke="#eceaff" strokeWidth="2" />
      <path d={icons[index]} transform="translate(-44 -39) scale(8)" fill="#16132f" fillRule="evenodd" />
      <path d="M-52 49H52" stroke="#473474" strokeDasharray="2 3 4 2 2 1" strokeWidth="8" />
    </g>
  )
}

/** A small game tile used for the library counter and the shared games. */
function Tile({ x, y, index }: { x: number; y: number; index: number }) {
  return (
    <g>
      <rect x={x - 17} y={y - 17} width="34" height="34" rx="7" fill="url(#foil)" stroke="#eceaff" strokeWidth="1.5" />
      <path d={icons[index]} transform={`translate(${x - 10} ${y - 10}) scale(1.8)`} fill="#16132f" fillRule="evenodd" />
    </g>
  )
}

const poses = ['translate(182 236) rotate(-21) scale(.87)', 'translate(458 236) rotate(21) scale(.87)', 'translate(320 206)']

function Search() {
  return (
    <>
      <rect x="150" y="20" width="300" height="48" rx="24" className={scene.card} />
      <circle cx="178" cy="42" r="8" stroke="#b5b6ff" strokeWidth="2.5" fill="none" />
      <path d="M184 48l7 7" stroke="#b5b6ff" strokeWidth="2.5" strokeLinecap="round" />
      {[30, 20, 36, 24].map((width, i, all) => (
        <rect key={i} x={204 + all.slice(0, i).reduce((a, w) => a + w + 7, 0)} y="39" width={width} height="10" rx="5"
          className={`${scene.bright} ${scene.in}`} style={at(0.03 + i * 0.03, 0.02)} />
      ))}
      {poses.map((pose, i) => (
        <g key={pose} transform={pose}>
          <g className={i === 2 ? scene.between : scene.pop} style={at(0.15 + i * 0.03, 0.05, i === 2 ? { '--until': 0.56 } : undefined)}>
            <Cartridge index={(i + 1) % 3} />
          </g>
        </g>
      ))}
      {consoles.map((glyph, i) => (
        <g key={i} className={scene.pop} style={at(0.26 + i * 0.03)}>
          <rect x={196 + i * 86} y="388" width="76" height="40" rx="20" className={scene.card} />
          {i === 1 && <rect x={196 + i * 86} y="388" width="76" height="40" rx="20" className={`${scene.bright} ${scene.in}`} style={at(0.42, 0.03)} />}
          <path d={glyph} transform={`translate(${234 + i * 86} 408)`} fill="none" stroke={i === 1 ? '#fff' : '#b5b6ff'} strokeWidth="2" />
        </g>
      ))}
      <g className={scene.travel} style={at(0.55, 0.14, { '--dx': '230px', '--dy': '-130px' })}>
        <g transform="translate(320 206) scale(.5)"><Cartridge index={0} /></g>
      </g>
      <g transform="translate(560 70)">
        <rect x="-30" y="-22" width="62" height="62" rx="12" className={scene.card} />
        <Tile x={-6} y={4} index={2} />
        <Tile x={6} y={14} index={1} />
        <Ticker x={0} y={66} anchor="middle" values={['12', '13']} times={[0, 0.69]} />
        <g className={scene.pop} style={at(0.69)}>
          <rect x="18" y="-38" width="40" height="26" rx="13" className={scene.bright} />
          <text x="38" y="-20" textAnchor="middle" fontSize="15" fontWeight="700" fill="#12162f">+1</text>
        </g>
      </g>
    </>
  )
}

function Value({ locale }: { locale: Locale }) {
  const prices = [38, 42, 45].map((price) => formatPrice(locale, price))
  return (
    <>
      <g transform="translate(162 209) rotate(-12) scale(.88)"><g className={scene.pop} style={at(0.02)}><Cartridge index={0} /></g></g>
      <g transform="translate(258 63)">
        {[44, 70, 52, 96, 80, 120, 104].map((height, i) => (
          <rect key={i} x={10 + i * 40} y={286 - height} width="14" height={height} rx="4" fill="#5d66c9" opacity=".55"
            className={scene.rise} style={at(0.06 + i * 0.04, 0.06)} />
        ))}
        <path d={`${valueLine}V286H0Z`} fill="url(#value-area)" className={scene.in} style={at(0.3, 0.06)} />
        <path d={valueLine} pathLength="1" stroke="#e1ecff" strokeLinejoin="round" strokeLinecap="round" strokeWidth="5" className={scene.draw} style={at(0.05, 0.3)} />
        <Comet d={valueLine} start={0.4} span={0.2} />
        <circle cx="289" cy="37" r="9" fill="white" className={scene.pop} style={at(0.35)} />
        <circle cx="289" cy="37" r="22" stroke="white" className={`${scene.breathe} ${scene.in}`} style={at(0.35)} />
        <rect x="152" y="-36" width="118" height="44" rx="22" className={`${scene.card} ${scene.pop}`} style={at(0.36)} />
        <Ticker x={211} y={-7} anchor="middle" values={prices} times={[0.38, 0.6, 0.8]} />
        <g className={scene.pop} style={at(0.82)}>
          <rect x="278" y="-34" width="82" height="32" rx="16" className={scene.bright} />
          <text x="319" y="-12" textAnchor="middle" fontSize="16" fontWeight="700" fill="#12162f">{formatPercent(locale, 0.18, true)}</text>
        </g>
      </g>
      <g className={scene.pop} style={at(0.5)}>
        <rect x="400" y="372" width="200" height="46" rx="23" className={scene.card} />
        <Tile x={428} y={395} index={1} />
        <Ticker x={456} y={402} values={[formatPrice(locale, 1240), formatPrice(locale, 1247)]} times={[0.5, 0.82]} />
      </g>
    </>
  )
}

function Friends() {
  return (
    <>
      {[184, 456].map((x, i) => (
        <g key={x} transform={'translate(' + x + ' 215)'}>
          <g className={scene.pop} style={at(0.02 + i * 0.03)}>
            <circle r="153" fill="#958bff" fillOpacity=".12" stroke="#b6baff" />
            <g transform={'rotate(' + (i ? 12 : -12) + ') scale(.62) translate(' + (i ? 70 : -70) + ' 0)'}><Cartridge index={i} /></g>
          </g>
        </g>
      ))}
      <g className={scene.pop} style={at(0.06)}>
        <rect x="236" y="14" width="168" height="40" rx="20" className={scene.card} />
        <text x="320" y="40" textAnchor="middle" className={scene.mono}>MC-7F3K</text>
      </g>
      <path d="M230 120Q320 70 410 120" className={scene.link} />
      <Comet d="M230 120Q320 70 410 120" start={0.16} span={0.1} />
      <Comet d="M410 120Q320 70 230 120" start={0.26} span={0.1} />
      {[0, 1, 2].map((i) => {
        const y = 160 + i * 52
        return (
          <g key={i}>
            <g className={scene.travel} style={at(0.36 + i * 0.05, 0.14, { '--dx': '-110px' })}><Tile x={430} y={y} index={i} /></g>
            <g className={scene.in} style={at(0.36 + i * 0.05, 0.03)}>
              <g className={scene.slide} style={at(0.36 + i * 0.05, 0.14, { '--dx': '110px' })}><Tile x={210} y={y} index={i} /></g>
            </g>
          </g>
        )
      })}
      <g className={scene.pop} style={at(0.62)}>
        <circle cx="320" cy="350" r="32" fill="#bdbaff" stroke="#fff" />
        <path d={icons[1]} fill="#201238" transform="translate(301 333) scale(2.2)" />
        <circle cx="346" cy="326" r="15" fill="#fff" />
        <text x="346" y="332" textAnchor="middle" fontSize="16" fontWeight="800" fill="#201238">3</text>
      </g>
    </>
  )
}

export function GameCollection({ step, locale }: { step: number; locale: Locale }) {
  return (
    <svg viewBox="0 0 640 440" key={step} className={styles.collection} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="game-shell" x2=".8" y2="1">
          <stop stopColor="#f1f5ff"/><stop offset=".18" stopColor="#9f83ff"/><stop offset=".7" stopColor="#3a30ad"/><stop offset="1" stopColor="#9182ff"/>
        </linearGradient>
        <linearGradient id="foil" x2=".91" y2=".6">
          <stop stopColor="#cabaff"/><stop offset=".32" stopColor="#92c2ff"/><stop offset=".52" stopColor="#fcf7ff"/><stop offset=".72" stopColor="#fdceff"/><stop offset="1" stopColor="#a9b1ff"/>
        </linearGradient>
        <linearGradient id="value-area" x2="0" y2="1">
          <stop stopColor="#afa9ff" stopOpacity=".6"/><stop offset="1" stopColor="#3059ff" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <g transform="translate(320 220) rotate(-14)" stroke="#c6bbff">
        {[0,1,2].map(i => <ellipse key={i} rx={290 + 12*i} ry={105 + i*24} strokeDasharray={i === 1 ? '1 8' : undefined} opacity={i === 1 ? .85 : .3} />)}
      </g>
      {/* The timeline lives on a group: the svg already runs its entrance animation. */}
      <g className={scene.scene}>
        {step === 0 && <Search />}
        {step === 1 && <Value locale={locale} />}
        {step === 2 && <Friends />}
      </g>
    </svg>
  )
}
