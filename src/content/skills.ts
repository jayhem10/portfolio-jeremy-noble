import type { Localized } from '@/i18n/config'

/** One-sentence description per technology, shown in the Technologies section. */
export const skills = {
  'Neon': {
    fr: 'J’héberge des bases PostgreSQL sur Neon et j’y accède depuis l’application avec Prisma.',
    en: 'I host PostgreSQL databases on Neon and access them from the app with Prisma.',
  },
  'OAuth': {
    fr: 'Je permets aux utilisateurs de se connecter avec leur compte Google, Discord ou Twitch.',
    en: 'I let users sign in with an existing Google, Discord or Twitch account.',
  },
  'TypeScript': {
    fr: 'Je vérifie que l’interface, les API et les scripts utilisent les mêmes formats de données.',
    en: 'I keep data formats consistent across interfaces, APIs and scripts.',
  },
  'React': {
    fr: 'Je construis des interfaces interactives à partir de composants réutilisables.',
    en: 'I build interactive interfaces from reusable components.',
  },
  'Next.js': {
    fr: 'Avec Next.js, j’organise les pages React et leur rendu côté serveur.',
    en: 'I use Next.js to organise React pages and render them on the server.',
  },
  'Vue.js': {
    fr: 'Je crée des formulaires et des tableaux de bord qui réagissent à chaque saisie.',
    en: 'I build forms and dashboards that respond as you type.',
  },
  'Nuxt': {
    fr: 'Avec Nuxt, je prépare les pages Vue sur le serveur pour accélérer leur affichage.',
    en: 'I use Nuxt to render Vue pages on the server so they load faster.',
  },
  'Tailwind CSS': {
    fr: 'J’adapte la même identité visuelle au mobile et au grand écran.',
    en: 'I adapt a visual identity to phones and large displays.',
  },
  'PHP': {
    fr: 'Je traduis les règles de l’entreprise en calculs et contrôles côté serveur.',
    en: 'I turn business rules into server-side calculations and checks.',
  },
  'Symfony': {
    fr: 'J’organise les fonctions d’une application et je contrôle les droits d’accès.',
    en: 'I organise application features and manage access permissions.',
  },
  'API Platform': {
    fr: 'Je rends les données consultables par d’autres applications avec une API documentée.',
    en: 'I make data available to other applications through documented APIs.',
  },
  'REST': {
    fr: 'Je fais communiquer des services pour éviter les doubles saisies.',
    en: 'I connect services so people only have to enter data once.',
  },
  'MCP SDK': {
    fr: 'Je donne à un assistant IA des outils précis pour consulter une application.',
    en: 'I give AI assistants specific tools to query an application.',
  },
  'Python': {
    fr: 'J’automatise la collecte et le traitement de données.',
    en: 'I automate data collection and processing.',
  },
  'FastAPI': {
    fr: 'Je rends un traitement Python accessible depuis une interface web.',
    en: 'I make Python services available to web interfaces.',
  },
  'PostgreSQL': {
    fr: 'Je structure les données et leurs relations pour garantir la cohérence des enregistrements.',
    en: 'I design tables and relationships to keep records consistent.',
  },
  'Supabase': {
    fr: 'Je mets en place les comptes utilisateurs et l’accès aux données personnelles.',
    en: 'I set up user accounts and access to personal data.',
  },
  'SQLite': {
    fr: 'Je stocke les données sur l’appareil pour faire fonctionner un outil en local.',
    en: 'I store data on the device so an app can run locally.',
  },
  'Drizzle': {
    fr: 'Je fais évoluer la base de données avec le code TypeScript.',
    en: 'I keep database changes in sync with TypeScript code.',
  },
  'Doctrine': {
    fr: 'Je relie les objets métier aux données enregistrées en base.',
    en: 'I map business objects to database records.',
  },
  'Stripe': {
    fr: 'J’intègre le paiement en ligne et le suivi des transactions.',
    en: 'I integrate online payments and transaction tracking.',
  },
  'Brevo': {
    fr: 'J’automatise l’envoi des confirmations et des notifications par e-mail.',
    en: 'I automate email confirmations and notifications.',
  },
  'Google Tag Manager': {
    fr: 'Je mesure les actions importantes, comme l’envoi d’un formulaire.',
    en: 'I track key actions such as form submissions.',
  },
  'Vercel Analytics': {
    fr: 'J’identifie les pages les plus consultées pour orienter les améliorations.',
    en: 'I use page traffic to decide where to focus improvements.',
  },
  'Pest': {
    fr: 'Je vérifie que les règles métier tiennent aussi dans les cas limites.',
    en: 'I test business rules against edge cases.',
  },
  'Vitest': {
    fr: 'Je contrôle chaque fonction de l’interface à mesure que le code évolue.',
    en: 'I check interface logic as the code changes.',
  },
  'Playwright': {
    fr: 'Je rejoue les parcours des utilisateurs sur plusieurs navigateurs avant chaque livraison.',
    en: 'I replay user journeys across browsers before release.',
  },
  'Git': {
    fr: 'Je garde une trace des changements pour pouvoir revenir à une version stable.',
    en: 'I track changes so I can restore a stable version.',
  },
  'GitHub Actions': {
    fr: 'Je lance automatiquement les tests à chaque modification du code.',
    en: 'I run tests automatically whenever the code changes.',
  },
  'Docker': {
    fr: 'Je reproduis le même environnement de travail sur plusieurs machines.',
    en: 'I reproduce the same development environment across machines.',
  },
  'Jenkins': {
    fr: 'J’automatise les vérifications et la livraison des nouvelles versions.',
    en: 'I automate checks and releases.',
  },
  'Vercel': {
    fr: 'Je partage une préversion du site pour validation avant sa mise en ligne.',
    en: 'I share a preview for review before publishing the site.',
  },
  'Leaflet': {
    fr: 'Je regroupe les points de vente sur une carte et les filtre selon la recherche.',
    en: 'I group locations on a map and filter them by search criteria.',
  },
  'Recharts': {
    fr: 'Je transforme les données en graphiques pour suivre leur évolution.',
    en: 'I turn data into charts that show changes over time.',
  },
  'Prisma': {
    fr: 'Je relie les dossiers, les rendez-vous et les devis dans une base de données.',
    en: 'I link records, appointments and estimates in a database.',
  },
  'Mindee OCR': {
    fr: 'J’extrais les lignes de factures pour éviter la ressaisie manuelle.',
    en: 'I extract invoice line items to avoid manual entry.',
  },
  'Messenger': {
    fr: 'Avec Symfony Messenger, je lance les traitements longs en arrière-plan pour laisser les équipes travailler.',
    en: 'I run time-consuming jobs in the background with Symfony Messenger so teams can keep working.',
  },
} satisfies Record<string, Localized>

export type Skill = keyof typeof skills
