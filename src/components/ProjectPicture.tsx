import type { ComponentType } from 'react'
import type { LocalizedProject } from '@/content/portfolio'
import type { Locale } from '@/i18n/config'
import { AssistantScene } from './scenes/AssistantScene'
import { ImportScene } from './scenes/ImportScene'
import { InvoiceScene } from './scenes/InvoiceScene'
import { MapScene } from './scenes/MapScene'
import { PricingScene } from './scenes/PricingScene'
import { SyncScene } from './scenes/SyncScene'
import type { SceneProps } from './scenes/timeline'
import scene from './scenes/Scenes.module.css'
import styles from './ProjectPicture.module.css'

const scenes: Record<LocalizedProject['media']['kind'], ComponentType<SceneProps>> = {
  pricing: PricingScene,
  sync: SyncScene,
  assistant: AssistantScene,
  imports: ImportScene,
  map: MapScene,
  invoices: InvoiceScene,
}

type Props = { media: LocalizedProject['media']; locale: Locale }

export function ProjectPicture({ media, locale }: Props) {
  const Scene = scenes[media.kind]
  return (
    <svg role="img" aria-label={media.alt} viewBox="0 0 680 500" className={`${styles.art} ${scene.scene}`}>
      <Scene locale={locale} />
    </svg>
  )
}
