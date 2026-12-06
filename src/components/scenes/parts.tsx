import { at } from './timeline'
import s from './Scenes.module.css'

type Timing = { start: number; span?: number }

/** A light pulse travelling once along `d` at the given point of the loop. */
export function Comet({ d, start, span = 0.07 }: { d: string } & Timing) {
  return <path d={d} pathLength="100" className={`${s.signal} ${s.comet}`} style={at(start, span)} />
}

/** A dotted connection, optionally crossed by a pulse. */
export function Route({ d, start, span }: { d: string } & Partial<Timing>) {
  return (
    <>
      <path d={d} className={s.link} />
      {start !== undefined && <Comet d={d} start={start} span={span} />}
    </>
  )
}

/** Status badge: a check mark, or an exclamation mark for something that needs attention. */
export function Badge({ x, y, start, warn = false, r = 12 }: { x: number; y: number; start?: number; warn?: boolean; r?: number }) {
  return (
    <g className={start === undefined ? undefined : s.pop} style={start === undefined ? undefined : at(start)}>
      <circle cx={x} cy={y} r={r} className={warn ? s.warn : s.bright} />
      {warn
        ? <text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="800" fill="#12162f">!</text>
        : <path d={`M${x - 6} ${y}l4 4 8-8`} stroke="#12162f" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  )
}

/** Swaps a value at each change point: `values[i]` is shown from `times[i]` until the next one. */
export function Ticker({ x, y, values, times, className, anchor = 'start' }: {
  x: number; y: number; values: string[]; times: number[]; className?: string; anchor?: 'start' | 'middle' | 'end'
}) {
  return values.map((value, i) => (
    <text key={value} x={x} y={y} textAnchor={anchor} className={`${className ?? s.text} ${i === values.length - 1 ? s.in : s.between}`}
      style={at(times[i]!, 0.02, i === values.length - 1 ? undefined : { '--until': times[i + 1]! })}>{value}</text>
  ))
}
