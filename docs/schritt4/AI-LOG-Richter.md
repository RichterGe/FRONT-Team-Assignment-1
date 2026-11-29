# AI-LOG — Georg Richter (Schritt 4, Person 1)

Dieses Protokoll dokumentiert den individuellen AI-Einsatz von **Georg Richter** (Person 1) für Schritt 4 sowie ausgewählte rekonstruierte Meilensteine aus Schritt 2 und 3 (Aufbauend auf [`docs/schritt2/AI-LOG-Richter.md`](../schritt2/AI-LOG-Richter.md)).

---

## 1. Strukturierte AI-Protokolleinträge

### Eintrag 1 — Projekt-Review & Scope-Analyse für Schritt 4

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Antigravity (Gemini) |
| **Prompt** | `Do a complete review of the state of the project. The next assignment is @docs/Angaben/06b Team Assignment.pdf . Check what needs to be done to complete it and give me an overview.` |
| **Zweck** | Vollständige Bestandsaufnahme des Repositories (Code, Linting, Typisierung, PWA/SSG-Setup) im Abgleich mit den Aufgaben A–D aus `06b Team Assignment.pdf`, um Dopplungen zu vermeiden und einen geeigneten Scope für Aufgabe A zu finden. |
| **Übernommen** | Analyse der vorhandenen Filter (`trackId`, `day`, `level` in `useSessionFilters.ts` bereits vollständig umgesetzt), der Linter-Lücke (`npm run lint` nutzt `--fix`, `eslint-plugin-oxlint` deaktiviert `@typescript-eslint/no-unused-vars` in ESLint, keine Magic-Number-Regeln, keine CI/Pre-Commit-Gates) sowie der konkreten A11y-Potenziale in `SessionList.vue` und `SessionCard.vue`. |
| **Korrigiert/Abgelehnt** | Mehrere Verbesserungsideen (Filter + A11y + Performance) nicht kombiniert, da die Angabe explizit nur **eine** klar abgegrenzte Erweiterung erlaubt. Entscheidung als Person 1 bewusst auf die Barrierefreiheits-Verbesserung (`SessionList.vue` / `SessionCard.vue`) eingegrenzt; `docs/Angaben/` bewusst unversioniert belassen. |
| **Prüfmethode** | Manuelles Gegenlesen der identifizierten Dateien (`eslint.config.ts`, `package.json`, `tsconfig.json`, `SessionList.vue`, `SessionCard.vue`) sowie Ausführung von `npx oxlint .`, `npx eslint .` und `npx vue-tsc -p tsconfig.app.json --noEmit` / `tsconfig.node.json` (jeweils Exit-Code 0). |

### Eintrag 2 — Umsetzung Aufgabe A: Barrierefreiheit & Tastatur-Navigation (`SessionList.vue` & `SessionCard.vue`)

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Antigravity (Gemini) |
| **Prompt** | `I am Person 1 for this task.` → `Let's go with the accessibility improvement for the session list (keyboard navigation, ARIA labels, and focus indicators).` *(sinngemäß rekonstruiert)* |
| **Zweck** | Umsetzung der abgegrenzten Erweiterung für Aufgabe A ohne Eingriff in andere Views: schnelle Tastatur-Navigation zwischen Session-Karten und deren Aktionen sowie eindeutige Screenreader-Semantik unter Beibehaltung des nativen `Tab`-Flusses. |
| **Übernommen** | In `SessionList.vue`: `handleKeydown` für `ArrowDown`, `ArrowUp`, `Home`, `End`, `ArrowLeft` und `ArrowRight` über `data-session-item` und `data-session-focus="link" \| "bookmark"`, sichtbarer Tastatur-Hinweis (`#session-list-keyboard-hint`) per `aria-describedby` sowie `aria-label="Conference sessions"` auf `<ul>`. In `SessionCard.vue`: `role="article"` + `:aria-labelledby="titleId"` auf `<BaseCard>`, `:aria-describedby="metaId"` am `RouterLink`, `<span aria-hidden="true">` um das Stern-Symbol, `:focus-visible` am Bookmark-Button und `:focus-within` an `.session-card` mit `var(--color-focus-ring)`. |
| **Korrigiert/Abgelehnt** | Ein zunächst erwogenes `role="listbox"` / `role="option"`-Muster mit Roving-`tabindex="-1"` wurde bewusst abgelehnt, da jede Karte zwei interaktive Kindelemente (Titel-Link und Bookmark-Button) enthält und `role="option"` mit interaktiven Nachfahren gegen WAI-ARIA (`nested-interactive`) verstößt. Außerdem wurde das frühere dynamische Bookmark-Label (`Add...` / `Remove...`) durch das stabile `Bookmark "<Titel>" for My Programme` ersetzt, da dynamische Textwechsel bei gleichzeitigem `aria-pressed` zu widersprüchlichen Ansagen führen. Für `.session-list__hint` wurde `--color-text-secondary` statt `--color-text-muted` gewählt, um WCAG-AA-Kontrast im Light-Mode sicherzustellen. |
| **Prüfmethode** | Statische Prüfung mit `npx oxlint .`, `npx eslint .` und `npm run type-check` (`vue-tsc --build`), Produktions-Build via `npm run build` (`vite-ssg`) inklusive Sichtprüfung der vorgerenderten ARIA-Attribute in `dist/index.html` sowie manueller Tastatur- und Fokus-Check (`Tab`, Pfeiltasten, `Home`/`End`) in Chrome vor dem Merge. |

### Eintrag 3 — Strukturierung von AI-LOG und Reflexions-Entwurf (Aufgaben C & D)

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Antigravity (Gemini) |
| **Prompt** | `Now let's create the AI-LOG file for Schritt 4 and add the AI-Reflexion section to the README based on the assignment.` *(sinngemäß rekonstruiert)* |
| **Zweck** | Einheitliche, prüfbare Dokumentation des eigenen AI-Einsatzes sowie Vorbereitung der projektbezogenen Reflexionsfragen i–iii und Platzhalter für den Teamabgleich mit Person 2 (Eric Drößiger). |
| **Übernommen** | Grundstruktur mit 7-Feld-Tabellen, Zuordnung zu konkreten Dateipfaden (`SessionCard.vue`, `SessionList.vue`, `eslint.config.ts`) und Entwurfstext für den Abschnitt `## AI-Reflexion` in `README.md`. |
| **Korrigiert/Abgelehnt** | Antigravity hatte neben dem Grundgerüst auch vorformulierte Entwurfstexte für `i`–`iii` vorgeschlagen. Bei der anschließenden manuellen Überarbeitung in `README.md` wurden nur die fachlichen Beobachtungen in `i` und im ersten Absatz von `ii` beibehalten (weshalb diese Passagen sprachlich noch den strukturierten Entwurfsstil erkennen lassen); Absatz 2 von `ii` wurde um eine eigene Kritik an ungefragter AI-Textgenerierung ergänzt und Frage `iii` vollständig verworfen sowie eigenhändig neu verfasst. |
| **Prüfmethode** | Manuelles Review gegen alle Kriterien aus `docs/Angaben/06b Team Assignment.pdf` (Seiten 3–6), Abgleich der genannten Dateinamen, Symbolnamen und Prüfergebnisse mit `git diff` sowie dem tatsächlichen Code in `src/`. |

### Eintrag 4 — Review der manuell überarbeiteten AI-Reflexion in README.md

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Antigravity (Gemini) |
| **Prompt** | `Do a quick review of my changes to the Readme.` |
| **Zweck** | Qualitäts- und Konsistenzprüfung der überarbeiteten `AI-Reflexion` in `README.md`.|
| **Übernommen** | Konkrete Prüfbefunde für die manuelle Feinkorrektur von `README.md` (insbesondere nicht maskierte HTML-Tags `<ul>`/`<li>` in Zeile 86, fehlendes Leerzeichen bei `Root-tsconfig.jsonwegen` in Zeile 79, Tippfehler bzw. Zeichensetzung in Zeilen 90–91 und 96–100 sowie der Hinweis, in `iii` ein konkretes GameFoundry-ADR zu nennen) und Ergänzung dieses Protokolleintrags. |
| **Korrigiert/Abgelehnt** | Nach manuellem Review wurden in `README.md` gezielt nur die reinen Markdown-/Orthografie-Korrekturen (Backticks für Code/HTML-Tags, Leerzeichen, Zeichensetzung) sowie die konkrete ADR-0005/ADR-0006-Referenz in `iii` übernommen; der persönliche Wortlaut und die eigene Kritik blieben vollständig unverändert. |
| **Prüfmethode** | Wortzählung je Antwort nach der Überarbeitung (`i`: 102 Wörter, `ii`: 114 Wörter, `iii`: 99 Wörter — jeweils innerhalb der geforderten 80–150 Wörter), Prüfung des GitHub-Flavored-Markdown-Renderings sowie Abgleich mit `06b Team Assignment.pdf` (Seiten 3 & 6). |

### Eintrag 5 — Architektur-Review (ADR-0001) & PWA Runtime-Caching (Rekonstruiert aus Schritt 2/3)

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 31.10.2026 & 14.11.2026 (rekonstruiert aus Schritt 2/3) |
| **Tool** | Antigravity |
| **Prompt** | `Apply the step-by-step fixes for the one-way data flow, usePersonalProgramme.ts watcher/sorting, WCAG AA token contrast, and documentation cleanup.` (Schritt 2) sowie Konzeption und Einrichtung der `StaleWhileRevalidate`-Strategie für `/conference-data.json` in `vite.config.ts` (Schritt 3). |
| **Zweck** | Strikte Durchsetzung von „Props down, Events up“ in `SessionList.vue` / `SessionCard.vue`, Behebung der Light-Mode-Kontraste (`--cyan-700`) und Offline-Absicherung der Konferenzdaten über Workbox `runtimeCaching`. |
| **Übernommen** | Event-Weiterleitung (`@toggle-bookmark`) statt direktem Store-Zugriff in Darstellungskomponenten, `effectScope(true)`-Persistenz in `usePersonalProgramme.ts` sowie Workbox-Route `conference-data-cache` (`StaleWhileRevalidate`) in `vite.config.ts`. |
| **Korrigiert/Abgelehnt** | Nach dem Cross-Review mit Eric Drößiger (`docs/schritt3/03-entscheidungsprotokoll.md`, Abschnitt 5) wurde `maxAgeSeconds` von ursprünglich 24 Stunden auf 7 Tage (`60 * 60 * 24 * 7`) erhöht, damit Offline-Nutzer während der zweitägigen Konferenz keinen vorzeitigen Cache-Verfall erleben, und doppelte Manifest-Precache-Einträge über `includeManifestIcons: false` bereinigt. |
| **Prüfmethode** | Produktions-Build (`npm run build`), Chrome DevTools Offline-Verifikation auf `localhost:4173`, Prüfung der aktualisierten Cache-Header per CDP sowie `lighthouse@13.6.0`-Audit (Performance 100, Accessibility 100, Best Practices 100), dokumentiert in [`docs/schritt3/04-verifikations-nachweis.md`](../schritt3/04-verifikations-nachweis.md). |

---

## 2. Bewusst nicht mit AI erzeugte Stellen im Projekt

1. **Manuelle Implementierung der Speaker-Namensauflösung (`sessionSpeakers` in `src/views/SessionDetailView.vue`)**
   * **Begründung:** Wie in [`docs/schritt2/AI-LOG-Richter.md`](../schritt2/AI-LOG-Richter.md) (Eintrag vom 30.10.2026) festgehalten, wurde für das Mapping von `speakerIds` auf `ConferenceSpeaker`-Objekte bewusst nur eine konzeptionelle Erklärung angefordert. Die eigentliche `computed`-Logik inklusive TypeScript-Type-Predicate (`.filter((sp): sp is ConferenceSpeaker => sp !== undefined)`) wurde anschließend eigenhändig geschrieben, um den reaktiven Datenfluss zwischen `useConferenceData()` und den Detailansichten vollständig zu durchdringen.
2. **Manuelle Browser-Verifikation & fachliche Parameter-Entscheidungen (`docs/schritt3/04-verifikations-nachweis.md`, `vite.config.ts`, Scope-Wahl Schritt 4)**
   * **Begründung:** Sowohl die Offline-Szenarien in Schritt 3 (Service-Worker-Header, DevTools-Offline-Reload, Chrome-Installierbarkeitsprüfung) als auch die Tastatur-/Fokus-Verifikation und fachliche Abwägungen (z. B. 7-Tage-Cache-Dauer in `vite.config.ts`, bewusste Beschränkung auf Barrierefreiheit statt Kombinieren mehrerer Features in Aufgabe A) wurden bewusst selbst durchgeführt bzw. entschieden. Ein Sprachmodell kann Code vorschlagen, aber reale Laufzeitzustände im Browser und projektbezogene Scope-Grenzen nicht zuverlässig gegenprüfen.

---

## 3. Nachweis Qualitäts-Gate (Aufgabe B — Gemeinsamer Test)

Getestet am **29.11.2026** auf Basis von Erics PR #4 (`feature/linter-gate`, Commit `c9b9bda`, Windows, Node `v24.20.0`):

1. **Setup & Baseline:** Branch `feature/linter-gate` ausgecheckt und `npm install` ausgeführt (`prepare`-Script richtet Husky ein; `git config core.hooksPath` = `.husky/_`). Sowohl `npm run lint:check` (`oxlint . && eslint . --max-warnings=0`) als auch `npm run type-check` (`vue-tsc --build`) liefen auf dem sauberen Stand mit Exit-Code `0` durch.
2. **Bewusst fehlerhafte Testdatei gestagt (`src/lint-gate-test.ts`):**
   ```ts
   export function lintGateTest(value: any) {
     const unused = 0
     return value === 42
   }
   ```
3. **Commit-Versuch ohne `--no-verify` (`git commit -m "test: verify pre-commit lint gate"`) — Exit-Code `1`:**
   ```text
   ⋯ Backing up original state…
   ✔ Done backing up original state (b0fdc02)!
   ⋯ Running tasks for staged files…
       *.{ts,mts,tsx,vue} — 1 file
         ⋯ eslint --max-warnings=0 --no-warn-ignored
         ⋯ oxlint

   ✖ eslint --max-warnings=0 --no-warn-ignored
   ↓ oxlint

   ✖ Failed to run tasks for staged files!
   ↓ Skipped staging changes from tasks…
   ⋯ Reverting to original state because of errors…
   ✔ Done reverting to original state!
   ⋯ Cleaning up temporary files…
   ✔ Done cleaning up temporary files!

   ✖ eslint --max-warnings=0 --no-warn-ignored:

   C:\Users\silve\Documents\MCT\FRONT\FRONT-Team-Assignment-1\src\lint-gate-test.ts
     1:37  error  Unexpected any. Specify a different type     @typescript-eslint/no-explicit-any
     2:9   error  'unused' is assigned a value but never used  @typescript-eslint/no-unused-vars
     3:20  error  No magic number: 42                          @typescript-eslint/no-magic-numbers

   ✖ 3 problems (3 errors, 0 warnings)
   husky - pre-commit script failed (code 1)
   ```
4. **Gegenprüfung danach (`git log --oneline -1`):**
   ```text
   c9b9bda Update README.md
   ```
   Es wurde kein Commit erzeugt; `src/lint-gate-test.ts` wurde anschließend wieder aus dem Staging entfernt und gelöscht.
