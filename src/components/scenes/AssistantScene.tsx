import { Badge, Comet, Route } from './parts'
import { at } from './timeline'
import s from './Scenes.module.css'

const routes = {
  ask: 'M252 150C300 150 290 236 300 244',
  call: 'M376 236C400 236 396 180 420 180',
  query: 'M538 250V318',
  answer: 'M300 260C286 300 280 300 236 300',
}


/** A question reaches a read-only MCP tool, which queries the data and returns an answer with one flagged anomaly. */
export function AssistantScene() {
  return (
    <g>
      <defs>
        <radialGradient id="assistant-core"><stop stopColor="#fff" /><stop offset=".5" stopColor="#b5b6ff" /><stop offset="1" stopColor="#5d68ff" /></radialGradient>
      </defs>

      <rect x="24" y="70" width="246" height="360" rx="20" className={s.card} />
      {[0, 1, 2].map((i) => <circle key={i} cx={46 + i * 16} cy="92" r="4" className={s.bar} />)}
      <g className={s.pop} style={at(0.03)}>
        <rect x="104" y="118" width="148" height="56" rx="18" className={s.panel} stroke="#c2d3ff" />
        <text x="128" y="155" fontSize="26" fontWeight="700" className={s.bright}>?</text>
        <rect x="152" y="136" width="82" height="9" rx="4.5" className={s.bar} />
        <rect x="152" y="152" width="54" height="9" rx="4.5" className={s.bar} />
      </g>
      <g>
        <rect x="40" y="214" width="206" height="196" rx="18" className={`${s.panel} ${s.in}`} style={at(0.62)} />
        {[0, 1, 2].map((i) => {
          const y = 250 + i * 52
          const flagged = i === 1
          return (
            <g key={i} className={s.in} style={at(0.66 + i * 0.04)}>
              <Badge x={68} y={y} warn={flagged} />
              <rect x="92" y={y - 10} width={flagged ? 132 : 112 - i * 10} height="9" rx="4.5" className={flagged ? s.warn : s.bar} />
              <rect x="92" y={y + 5} width="70" height="7" rx="3.5" className={s.bar} opacity=".6" />
            </g>
          )
        })}
        <circle cx="68" cy="302" r="22" className={`${s.halo} ${s.pop}`} stroke="#ffc78a" style={at(0.8)} />
      </g>

      <Route d={routes.ask} start={0.1} />
      <Route d={routes.answer} start={0.56} />

      <g transform="translate(330 250)">
        <g className={s.spin}>
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse key={i} rx="46" ry="22" transform={`rotate(${i * 20})`} stroke="#b3beff" strokeWidth="1.6" strokeDasharray="1 5" strokeLinecap="round" fill="none" />
          ))}
        </g>
        <circle r="17" fill="url(#assistant-core)" className={s.breathe} />
      </g>

      <Route d={routes.call} start={0.2} />
      <rect x="420" y="110" width="236" height="140" rx="18" className={s.card} />
      <rect x="438" y="128" width="58" height="28" rx="14" className={s.bright} />
      <text x="467" y="148" textAnchor="middle" fontSize="15" fontWeight="700" fill="#12162f">MCP</text>
      <text x="438" y="190" className={`${s.mono} ${s.in}`} style={at(0.25)}>list_agreements()</text>
      <g transform="translate(450 222)">
        <path d="M-12 0Q0 -12 12 0Q0 12 -12 0Z" stroke="#b5b6ff" strokeWidth="2" fill="none" />
        <circle r="4" className={s.bright} />
      </g>
      <g transform="translate(488 222)" stroke="#aeb3d6" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M-8 8 6 -6l3 3-14 14H-8Z" />
        <path d="M-13 -13 13 13" stroke="#ffc78a" strokeWidth="2.6" />
      </g>

      <Route d={routes.query} start={0.31} span={0.05} />
      <Comet d="M538 318V250" start={0.45} span={0.05} />
      <Comet d="M420 180C396 180 400 236 376 236" start={0.5} span={0.05} />
      <g transform="translate(538 318)">
        <path d="M-58 0V78A58 16 0 0 0 58 78V0" className={s.card} />
        <ellipse rx="58" ry="16" className={s.card} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x="-36" y={30 + i * 15} width={72 - i * 16} height="7" rx="3.5" className={`${s.bright} ${s.grow}`} style={at(0.37 + i * 0.025, 0.04)} />
        ))}
      </g>
    </g>
  )
}
