# Portfolio de Jérémy Noble

Le portfolio présente les applications métier, le serveur MCP, MemCard et HomeHub. La version française se trouve sur `/` et la version anglaise sur `/en`. Le site utilise Next.js 16 avec l’App Router, React 19, TypeScript strict et des CSS Modules.

## Lancer le projet

Prérequis : **Node.js 24** (voir `.nvmrc`) et **pnpm 12** (déclaré dans `packageManager`).

```bash
nvm use                      # Node 24
corepack enable              # ou : npm i -g pnpm@12
pnpm install --frozen-lockfile
pnpm dev                     # http://localhost:3000
```

| Script | Rôle |
| --- | --- |
| `pnpm dev` | serveur de développement |
| `pnpm build` / `pnpm start` | build et serveur de production |
| `pnpm lint` | ESLint (`eslint-config-next`) |
| `pnpm typecheck` | `next typegen && tsc --noEmit` |
| `pnpm test:e2e` | Playwright (Chromium et WebKit, bureau et mobile) avec axe, sur le serveur de production. Lancer `pnpm build` avant. |
| `pnpm media:nebula` | régénère le nuage de points et son image fixe |
| `pnpm media:images` | régénère les cartes de partage et l’icône Apple |

Avant le premier `pnpm test:e2e`, installer les navigateurs : `pnpm exec playwright install chromium webkit`.

## Modifier le contenu

- **Textes, projets, démos des projets perso, parcours et liens** : `src/content/portfolio.ts`. Chaque texte public y est déclaré une seule fois sous la forme `{ fr, en }`, puis `getPortfolio(locale)` le résout pour une langue. Pour ajouter une réalisation, ajoutez une entrée à `projects` : le rendu existant la prend en charge.
- **Descriptions des technologies** : `src/content/skills.ts`. Le type `Skill` garantit qu’une technologie listée dans le parcours a toujours sa description.
- **Libellés d’interface et ancres** (navigation, boutons, identifiants de sections, métadonnées, 404) : `src/i18n/dictionaries.ts`. La forme du dictionnaire anglais est contrôlée par le type du dictionnaire français. Les composants ne contiennent aucun texte en dur.
- **Langues et URL** : `src/i18n/config.ts`. Le fichier `src/proxy.ts` sert le français sur `/` via la route interne `/fr` et redirige `/fr` vers `/`.
- **Palette, espacements, durées et typographie** : `src/styles/tokens.css`.
- Pour ajouter un CV PDF ou une adresse e-mail publique, placez le lien dans le bloc de liens de `src/components/Contact.tsx`, puis déclarez l’URL dans `portfolio.links`.

## Médias et animation

Le nuage de points de l’accueil est précalculé. Les fichiers générés sont inclus dans le dépôt : aucun calcul n’est nécessaire au déploiement.

- La nébuleuse est générée mathématiquement. Exécutez `pnpm media:nebula` puis `pnpm media:images` pour reconstruire les médias.
- Les illustrations de MemCard et HomeHub ont été créées avec ImageGen. Les réalisations sont illustrées par des scènes SVG animées dans `src/components/scenes/`. Les polices Geist et Instrument Serif sont hébergées avec leurs licences dans `src/assets/fonts/`. Les sous-ensembles WOFF2 se régénèrent avec `scripts/fonts/subset-fonts.py` à partir des paquets `geist` et `@fontsource/instrument-serif`.

## Déployer sur Vercel

1. Poussez le dépôt sur GitHub, puis cliquez sur **Add New → Project** dans Vercel et importez le dépôt. Conservez le preset **Next.js** et les commandes par défaut.
2. Dans **Settings → Build & Deployment → Node.js Version**, choisissez **24.x**. Le champ `engines` le déclare déjà.
3. Pour que Vercel utilise pnpm 12 tel que déclaré dans `packageManager`, ajoutez la variable d’environnement `ENABLE_EXPERIMENTAL_COREPACK=1` dans tous les environnements.
4. Le premier déploiement est une **Preview**. Vérifiez la page d’accueil et `/en`, les liens, les six scènes animées des réalisations, les cinq thèmes du MCP, la console du navigateur et la balise `<meta name="robots" content="noindex, nofollow">`.
5. **Production** : ajoutez le domaine final dans **Settings → Domains**. Renseignez ensuite `SITE_URL=https://votre-domaine` (sans `/` final) pour l’environnement **Production** uniquement, puis redéployez.
   - Le site n’est indexable que si `SITE_URL` est défini **et** `VERCEL_ENV=production`. En local et sur les previews, la page porte `noindex` et `robots.txt` bloque l’exploration.
   - Une fois en ligne, vérifiez la canonique, `https://votre-domaine/sitemap.xml` (`/` et `/en` avec `hreflang`), `robots.txt` et l’aperçu de partage, par exemple avec l’inspecteur de publications LinkedIn.

## Architecture et contrôles

La page assemble des composants serveur et réserve le JavaScript aux interactions. Elle publie des données structurées schema.org (`Person` et `WebSite`, voir `src/lib/structuredData.ts`).

- `Nebula` affiche l’image fixe (`NebulaStill`, partagée par tous les usages pour un seul téléchargement) puis lance `renderNebula` avec WebGL 2 à l’approche de la section. Sans GPU (rendu logiciel), le contexte est refusé et l’image fixe reste. Le rendu se met en pause hors champ. La réduction des animations conserve l’image fixe.
- `WorkGallery` présente six réalisations sélectionnables avec des boutons radio natifs. Le choix reste accessible sans JavaScript.
- Chaque réalisation a sa scène (`src/components/scenes/`), choisie par `ProjectPicture` selon `media.kind`. Une seule variable CSS `--t` (0 → 1, en boucle) pilote la scène : chaque élément déclare son instant d’entrée avec `at(début, durée)`. Sans animation, `--t` reste à sa valeur de repos et la scène s’affiche terminée. Les prix et distances suivent la langue de la page (`Intl`).
- `McpExplorer` présente cinq décisions de conception dans une carte à explorer librement. Les choix restent accessibles au clavier et sans JavaScript. Aucune requête ne part vers un serveur MCP réel.
- `ProcessArt` mesure les titres et le bandeau fixe. Les mêmes positions servent aux liens, à l’étape sélectionnée et à la progression du tracé SVG.
- `SectionMenu` suit la section courante et gère la fermeture du menu tactile et la touche Échap.
- `ProjectScene` affiche les démos de MemCard et HomeHub. La lecture automatique est isolée dans le hook `useDemoPlayer`.
- `ContactPassage` anime les liens marqués `data-flight` jusqu’à leur cible.

`next.config.ts` ajoute des en-têtes de sécurité (`frame-ancestors`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`). Le site n’a ni formulaire, ni API, ni secret : la seule variable d’environnement est `SITE_URL`.

Avant de publier, lancez `pnpm lint`, `pnpm typecheck`, `pnpm build` et `pnpm test:e2e`. Les tests couvrent les versions française et anglaise, les ancres, le clavier, le schéma MCP, le mode sans JavaScript, la réduction des animations, les redirections et les vérifications axe. Contrôlez aussi visuellement la formation du nuage et les liens 01 à 06 sur téléphone et sur ordinateur.
