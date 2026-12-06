import type { Dictionary } from '@/i18n/dictionaries'
import type { LocalizedProject } from '@/content/portfolio'
import type { Locale } from '@/i18n/config'
import { ordinal } from '@/lib/format'

import { AccentLastWord } from './AccentLastWord'
import { ProjectPicture } from './ProjectPicture'
import { WorkGallery } from './WorkGallery'
import styles from './SelectedWork.module.css'

type Props = { projects: readonly LocalizedProject[]; locale: Locale; dict: Dictionary }

export function SelectedWork({ projects, locale, dict }: Props) {
  const { work, sections, career } = dict

  return (
    <section id={sections.projects.id} className={styles.section} aria-labelledby="work-title">
      <div className={'container ' + styles.inner}>
        <h2 id="work-title" className={'section-title ' + styles.title}>
          <AccentLastWord text={work.title} />
        </h2>
        <WorkGallery>
          {projects.map(({ id, title, summary, technologies, media, focus, leadsToMcp }, index) => (
            <article key={id} className={styles.entry} aria-labelledby={id + '-title'}>
              <h3 className={styles.choice} id={id + '-title'}>
                <label>
                  <input className="sr-only" type="radio" name="project" defaultChecked={!index}
                    aria-describedby={id + '-summary'} />
                  <span className={styles.number} aria-hidden="true">{ordinal(index + 1)}</span>
                  <span>{title}<span className={styles.context}>{focus}</span></span>
                  <span className={styles.arrow} aria-hidden="true">→</span>
                </label>
              </h3>
              <div className={styles.detail}>
                <figure><ProjectPicture media={media} locale={locale} /></figure>
                <div className={styles.story}>
                  <p id={id + '-summary'}>{summary}</p>
                  <ul aria-label={career.technologies}>
                    {technologies.map(tech => <li key={tech}>{tech}</li>)}
                  </ul>
                  {leadsToMcp && (
                    <a className={styles.explore} href={`#${sections.mcp.id}`} data-flight>
                      {work.exploreMcp} <span aria-hidden="true">↘</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </WorkGallery>
      </div>
    </section>
  )
}
