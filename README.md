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

Positiv überrascht hat mich die Fehlersuche beim Cross-Review. Bei Georgs Tastatur-Navigation hat bei mir nur Tab funktioniert, und ich dachte zuerst, die Pfeiltasten in `SessionList.vue` sind kaputt. Die AI hat stattdessen zwei Ursachen genannt, die mit dem Code gar nichts zu tun hatten: Der Handler hängt am `<ul>` und greift erst, wenn der Fokus schon in der Liste ist. Außerdem kann auf `localhost:4173` noch der Service Worker aus Schritt 3 das alte JavaScript ausliefern. Auf so einen Zusammenhang zwischen unserer PWA und einem neuen Feature wäre ich selbst nicht so schnell gekommen. Negativ war, dass die AI mehrmals mehr machen wollte als gefragt, zum Beispiel direkt die Linter-Konfiguration im Repo umsetzen, obwohl ich nur wissen wollte, wie ich sie selbst aufsetze.

**ii. Eine konkrete Stelle, an der ein AI-Vorschlag bewusst abgelehnt oder stark verändert wurde — was war der Auslöser?**

Für das Linter-Gate hat die AI neben den Pflichtregeln auch `@typescript-eslint/explicit-function-return-type` und `no-console` vorgeschlagen. Ein Probelauf hat gezeigt, dass das 27 zusätzliche Fehler in den Composables, im Router und in `main.ts` bedeutet hätte. Ich habe beide Regeln weggelassen. Auslöser waren vor allem die `console`-Ausgaben in `main.ts`: Die gehören zur Service-Worker-Registrierung aus Schritt 3 und sind gewollt, damit man im Browser sieht, ob die App offline bereit ist. Ein Gate, das bewusst geschriebenen Code als Fehler meldet, wird schnell mit `--no-verify` umgangen und verliert damit seinen Zweck. Mit `no-explicit-any`, `no-unused-vars` und `no-magic-numbers` war die Anforderung erfüllt, und die 5 Magic Numbers in `vite.config.ts` habe ich dafür durch benannte Konstanten ersetzt.

**iii. Wo würdet ihr AI künftig bewusst nicht einsetzen — und warum nicht?**

Beim Prüfen selbst. Die AI hat Georgs Tastatur-Navigation automatisch im Browser getestet und auch den Pre-Commit-Hook auf einer Kopie des Branches ausprobiert. Das war hilfreich, aber als Nachweis im AI-LOG habe ich das nicht verwendet. Wenn dasselbe Tool den Code erklärt und danach auch bestätigt, dass er funktioniert, ist das keine unabhängige Prüfung. Gerade bei Barrierefreiheit merkt man erst beim eigenen Navigieren, ob der Fokus dort landet, wo man ihn erwartet. Ähnlich sehe ich das bei den Regeln im Qualitäts-Gate: Welche Regeln blocken dürfen, ist eine Abmachung im Team und keine technische Frage. Die AI kann Optionen und Fehlerzahlen liefern, entscheiden und vertreten müssen wir das aber selbst.

### Gemeinsame Schlussbemerkung

Einig sind wir uns, dass die AI in diesem Schritt mehrfach mehr erledigen wollte als gefragt, von ungefragten Reflexionstexten bis zur direkten Umsetzung der Linter-Konfiguration, und dass Entscheidungen wie die Rendering- und Caching-Strategien oder die Regeln im Qualitäts-Gate bei uns als Team bleiben müssen. Unterschiedlich sehen wir die Rolle der AI beim Prüfen: Georg nutzt sie gezielt als Reviewer und Beratung mit Abwägungen, während Eric AI-Tests bewusst nicht als Nachweis gelten lässt, weil dasselbe Tool seinen eigenen Vorschlag nicht unabhängig bestätigen kann. Gerade beim Linter-Gate hat sich beides ergänzt: Die AI hat die Konfiguration vorgeschlagen, aber erst unsere eigenen Tests und das gegenseitige Cross-Review haben die Lücken bei `--deny-warnings` und der `lint:*`-Wildcard gefunden.
