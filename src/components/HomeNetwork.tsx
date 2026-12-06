import Image from 'next/image'
import room from '@/assets/media/homehub.webp'
import styles from './PersonalProjects.module.css'

const devices = [
  { via: 'Wi-Fi · Shelly', x: 356, y: 128, route: 'M356 128 L419 60 H529', tagX: 470, tagY: 60 },
  { via: 'Bluetooth · Shelly', x: 151, y: 199, route: 'M151 199 L100 124 H24', tagX: 102, tagY: 124 },
  { via: 'Python · FastAPI', x: 413, y: 295, route: 'M413 295 L494 345 H568', tagX: 510, tagY: 345 },
]

export function HomeNetwork({ step }: { step: number }) {
  const device = devices[step]
  return (
    <span className={styles.home} data-step={step} aria-hidden="true">
      <Image src={room} alt="" sizes="(min-width:900px) 50vw, 94vw" placeholder="blur" />
      {device && (
        <svg key={step} viewBox="0 0 600 400" fill="none">
          <defs>
            <radialGradient id="lamp-light">
              <stop stopColor="#fff" stopOpacity=".94" />
              <stop offset=".36" stopColor="#b8e8ff" stopOpacity=".65" />
              <stop offset="1" stopColor="#7499ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {step === 0 && (
            <g className={styles.lamp}>
              <ellipse cx="356" cy="159" rx="119" ry="128" fill="url(#lamp-light)" />
              <path d="M338 126L260 285Q362 330 467 275L375 126Z" fill="url(#lamp-light)" opacity=".65" />
            </g>
          )}
          {step === 1 && (
            <g transform="translate(151 199)" stroke="#d6fbff" strokeWidth="2">
              {[0,1,2].map(i => <circle className={styles.wave} style={{ animationDelay: i * .54 + 's' }} key={i} r={19 + 12 * i} />)}
            </g>
          )}
          {step === 2 && (
            <g>
              <path className={styles.sweep} d="M413 295L344 320L240 284L204 301L315 340" pathLength="1" stroke="#ebfaff" strokeWidth="2" />
              <g className={styles.robot}>
                <ellipse cy="6" rx="24" ry="10" fill="#121435" stroke="#8192ff" />
                <ellipse rx="24" ry="10" fill="#d2deff" stroke="white" />
                <ellipse cx="6" cy="-1" rx="7" ry="3" fill="#393d96" />
              </g>
            </g>
          )}
          <path className={styles.trace} d={device.route} stroke="#dbebff" strokeWidth="1.6" pathLength="1" />
          <circle cx={device.x} cy={device.y} r="12" fill="#10132c99" stroke="white" />
          <circle cx={device.x} cy={device.y} r="5" fill="white" />
          <g className={styles.tag}>
            <rect x={device.tagX-82} y={device.tagY-20} width="164" height="40" rx="20" stroke="#c2d3ff" fill="#12162f" />
            <text x={device.tagX} y={device.tagY+6} fill="#f6f9ff" fontSize="17" textAnchor="middle">{device.via}</text>
          </g>
        </svg>
      )}
    </span>
  )
}
