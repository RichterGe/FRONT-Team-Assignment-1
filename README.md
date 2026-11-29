# GameFoundry

Next Generation Web Frontends Team Assignment 
by Georg Richter & Eric Drößiger

## Development Setup

### Step 1

```sh
npm install
```

### Step 2

```sh
npm run dev
```

### Step 3

```sh
Open the local address printed by Vite to inspect the project.
```


## Production Build

### Step 1

```sh
npm run build
```

### Step 2

```sh
npm run preview
```

### Step 3
```sh
Open the local address printed by Vite Preview to inspect the production build.
```


## Rendering

- **Speaker Profiles (`/speakers/:id`) — SSG:** Pre-rendered at build time with `vite-ssg`.
- **Session Overview (`/`) — SSG + CSR Filtering:** All 20 sessions are statically pre-rendered at build time; filter controls remain disabled until hydration completes, after which filtering by track, conference day, and level (with URL query sync) runs client-side.
- **Session Details (`/sessions/:id`) — SSG + CSR Revalidation (Stale-While-Revalidate):** Pre-rendered at build time for immediate display and SEO, then revalidated client-side via `useConferenceData().loadData()` fetching `/conference-data.json` after hydration so schedule or room updates take effect immediately.
- **My Programme (`/my-programme`) — CSR:** Rendered purely on the client by rehydrating bookmarked session IDs from `localStorage` and matching them against `useConferenceData()`.

## PWA & Offline

The app is an installable PWA built with `vite-plugin-pwa` (Workbox). The service worker only runs in the production build (`npm run build` + `npm run preview`), not in `npm run dev`.

- **App shell (HTML, JS, CSS, icons) — Cache-First:** Precached at install time, so every route works offline after the first online visit.
- **`/conference-data.json` — Stale-While-Revalidate:** Served from the runtime cache and refreshed in the background; falls back to the bundled data if neither cache nor network is available.
- **My Programme (`/my-programme`) — `localStorage` + navigation fallback:** Loads offline via the cached app shell.

Decisions and test results: [`docs/schritt3/`](docs/schritt3/).

`npm run build` runs the TypeScript/Vue type check and generates the production site in `dist/`. `npm run build-only` runs static generation without the type check.

## AI-Reflexion

Protokolle zum konkreten AI-Einsatz und zur Verifikation: [`docs/schritt4/`](docs/schritt4/).

### Georg Richter (Person 1)

**i. Was hat beim AI-Einsatz in diesem Schritt am meisten überrascht — positiv oder negativ — und warum?**

Positiv überrascht hat mich, wie schnell das Tool die Wechselwirkungen in unserer konkreten Codebasis aufgedeckt hat — 
sowohl bei WAI-ARIA-Details als auch im Tooling. Bei der Analyse von `SessionCard.vue` fiel sofort auf, dass unser bisheriges 
dynamisches `aria-label` („Add to My Programme“ / „Remove from My Programme“) in Kombination mit `aria-pressed` zu 
widersprüchlichen Screenreader-Ansagen führte und den Session-Titel komplett verschwieg. Ebenso überraschend war beim 
Repo-Audit, dass `eslint-plugin-oxlint` in `eslint.config.ts` die Regel `@typescript-eslint/no-unused-vars` stillschweigend 
auf `0` setzt und ein einfaches `vue-tsc --noEmit` gegen das Root-`tsconfig.json` wegen `"files": []` null Dateien prüft. 
Gleichzeitig haben wir gesehen, dass ohne konsequentes Gegenlesen solche Projekt-Eigenheiten leicht unter den Tisch fallen.

**ii. Eine konkrete Stelle, an der ein AI-Vorschlag bewusst abgelehnt oder stark verändert wurde — was war der Auslöser?**

In der `SessionList` habe ich bewusst ein typisches AI-Standardmuster für Tastatur-Listen abgelehnt. Auslöser war die reale Struktur von `SessionCard`: Jede Karte enthält zwei interaktive 
Elemente: den `RouterLink` zur Detailseite und den Bookmark-Button. Ein `role="option"` mit interaktiven Kindelementen verstößt 
gegen WAI-ARIA und hätte den nativen `Tab`-Fluss unterbrochen. Stattdessen blieb die native `<ul>`/`<li>`-Semantik 
erhalten, ergänzt um gezielte Pfeiltasten-, `Home`- und `End`-Sprünge zwischen Titel-Link und Bookmark-Button. 

Außerdem musste ich einige Male die AI davon abhalten, Aufgaben zu erledigen, welche explizit nicht von ihr zu erledigen 
waren, zum Beispiel das Erstellen von Reflexionen oder Test-Verifikationen. Hier hat sie absolut keine Hemmungen, nicht 
nur für den User zu lügen, sondern fragt nicht einmal nach, ob das überhaupt erwünscht ist.

**iii. Wo würdet ihr AI künftig bewusst nicht einsetzen — und warum nicht?**

Zum einen sollte sie natürlich nicht für Architekturentscheidungen eingesetzt werden, etwa bei unseren Rendering- und Caching-Strategien in ADR-0005 und ADR-0006. Uns fehlt natürlich oft noch die 
fachliche Kompetenz, diese Entscheidungen souverän selbst zu treffen, daher haben wir oft die AI in diesem Fall wie eine 
Expertenberatung genutzt und uns zuerst verschiedene Vorschläge machen lassen mit Abwägungen zu Vor- oder Nachteilen.
In meinen Augen ersetzt das nicht unbedingt die persönliche Entscheidungskompetenz, aber ist zumindest besser, als die 
Entscheidungen komplett an ein System auszulagern, das weniger Kontext hat als wir. (Wobei für die Aufgaben hier natürlich 
kein übergeordneter Kontext existiert hat.)

### Eric Drößiger (Person 2)

**i. Was hat beim AI-Einsatz in diesem Schritt am meisten überrascht — positiv oder negativ — und warum?**

<!-- TODO (Eric Drößiger): Einzelantwort ergänzen (ca. 80–150 Wörter, konkret aufs Projekt bezogen) -->

**ii. Eine konkrete Stelle, an der ein AI-Vorschlag bewusst abgelehnt oder stark verändert wurde — was war der Auslöser?**

<!-- TODO (Eric Drößiger): Einzelantwort ergänzen (ca. 80–150 Wörter, konkret aufs Projekt bezogen) -->

**iii. Wo würdet ihr AI künftig bewusst nicht einsetzen — und warum nicht?**

<!-- TODO (Eric Drößiger): Einzelantwort ergänzen (ca. 80–150 Wörter, konkret aufs Projekt bezogen) -->

### Gemeinsame Schlussbemerkung

<!-- TODO (Gemeinsam): 2–3 Sätze ergänzen, wo wir übereinstimmen bzw. unterschiedliche Perspektiven hatten -->
