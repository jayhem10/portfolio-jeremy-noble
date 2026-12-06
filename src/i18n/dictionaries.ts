import type { Locale } from './config'

const fr = {
  ogLocale: 'fr_FR',
  skipLink: 'Aller au contenu',
  homeLabel: 'Jérémy Noble, accueil',
  primaryNav: 'Navigation principale',
  menu: 'Menu',
  languageSwitch: { label: 'EN', title: 'English version', hrefLang: 'en' },
  sections: {
    home: { id: 'top', nav: 'Accueil' },
    projects: { id: 'projets', nav: 'Projets' },
    architecture: { id: 'architecture', nav: 'Architecture' },
    personal: { id: 'perso' },
    mcp: { id: 'mcp', nav: 'MCP' },
    career: { id: 'parcours', nav: 'Parcours' },
    technologies: { id: 'technologies', nav: 'Technologies' },
    contact: { id: 'contact', nav: 'Contact' },
  },
  hero: {
    primaryAction: 'Voir mes projets',
    contact: 'Me contacter',
  },
  work: {
    title: 'Ce que je développe',
    exploreMcp: 'Explorer le serveur MCP',
  },
  process: {
    title: ['De l’idée', 'à la prod.'],
    index: 'Étapes de développement',
    discuss: 'Parlons de votre projet',
  },
  personal: {
    title: 'Projets personnels',
    play: 'Voir la démo',
    pause: 'Pause',
    resume: 'Continuer',
    replay: 'Revoir',
    close: 'Fermer la démo',
  },
  career: {
    title: 'Parcours',
    experiences: 'Expériences',
    technologies: 'Technologies',
  },
  contact: {
    title: 'On en parle\u202f?',
    text: 'Une application à construire ou une équipe à rejoindre\u202f? Parlons de votre projet sur LinkedIn.',
    linkedin: 'Contacter Jérémy sur LinkedIn',
    github: 'Voir mon GitHub',
  },
  notFound: {
    title: 'Cette page est introuvable.',
    action: 'Revenir à l’accueil',
  },
  meta: {
    title: 'Jérémy Noble | Développeur full stack senior',
    description:
      'Portfolio de Jérémy Noble, développeur full stack senior dans la région lyonnaise. Applications métier, commerce B2B et automatisation.',
    ogAlt: 'Jérémy Noble, développeur full stack senior\u202f: nébuleuse de points lumineux.',
  },
}

export type Dictionary = typeof fr

const en = {
  ogLocale: 'en_GB',
  skipLink: 'Skip to content',
  homeLabel: 'Jérémy Noble, home',
  primaryNav: 'Main navigation',
  menu: 'Menu',
  languageSwitch: { label: 'FR', title: 'Version française', hrefLang: 'fr' },
  sections: {
    home: { id: 'top', nav: 'Home' },
    projects: { id: 'work', nav: 'Work' },
    architecture: { id: 'architecture', nav: 'Process' },
    personal: { id: 'personal' },
    mcp: { id: 'mcp', nav: 'MCP' },
    career: { id: 'career', nav: 'Career' },
    technologies: { id: 'technologies', nav: 'Technologies' },
    contact: { id: 'contact', nav: 'Contact' },
  },
  hero: {
    primaryAction: 'See my projects',
    contact: 'Contact me',
  },
  work: {
    title: 'What I build',
    exploreMcp: 'Explore the MCP server',
  },
  process: {
    title: ['From idea', 'to launch.'],
    index: 'Development stages',
    discuss: 'Let’s discuss your project',
  },
  personal: {
    title: 'Side projects',
    play: 'Play demo',
    pause: 'Pause',
    resume: 'Continue',
    replay: 'Replay',
    close: 'Close demo',
  },
  career: {
    title: 'Career',
    experiences: 'Experience',
    technologies: 'Technologies',
  },
  contact: {
    title: 'Shall we talk?',
    text: 'Building an app or growing your team? Tell me about your plans on LinkedIn.',
    linkedin: 'Contact Jérémy on LinkedIn',
    github: 'See my GitHub',
  },
  notFound: {
    title: 'This page cannot be found.',
    action: 'Back to the home page',
  },
  meta: {
    title: 'Jérémy Noble | Senior full stack developer',
    description:
      'Portfolio of Jérémy Noble, senior full stack developer in the Lyon area. Business applications, B2B commerce and automation.',
    ogAlt: 'Jérémy Noble, senior full stack developer: a nebula of luminous particles.',
  },
} satisfies Dictionary

const dictionaries: Record<Locale, Dictionary> = { fr, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
