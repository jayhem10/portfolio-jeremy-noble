import styles from './PersonalProjects.module.css'

const icons = [
  'M1 0H3V1H4V2H7V1H8V0H10V1H9V2H10V3H11V7H10V5H9V7H8V6H3V7H2V5H1V7H0V3H1V2H2V1H1ZM3 3V4H4V3ZM7 3V4H8V3Z',
  'M1 1H4V2H5V3H6V2H7V1H10V2H11V5H10V6H9V7H8V8H7V9H6V10H5V9H4V8H3V7H2V6H1V5H0V2H1Z',
  'M5 0H6V2H7V4H11V5H10V6H9V7H8V9H9V11H8V10H6V9H5V10H3V11H2V9H3V7H2V6H1V5H0V4H4V2H5Z',
]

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

export function GameCollection({ step }: { step: number }) {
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
      {step === 0 && (
        <>
          {['translate(182 236) rotate(-21) scale(.87)', 'translate(458 236) rotate(21) scale(.87)', 'translate(320 206)'].map((pose,i) => (
            <g key={pose} transform={pose}>
              <g className={styles.deal} style={{ animationDelay: .16 * i + 's' }}><Cartridge index={(i+1)%3} /></g>
            </g>
          ))}
        </>
      )}
      {step === 1 && (
        <>
          <g transform="translate(162 209) rotate(-12) scale(.88)"><g className={styles.deal}><Cartridge index={0} /></g></g>
          <g transform="translate(258 63)">
            <path d="M0 237L65 157L115 190L171 103L222 124L289 37V286H0Z" fill="url(#value-area)" className={styles.fill} />
            <path d="M0 237L65 157L115 190L171 103L222 124L289 37" stroke="#e1ecff" strokeLinejoin="round" strokeLinecap="round" strokeWidth="5" pathLength="1" className={styles.line} />
            <circle cx="289" cy="37" r="9" fill="white" className={styles.fill} />
            <circle cx="289" cy="37" r="22" stroke="white" className={styles.fill} />
          </g>
        </>
      )}
      {step === 2 && (
        <>
          {[184,456].map((x,i) => (
            <g key={x} transform={'translate(' + x + ' 215)'}>
              <circle r="153" fill="#958bff" fillOpacity=".12" stroke="#b6baff" />
              <g transform={'rotate(' + (i ? 12 : -12) + ') scale(.78)'}><g className={styles.deal}><Cartridge index={i} /></g></g>
            </g>
          ))}
          <g className={styles.fill}>
            <circle cx="320" cy="212" r="38" stroke="#fff" fill="#bdbaff" />
            <path d={icons[1]} fill="#201238" transform="translate(298 191) scale(4)" />
          </g>
        </>
      )}
    </svg>
  )
}
