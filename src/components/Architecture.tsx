import type { LocalizedPortfolio } from '@/content/portfolio'
import type { Dictionary } from '@/i18n/dictionaries'
import { ordinal } from '@/lib/format'
import { ProcessArt } from './ProcessArt'
import styles from './Architecture.module.css'

type Props = { phases: LocalizedPortfolio['phases']; dict: Dictionary }

export function Architecture({ phases, dict }: Props) {
  const { process, sections } = dict
  const [first, last] = process.title
  return (
    <section id={sections.architecture.id} aria-labelledby="process-title" className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.stage}>
          <h2 id="process-title" className={styles.title}>{first} <em>{last}</em></h2>
          <ProcessArt />
          <nav className={styles.index} aria-label={process.index}>
            {phases.map(({ id, title }, i) => (
              <a key={id} href={'#' + id} aria-label={ordinal(i + 1) + ' ' + title} title={title}>{ordinal(i + 1)}</a>
            ))}
          </nav>
        </div>
        <ol className={styles.steps}>
          {phases.map(({ id, title, uses }, i) => (
            <li key={id} id={id} className={styles.step}>
              <div className={styles.copy}>
                <span className={styles.number} aria-hidden="true">
                  {ordinal(i + 1)} <span>/ {ordinal(phases.length)}</span>
                </span>
                <h3>{title}</h3>
                <dl className={styles.uses}>
                  {uses.map(({ tool, purpose }) => (
                    <div key={tool}>
                      <dt>{tool}</dt>
                      <dd>{purpose}</dd>
                    </div>
                  ))}
                </dl>
                {i === phases.length - 1 && (
                  <a className={styles.discuss} href={`#${sections.contact.id}`} data-flight>
                    {process.discuss} <span aria-hidden="true">↘</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
