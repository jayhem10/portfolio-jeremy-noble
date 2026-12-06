import type { Locale, Localized } from '@/i18n/config'

import { skills, type Skill } from './skills'

/* ---------- Shapes ---------- */

type ProjectMedia = {
  alt: Localized
  kind: 'pricing' | 'sync' | 'assistant' | 'imports' | 'map' | 'invoices'
}

type Project = {
  id: string
  focus: Localized
  title: Localized
  summary: Localized
  technologies: readonly string[]
  media: ProjectMedia
  /** Adds a link from the project to the MCP section. */
  leadsToMcp?: boolean
}

type Experience = { period: Localized; role: Localized; company: Localized }

type TechnologyGroup = { label: Localized; items: readonly Skill[] }

type PersonalProject = {
  id: 'memcard' | 'homehub'
  /** Rendered as one word with the accent part emphasised. */
  title: { lead: string; accent: string }
  summary: Localized
  technologies: readonly string[]
  steps: readonly { label: Localized; text: Localized }[]
  link?: { href: Localized; label: Localized }
}

type Phase = {
  id: string
  title: Localized
  uses: readonly { tool: Localized; purpose: Localized }[]
}

type Portfolio = {
  name: { given: string; family: string }
  role: Localized
  intro: Localized
  projects: readonly Project[]
  mcp: {
    title: Localized
    summary: Localized
    legend: Localized
    topics: readonly { name: Localized; question: Localized; text: Localized; tech: string }[]
  }
  personal: readonly PersonalProject[]
  phases: readonly Phase[]
  career: {
    intro: Localized
    experiences: readonly Experience[]
    technologies: readonly TechnologyGroup[]
    skills: Record<Skill, Localized>
  }
  links: { linkedin: string; github: string }
}

/* ---------- Content ---------- */

const portfolio = {
  name: { given: 'Jérémy', family: 'Noble' },
  role: { fr: 'Développeur full stack senior', en: 'Senior full stack developer' },
  intro: {
    fr: 'Je développe des applications métier et des plateformes de vente en ligne, de l’interface aux API.',
    en: 'I build business applications and e-commerce platforms, from user interfaces to APIs.',
  },
  projects: [
    {
      id: 'business-apps',
      focus: { fr: 'Du catalogue au panier, au bon tarif', en: 'Negotiated prices from search to checkout' },
      title: { fr: 'Marketplace B2B', en: 'B2B marketplace' },
      summary: {
        fr: 'Deux entreprises peuvent acheter le même produit à des prix différents. J’ai relié la recherche et le panier aux accords commerciaux pour que chacune retrouve ses offres et ses tarifs négociés.',
        en: 'Two companies can buy the same product at different prices. I connected search and cart to commercial agreements so buyers see the right offers and negotiated prices.',
      },
      technologies: ['Vue.js', 'Symfony', 'API Platform'],
      media: {
        kind: 'pricing',
        alt: { fr: 'Deux clients reliés au même produit par leur accord obtiennent chacun leur prix négocié.', en: 'Two buyers reach the same product through their agreements and each gets a negotiated price.' },
      },
    },
    {
      id: 'back-office',
      focus: { fr: 'Un changement, propagé partout', en: 'One change, synced everywhere' },
      title: { fr: 'Back-office et synchronisation', en: 'Back office and data sync' },
      summary: {
        fr: 'Je développe le back-office qui gère les entreprises clientes, leurs filiales, leurs accords et leurs droits. Un changement sur un groupe s’applique à ses filiales, puis se synchronise en arrière-plan avec le CRM, la marketplace et les partenaires. Les droits sont vérifiés côté serveur et chaque opération est tracée.',
        en: 'I build the back office that manages client companies, their subsidiaries, agreements and access rights. A change on a group applies to its subsidiaries, then syncs in the background with the CRM, the marketplace and partners. Permissions are checked on the server and every operation is logged.',
      },
      technologies: ['Symfony', 'API Platform', 'Messenger', 'Vue.js'],
      media: {
        kind: 'sync',
        alt: { fr: 'Un droit activé sur un groupe se propage à ses filiales, puis se synchronise avec le CRM, la marketplace et une API, avec un historique.', en: 'A right enabled on a group spreads to its subsidiaries, then syncs with the CRM, the marketplace and an API, with an audit log.' },
      },
    },
    {
      id: 'ai-assistant',
      focus: { fr: 'Interroger les données de l’entreprise', en: 'Ask questions about business data' },
      title: { fr: 'Assistants IA', en: 'AI assistants' },
      summary: {
        fr: '« Quels accords sont actifs pour ce client ? » J’ai conçu un serveur MCP qui permet à un assistant de consulter les accords et de signaler les anomalies. L’application fait les calculs. L’assistant ne peut rien modifier.',
        en: '“Which agreements are active for this customer?” I built an MCP server that lets an assistant look up agreements and flag anomalies. The application handles calculations and the assistant has read-only access.',
      },
      technologies: ['PHP', 'Symfony', 'MCP SDK'],
      leadsToMcp: true,
      media: {
        kind: 'assistant',
        alt: { fr: 'Une question passe par un assistant vers un outil MCP en lecture seule, qui consulte les données et renvoie une réponse signalant une anomalie.', en: 'A question goes through an assistant to a read-only MCP tool, which queries the data and returns an answer flagging an anomaly.' },
      },
    },
    {
      id: 'volume',
      focus: { fr: 'Traiter de gros fichiers sans bloquer l’équipe', en: 'Process large files without blocking work' },
      title: { fr: 'Performance', en: 'Performance' },
      summary: {
        fr: 'Je répartis les imports CSV en lots traités en arrière-plan. Pour les exports Excel, j’écris les lignes dans un modèle déjà mis en forme. Je limite ainsi la mémoire utilisée sans perdre la présentation du fichier.',
        en: 'I process CSV imports in background batches. For Excel exports, I stream rows into a formatted template. This limits memory use and lets the team keep working.',
      },
      technologies: ['Symfony Messenger', 'Doctrine', 'CSV', 'XLSX'],
      media: {
        kind: 'imports',
        alt: { fr: 'Un fichier CSV de 120 000 lignes est découpé en lots traités en parallèle, pendant qu’un tableur XLSX mis en forme se remplit.', en: 'A 120,000-row CSV file is split into batches processed in parallel while a formatted XLSX sheet fills up.' },
      },
    },
    {
      id: 'partner-map',
      focus: { fr: 'Localiser et filtrer les points de vente', en: 'Find and filter nearby branches' },
      title: { fr: 'Cartes interactives', en: 'Interactive maps' },
      summary: {
        fr: 'J’ai réuni plusieurs réseaux sur une même carte. Depuis un téléphone ou un ordinateur, on peut chercher une adresse, filtrer les agences et repérer celles qui se trouvent à proximité.',
        en: 'I brought several networks together on one map. On a phone or desktop, users can search by address, filter branches and find nearby locations.',
      },
      technologies: ['Vue.js', 'TypeScript', 'Leaflet'],
      media: {
        kind: 'map',
        alt: { fr: 'Une carte filtre les agences par réseau, localise l’utilisateur et trace l’itinéraire vers l’agence la plus proche, à 1,2 km.', en: 'A map filters branches by network, locates the user and routes to the nearest branch, 1.2 km away.' },
      },
    },
    {
      id: 'api-integrations',
      focus: { fr: 'Éviter la ressaisie des factures', en: 'Cut manual invoice entry' },
      title: { fr: 'Automatisation', en: 'Automation' },
      summary: {
        fr: 'J’ai intégré la lecture automatique des factures. Le fournisseur, les montants et les lignes sont préremplis. L’équipe peut les vérifier et les corriger avant l’export.',
        en: 'I integrated invoice recognition to fill in suppliers, amounts and line items automatically. Teams can review and correct the data before export.',
      },
      technologies: ['PHP', 'Symfony', 'Mindee OCR'],
      media: {
        kind: 'invoices',
        alt: { fr: 'Une facture est lue automatiquement, ses champs sont préremplis et un montant douteux est corrigé avant validation.', en: 'An invoice is read automatically, its fields are pre-filled and a doubtful total is corrected before approval.' },
      },
    },
  ],
  mcp: {
    title: { fr: 'Serveur MCP', en: 'MCP server' },
    summary: {
      fr: 'Avec le protocole MCP, je relie un assistant IA aux logiciels d’une entreprise. Les équipes posent leurs questions en langage courant et obtiennent des réponses à partir des données qu’elles ont le droit de consulter.',
      en: 'I use the Model Context Protocol (MCP) to connect AI assistants to business software. Teams can ask questions in plain language and get answers based on data they have permission to see.',
    },
    legend: { fr: 'Choisissez un thème à explorer', en: 'Choose a topic to explore' },
    topics: [
      {
        name: { fr: 'Outils', en: 'Tools' },
        question: { fr: 'Que peut demander l’assistant ?', en: 'What can the assistant ask?' },
        text: { fr: 'Je pars d’une question concrète, comme « Quels accords sont actifs ? ». Je donne à l’outil un nom explicite et je définis les paramètres qu’il accepte.', en: 'I start with a question such as “Which agreements are active?” I give the tool a clear name and define the inputs it accepts.' },
        tech: 'PHP · MCP SDK',
      },
      {
        name: { fr: 'Accès', en: 'Access' },
        question: { fr: 'Qui peut l’appeler ?', en: 'Who can call it?' },
        text: { fr: 'J’authentifie le client et je vérifie l’origine des requêtes. Pour un besoin de consultation, j’expose uniquement des opérations de lecture.', en: 'I authenticate the client and check the request origin. For lookup use cases, I expose read-only operations.' },
        tech: 'Symfony Security · HTTP',
      },
      {
        name: { fr: 'Données', en: 'Data' },
        question: { fr: 'Où vivent les règles métier ?', en: 'Where does business logic live?' },
        text: { fr: 'Je confie les calculs à un service métier. L’outil lui demande une synthèse et l’assistant reste à distance de la base de données.', en: 'A dedicated service handles calculations. The tool requests a summary and the assistant never needs direct database access.' },
        tech: 'Symfony · Doctrine ORM',
      },
      {
        name: { fr: 'Réponses', en: 'Results' },
        question: { fr: 'Que reçoit l’assistant ?', en: 'What does the assistant get back?' },
        text: { fr: 'Je sépare la synthèse des résultats détaillés. Si une référence est inconnue, je signale l’erreur pour cette entrée et je conserve les autres résultats.', en: 'I separate the summary from individual results. An unknown reference gets its own error so the other results remain usable.' },
        tech: 'MCP · JSON',
      },
      {
        name: { fr: 'Tests', en: 'Tests' },
        question: { fr: 'Comment vérifier les limites ?', en: 'How do I test the boundaries?' },
        text: { fr: 'Je teste les appels autorisés et les refus attendus, notamment lorsqu’une clé manque ou qu’une requête vient d’une origine non autorisée.', en: 'I test successful calls and expected rejections, including missing credentials and requests from untrusted origins.' },
        tech: 'Pest · Symfony',
      },
    ],
  },
  personal: [
    {
      id: 'memcard',
      title: { lead: 'Mem', accent: 'Card' },
      summary: {
        fr: 'J’ai créé une bibliothèque de jeux vidéo pour réunir sa collection, suivre sa valeur et la comparer à celle de ses amis.',
        en: 'I built a video game library where collectors can catalogue games, track their value and compare collections with friends.',
      },
      technologies: ['Next.js', 'Supabase', 'IGDB', 'eBay'],
      steps: [
        {
          label: { fr: 'Collection', en: 'Library' },
          text: { fr: 'Recherchez un jeu, choisissez sa console et ajoutez sa fiche à votre bibliothèque.', en: 'Find a title, choose your console and add the game to your library.' },
        },
        {
          label: { fr: 'Valeur', en: 'Value' },
          text: { fr: 'MemCard suit les prix du marché pour estimer la valeur de chaque jeu et celle de toute la collection.', en: 'MemCard tracks market prices to estimate the value of each game and the collection as a whole.' },
        },
        {
          label: { fr: 'Amis', en: 'Friends' },
          text: { fr: 'Échangez un code avec un ami pour comparer vos bibliothèques et repérer les jeux que vous avez en commun.', en: 'Share a friend code to compare libraries and see which games you both own.' },
        },
      ],
      link: {
        href: { fr: 'https://www.memcard.fr/fr', en: 'https://www.memcard.fr/en' },
        label: { fr: 'Visiter MemCard', en: 'Visit MemCard' },
      },
    },
    {
      id: 'homehub',
      title: { lead: 'Home', accent: 'Hub' },
      summary: {
        fr: 'J’ai réuni les commandes de la maison sur une tablette pour piloter les lumières et surveiller chaque pièce en local.',
        en: 'I built a tablet app to control lights and monitor rooms over the local network.',
      },
      technologies: ['Next.js', 'SQLite', 'Shelly', 'Python'],
      steps: [
        {
          label: { fr: 'Lumières', en: 'Lights' },
          text: { fr: 'Depuis la tablette, je règle l’intensité et la couleur des ampoules Shelly. Une seule commande éteint tout avant de partir.', en: 'From the tablet, I set the brightness and colour of Shelly bulbs. One tap switches everything off as you leave.' },
        },
        {
          label: { fr: 'Capteurs', en: 'Sensors' },
          text: { fr: 'Un capteur envoie la température et l’humidité en continu via une prise Bluetooth. Si l’humidité dépasse le seuil choisi, HomeHub envoie une alerte.', en: 'A sensor streams temperature and humidity through a Bluetooth plug. When humidity goes above the chosen limit, HomeHub sends an alert.' },
        },
        {
          label: { fr: 'Aspirateur', en: 'Vacuum' },
          text: { fr: 'Prototype en cours. Je teste une passerelle Python pour lancer le robot depuis la tablette.', en: 'Prototype in progress. I’m testing a Python bridge to start the robot from the tablet.' },
        },
      ],
    },
  ],
  phases: [
    {
      id: 'design',
      title: { fr: 'Cadrage', en: 'Discovery' },
      uses: [
        {
          tool: { fr: 'Besoin', en: 'User needs' },
          purpose: { fr: 'Je pars du travail quotidien des utilisateurs pour comprendre ce qui les freine et ce qu’ils veulent accomplir.', en: 'I look at how people work, what slows them down and what they want to achieve.' },
        },
        {
          tool: { fr: 'Priorités', en: 'Priorities' },
          purpose: { fr: 'Avec l’équipe, je définis ce que la première version doit permettre de faire et comment en évaluer l’utilité.', en: 'Together we decide what the first release should let people do and how to assess its value.' },
        },
      ],
    },
    {
      id: 'technical-choices',
      title: { fr: 'Choix techniques', en: 'Technical choices' },
      uses: [
        {
          tool: { fr: 'Technologies', en: 'Technology' },
          purpose: { fr: 'Je compare les solutions selon les outils déjà en place, le budget et les compétences de l’équipe.', en: 'I weigh the options against existing systems, the budget and the team’s skills.' },
        },
        {
          tool: { fr: 'Architecture et sécurité', en: 'Architecture and security' },
          purpose: { fr: 'Je définis quelles données chaque service peut lire ou modifier et où vérifier les autorisations.', en: 'I define what each service can read or change and where to check permissions.' },
        },
        {
          tool: { fr: 'Quelle place pour l’IA ?', en: 'Where does AI help?' },
          purpose: { fr: 'Je compare une règle simple à une approche par IA. Si l’IA apporte un gain, je précise ce qu’elle peut consulter et ce qui demande une validation humaine.', en: 'I compare a simple rule with an AI approach. If AI adds value, I define what it can access and which decisions need human review.' },
        },
      ],
    },
    {
      id: 'interface',
      title: { fr: 'Expérience utilisateur', en: 'User experience' },
      uses: [
        {
          tool: { fr: 'Parcours', en: 'User journeys' },
          purpose: { fr: 'Je construis une maquette pour vérifier que chaque étape est compréhensible avant de passer au développement.', en: 'I use a prototype to check that each step makes sense before building it.' },
        },
        {
          tool: { fr: 'Interface', en: 'Interface' },
          purpose: { fr: 'Je crée des composants réutilisables et je soigne la navigation sur mobile, sur ordinateur et au clavier.', en: 'I build reusable components and make navigation work on mobile, desktop and with a keyboard.' },
        },
      ],
    },
    {
      id: 'data',
      title: { fr: 'Développement', en: 'Development' },
      uses: [
        {
          tool: { fr: 'Règles métier', en: 'Business logic' },
          purpose: { fr: 'Je traduis les règles de l’activité en fonctionnalités et je vérifie les droits à chaque opération sensible.', en: 'I turn business rules into features and check permissions for sensitive actions.' },
        },
        {
          tool: { fr: 'Intégrations', en: 'Integrations' },
          purpose: { fr: 'Je relie l’interface aux API et aux services existants. Je prévois aussi ce qui se passe si un service ne répond plus.', en: 'I connect the interface to APIs and existing services, and plan for what happens if a service goes down.' },
        },
      ],
    },
    {
      id: 'tests',
      title: { fr: 'Tests et validation', en: 'Testing and validation' },
      uses: [
        {
          tool: { fr: 'Tests automatisés', en: 'Automated tests' },
          purpose: { fr: 'Je teste les parcours essentiels, y compris les cas où l’application doit refuser un accès ou gérer une réponse incomplète.', en: 'I test key workflows, including cases where the application must deny access or handle incomplete results.' },
        },
        {
          tool: { fr: 'Validation métier', en: 'User feedback' },
          purpose: { fr: 'Je fais essayer la version aux personnes qui vont l’utiliser. Leurs retours guident les derniers ajustements.', en: 'I ask the people who will use the product to try it. Their feedback guides the final adjustments.' },
        },
      ],
    },
    {
      id: 'production',
      title: { fr: 'Mise en production', en: 'Launch and support' },
      uses: [
        {
          tool: { fr: 'Déploiement', en: 'Deployment' },
          purpose: { fr: 'J’automatise les vérifications et la publication pour que l’équipe puisse livrer régulièrement.', en: 'I automate checks and deployment so the team can release updates regularly.' },
        },
        {
          tool: { fr: 'Suivi', en: 'Monitoring' },
          purpose: { fr: 'Je surveille les erreurs et les temps de réponse. Je croise ces mesures avec les retours des utilisateurs pour prioriser la suite.', en: 'I track errors and response times, then combine those findings with user feedback to prioritise improvements.' },
        },
      ],
    },
  ],
  career: {
    intro: {
      fr: 'Chez Qantis, près de Lyon, je développe une marketplace B2B et les outils internes qui la font fonctionner. Je travaille sur la recherche de produits, les tarifs négociés, les droits des adhérents et les échanges de données entre applications.',
      en: 'At Qantis near Lyon, I build a B2B marketplace and the internal tools behind it. My work covers product search, negotiated prices, member access and data exchange between applications.',
    },
    experiences: [
      {
        period: { fr: 'Depuis 2024', en: 'Since 2024' },
        role: { fr: 'Développeur full stack', en: 'Full stack developer' },
        company: { fr: 'Qantis', en: 'Qantis' },
      },
      {
        period: { fr: '2021–2024', en: '2021–2024' },
        role: { fr: 'Développeur web', en: 'Web developer' },
        company: { fr: 'Antigone', en: 'Antigone' },
      },
      {
        period: { fr: '2020–2021', en: '2020–2021' },
        role: { fr: 'Analyste développeur en alternance', en: 'Work-study analyst developer' },
        company: { fr: 'CGI', en: 'CGI' },
      },
    ],
    technologies: [
      { label: { fr: 'Langages', en: 'Languages' }, items: ['TypeScript', 'PHP', 'Python'] },
      { label: { fr: 'Interfaces', en: 'Interfaces' }, items: ['React', 'Next.js', 'Vue.js', 'Nuxt', 'Tailwind CSS'] },
      { label: { fr: 'Back-end et API', en: 'Back end and APIs' }, items: ['Symfony', 'API Platform', 'REST', 'FastAPI', 'MCP SDK', 'Messenger'] },
      { label: { fr: 'Données', en: 'Data' }, items: ['PostgreSQL', 'Supabase', 'Neon', 'SQLite', 'Drizzle', 'Doctrine', 'Prisma'] },
      { label: { fr: 'Intégrations', en: 'Integrations' }, items: ['OAuth', 'Stripe', 'Brevo', 'Mindee OCR'] },
      { label: { fr: 'Visualisation et suivi', en: 'Charts and analytics' }, items: ['Leaflet', 'Recharts', 'Google Tag Manager', 'Vercel Analytics'] },
      { label: { fr: 'Tests', en: 'Testing' }, items: ['Pest', 'Vitest', 'Playwright'] },
      { label: { fr: 'Déploiement', en: 'Deployment' }, items: ['Git', 'GitHub Actions', 'Docker', 'Jenkins', 'Vercel'] },
    ],
    skills,
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/jeremynobledev/',
    github: 'https://github.com/jayhem10',
  },
} satisfies Portfolio

/* ---------- Locale resolution ---------- */

type Resolve<T> = T extends Localized<infer U>
  ? U
  : T extends readonly (infer I)[]
    ? Resolve<I>[]
    : T extends object
      ? { [K in keyof T]: Resolve<T[K]> }
      : T

export type LocalizedPortfolio = Resolve<Portfolio>
export type LocalizedProject = LocalizedPortfolio['projects'][number]

function isLocalized(value: object): value is Localized<unknown> {
  const keys = Object.keys(value)
  return keys.length === 2 && 'fr' in value && 'en' in value
}

function resolve(value: unknown, locale: Locale): unknown {
  if (Array.isArray(value)) return value.map((item) => resolve(item, locale))
  if (value && typeof value === 'object') {
    if (isLocalized(value)) return value[locale]
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item, locale)]))
  }
  return value
}

/** Returns the portfolio with every `{ fr, en }` pair replaced by the requested locale. */
export function getPortfolio(locale: Locale): LocalizedPortfolio {
  return resolve(portfolio, locale) as LocalizedPortfolio
}
