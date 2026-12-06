import type { LocalizedPortfolio } from '@/content/portfolio'
import type { Dictionary } from '@/i18n/dictionaries'
import type { CSSProperties } from 'react'
import { AccentLastWord } from './AccentLastWord'
import { McpExplorer } from './McpExplorer'
import styles from './McpProject.module.css'

const locations = [[50, 9], [88, 38], [74, 85], [26, 85], [12, 38]] as const

type Props = { project: LocalizedPortfolio['mcp']; dict: Dictionary }

export function McpProject({ project, dict }: Props) {
  return (
    <section id={dict.sections.mcp.id} tabIndex={-1} aria-labelledby="mcp-title" className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <h2 className="section-title" id="mcp-title"><AccentLastWord text={project.title} /></h2>
          <p>{project.summary}</p>
        </div>
        <fieldset className={styles.explorer}>
          <legend className="sr-only">{project.legend}</legend>
          <McpExplorer>
            <div data-orbit="" className={styles.chart} aria-hidden="true">
              <svg viewBox="0 0 500 500" fill="none">
                <circle cx="250" cy="250" r="201" stroke="#abafff" strokeDasharray="1 6" />
                <circle cx="250" cy="250" r="166" stroke="#858cff" opacity=".25" />
                <path d="M250 45 370 425 60 190 440 190 130 425Z" stroke="#7c84e2" opacity=".25" />
                <g className={styles.core}>
                  {Array.from({ length: 36 }, (_, i) => (
                    <ellipse key={i} cx="250" cy="250" rx="118" ry="52" stroke={i % 3 ? '#899eff' : '#e8e7ff'}
                      strokeWidth="1.8" strokeDasharray="1 4" transform={'rotate(' + i * 5 + ' 250 250)'} />
                  ))}
                  <g className={styles.stars}>
                    {Array.from({ length: 9 }, (_, i) => (
                      <circle key={i} cx="250" cy="250" r={75 + 8 * i} stroke={i % 2 ? '#89bfff' : '#dbbaff'}
                        strokeWidth={i % 3 + 1} strokeLinecap="round" strokeDasharray="0.2 13 0.2 31 0.2 4" />
                    ))}
                  </g>
                </g>
              </svg>
              <span>MCP</span>
            </div>
            {project.topics.map(({ name, question, text, tech }, i) => {
              const [x, y] = locations[i]!
              const id = 'topic-' + i
              return (
                <div key={name} className={styles.topic} style={{ '--x': x + '%', '--y': y + '%' } as CSSProperties}>
                  <div className={styles.position}>
                    <input type="radio" name="mcp-topic" id={id} defaultChecked={i === 0} aria-describedby={id + '-detail'} />
                    <svg aria-hidden="true" viewBox="0 0 500 500" fill="none">
                      <line className={styles.signal} pathLength="100" x1={250 + (x - 50) * 2.6} y1={250 + (y - 50) * 2.6} x2={5*x} y2={5*y} stroke="white" strokeWidth="5" strokeDasharray="1 99" />
                      <line x1={250 + (x - 50) * 2.8} y1={250 + (y - 50) * 2.8} x2={5*x} y2={5*y} stroke="#cbd5ff" strokeWidth="2" strokeDasharray="2 6" />
                    </svg>
                    <label htmlFor={id}>{name}</label>
                  </div>
                  <div id={id + '-detail'} className={styles.detail}>
                    <span>{name}</span>
                    <h3>{question}</h3>
                    <p>{text}</p>
                    <small>{tech}</small>
                  </div>
                </div>
              )
            })}
          </McpExplorer>
        </fieldset>
      </div>
    </section>
  )
}
