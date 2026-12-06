import type { LocalizedProject } from '@/content/portfolio'
import styles from './ProjectPicture.module.css'

function Systems() {
  return (
    <>
      <defs>
        <linearGradient id="roof" x2="1" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#798bff"/></linearGradient>
        <linearGradient id="wall" x2="0" y2="1"><stop stopColor="#758aff"/><stop offset="1" stopColor="#1c267b"/></linearGradient>
        <linearGradient id="shade" x2="1" y2="1"><stop stopColor="#323992"/><stop offset="1" stopColor="#101536"/></linearGradient>
        <pattern id="mesh" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#dbe5ff"/></pattern>
        <g id="module" stroke="#becaff" strokeWidth=".8">
          <path d="M-52 0 0 29V87L-52 58Z" fill="url(#wall)"/>
          <path d="M52 0 0 29V87L52 58Z" fill="url(#shade)"/>
          <path d="M-52 0 0 -29 52 0 0 29Z" fill="url(#roof)"/>
          <path d="M52 0 0 29V87L52 58Z" fill="url(#mesh)" opacity=".53"/>
        </g>
      </defs>
      {Array.from({length: 3}, (_, level) => (
        <g key={level} className={styles.layer}>
          {Array.from({length: 9}, (_, n) => {
            const x = n % 3, y = Math.floor(n / 3)
            return <use key={n} href="#module" x={340+(x-y)*60} y={227+(x+y-2)*34+(1-level)*90} />
          })}
        </g>
      ))}
    </>
  )
}

function Flow() {
  return (
    <>
      <defs>
        <linearGradient id="wave"><stop stopColor="#7883ff" stopOpacity="0"/><stop offset=".27" stopColor="#8d8bff"/><stop offset=".5" stopColor="#fff"/><stop offset=".76" stopColor="#799dff"/><stop offset="1" stopColor="#5d68ff" stopOpacity="0"/></linearGradient>
      </defs>
      {Array.from({length: 85}, (_, i) => {
        const y = (i-42)*4
        return <path key={i} transform="translate(0 48) scale(1 .9)" d={`M0 ${250+y} C160 ${-55+y*.65} 200 ${495-y} 340 250 S530 ${80+y*1.6} 680 ${240+y}`}
          stroke="url(#wave)" strokeWidth={i%7 ? 1.65 : 2.4} strokeDasharray={i%7 ? '1 5' : '1 12'} strokeLinecap="round"/>
      })}
    </>
  )
}

function Topography() {
  return (
    <g transform="translate(0 15)">
      {Array.from({ length: 55 }, (_, row) => {
        const y = 112 + row * 5.4
        const rise = (center: number) => Math.exp(-(((row - center) / 13) ** 2))
        const a = y - 176 * rise(20)
        const b = y - 212 * rise(35)
        return <path key={row}
          d={`M48 ${y+45} C120 ${y+10} 139 ${a} 214 ${a} S316 ${y} 352 ${y} S441 ${b} 490 ${b} S578 ${y+4} 635 ${y-17}`}
          stroke="url(#spectrum-map)" strokeWidth="2" opacity={.3 + .68 * rise(26)} />
      })}
      {[[212,47],[350,238],[490,89]].map(([x,y],i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 -36V0" stroke="#d0cbff" strokeWidth="2"/>
          <circle cy="-36" r="7" fill="white" />
          <circle cy="-36" r="18" stroke="#b3baff" strokeWidth="2" className={styles.ping} />
        </g>
      ))}
    </g>
  )
}

function Access() {
  return (
    <g transform="translate(340 250)">
      {Array.from({length:17}, (_,i) => (
        <circle key={i} className={styles.ring} r={90+i*8.5} strokeWidth={i%3===0 ? 5 : 2}
          transform={`rotate(${37*i})`} stroke={i%2 ? '#8186ff' : '#d1daff'}
          strokeDasharray={i%3===0 ? '2 11' : '68 12 146 50'} opacity={1-i*.035} />
      ))}
      <path d="M-14 2A33 33 0 1 1 14 2L26 54H-26Z" fill="url(#spectrum-access)" />
    </g>
  )
}

function DataGrid() {
  return (
    <g transform="translate(340 250) skewY(-12)">
      <defs>
        <linearGradient id="rows" gradientUnits="userSpaceOnUse" x2="450" href="#spectrum-volume" y2="0" />
      </defs>
      {Array.from({ length: 21 }, (_, row) => (
        <g key={row} transform={`translate(-225 ${(row - 10) * 16})`}>
          <path d="M0 0H450" stroke="#737cfc" strokeWidth="7" strokeLinecap="round" strokeDasharray="0 15" opacity=".38" />
          <path d="M0 0H450" stroke="url(#rows)" strokeWidth="7" strokeLinecap="round"
            strokeDasharray="0 15" className={styles.batch} style={{ animationDelay: -row * .115 + 's' }}
            opacity={.35 + .65 * (1 + Math.cos(row * .65)) / 2} />
        </g>
      ))}
    </g>
  )
}

function Assistant() {
  return (
    <g transform="translate(340 250)">
      {[0, 120, 240].map(angle => (
        <g key={angle} transform={`rotate(${angle})`}>
          {Array.from({ length: 17 }, (_, i) => (
            <path key={i} d={`M0 0 C${-150 + i * 8} -50 ${-90 + i * 10} -145 0 -196`}
              stroke={i % 3 ? '#9096ff' : '#f2eaff'} strokeWidth="2.6" strokeLinecap="round"
              strokeDasharray="1 9" className={styles.stream} style={{ animationDelay: -i * .19 + 's' }} />
          ))}
          <circle cy="-196" r="26" stroke="#9eacff" strokeWidth="2" strokeDasharray="2 5" />
          <circle cy="-196" r="9" fill="#edeaff" />
        </g>
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} rx="81" ry="42" transform={`rotate(${i * 11.25})`}
          stroke="#b3beff" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
      ))}
      <circle r="34" fill="url(#spectrum-assistant)" />
    </g>
  )
}

const scenes = { map: Topography, access: Access, volume: DataGrid, assistant: Assistant, systems: Systems, flow: Flow }

export function ProjectPicture({ media }: { media: LocalizedProject['media'] }) {
  const Scene = scenes[media.kind]
  return (
    <svg role="img" aria-label={media.alt} viewBox="0 0 680 500" className={styles.art}>
      <defs>
        <linearGradient id={'spectrum-' + media.kind} x2="1" y2=".45">
          <stop stopColor="#6268ff" /><stop offset=".55" stopColor="#ececff" /><stop offset="1" stopColor="#9083fc" />
        </linearGradient>
      </defs>
      <Scene />
    </svg>
  )
}
