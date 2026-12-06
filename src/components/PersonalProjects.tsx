import type { LocalizedPortfolio } from '@/content/portfolio'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { ProjectScene } from './ProjectScene'
import styles from './PersonalProjects.module.css'

type Props = { projects: LocalizedPortfolio['personal']; locale: Locale; dict: Dictionary }

export function PersonalProjects({ projects, locale, dict }: Props) {
  return (
    <section className={styles.section} id={dict.sections.personal.id} aria-labelledby="personal-title">
      <h2 className="sr-only" id="personal-title">{dict.personal.title}</h2>
      {projects.map((project, i) => (
        <ProjectScene key={project.id} project={project} position={i + 1} locale={locale} labels={dict.personal}
          technologiesLabel={dict.career.technologies} />
      ))}
    </section>
  )
}
