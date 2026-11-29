# AI-LOG — Eric Drößiger (Schritt 4, Person 2)

Mein Protokoll für Schritt 4. Ich war für Aufgabe B zuständig, also für den Linter als Qualitäts-Gate. Außerdem habe ich die Erweiterung von Georg (Aufgabe A) im Cross-Review geprüft. Das Log aus Schritt 2 liegt unter [`docs/schritt2/AI-LOG-Droessiger.md`](../schritt2/AI-LOG-Droessiger.md).

Alle Einträge sind vom 29.11.2026. Als Tool habe ich durchgehend Claude Code in der Desktop-App verwendet.

---

## 1. Einträge


### Eintrag 1 — Cross-Review: Tastatur-Navigation von Georg

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Claude Code (Desktop-App) |
| **Prompt** | `Der Pull request hat folgende bemerkung: [eingefügte PR-Beschreibung von Georg] Wenn ich die tastatur verwende funktioniert nur tabulator. Warum?` |
| **Zweck** | Beim Testen von PR #3 haben bei mir die Pfeiltasten nicht funktioniert, nur Tab. Ich wollte wissen, ob das ein Fehler in `SessionList.vue` ist oder an meinem Test liegt. |
| **Übernommen** | Die Erklärung, dass `handleKeydown` am `<ul>` hängt und die Pfeiltasten erst greifen, wenn ein Session-Titel oder Bookmark-Button fokussiert ist.|
| **Korrigiert/Abgelehnt** | Am Code von Georg musste nichts geändert werden, der Fehler lag auf meiner Seite. Für das Review habe ich mir aber notiert, dass im Hinweistext stehen könnte, dass man zuerst mit Tab in die Liste muss. |
| **Prüfmethode** | Manueller Re-Test im Browser: mit Tab bis zum ersten Session-Titel, danach ↑/↓, Home/End und ←/→ zwischen Titel-Link und Bookmark-Button. Hat funktioniert. |

### Eintrag 2 — Projekt-Review und was für mich als Person 2 offen ist

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Claude Code (Desktop-App) |
| **Prompt** | `Do a complete review of the state of the project. The next assignment is 06b Team Assignment.pdf . Check what needs to be done to complete it and give me an overview what is left on my end. I am Person 2.` |
| **Zweck** | Überblick, was nach dem Merge von PR #3 für mich noch fehlt (Gate, AI-LOG, Reflexion), und wie viel Arbeit strengere Regeln im bestehenden Code verursachen würden. |
| **Übernommen** | Die Liste der offenen Punkte und der Probelauf mit strengeren Regeln, ohne Dateien zu ändern: nur die Pflichtregeln ergeben 5 Fehler (alle `no-magic-numbers` in `vite.config.ts`). Mit `explicit-function-return-type` und `no-console` kommen 27 weitere dazu. Außerdem die Anmerkungen zu Georgs Log (Einträge 2 und 3 haben keinen Prompt im Wortlaut). |
| **Korrigiert/Abgelehnt** | `explicit-function-return-type` und `no-console` habe ich bewusst weggelassen. 27 Fehler in Composables, Router und `main.ts` hätten bedeutet, viel fremden Code anzufassen, und die `console`-Ausgaben bei der Service-Worker-Registrierung in `main.ts` sind gewollt. Die Pflicht aus dem PDF ist mit den drei anderen Regeln erfüllt. |
| **Prüfmethode** | Vorher selbst `npx oxlint .`, `npx eslint .` und `npm run type-check` laufen lassen, alle mit Exit-Code 0. Damit habe ich auch die Angaben in Georgs Prüfmethoden-Spalte bestätigt. Die 5 Fehler aus dem Probelauf habe ich später mit meiner echten Config nachgestellt (siehe Eintrag 3). |

### Eintrag 3 — Regeln in `eslint.config.ts` verschärfen

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Claude Code (Desktop-App) |
| **Prompt** | `Can you create me a guide for this?` (bezogen auf den Punkt „Tighten eslint.config.ts“ aus der vorherigen Antwort) |
| **Zweck** | Schritt-für-Schritt-Anleitung, mit der ich die Regeln selbst eintragen und die gefundenen Fehler beheben kann. |
| **Übernommen** | Der Block `app/quality-gate` am Ende von `eslint.config.ts` mit `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-unused-vars` und `@typescript-eslint/no-magic-numbers`, alles auf `error`. Die Basisregeln `no-unused-vars` und `no-magic-numbers` sind `off`, weil sie TypeScript nicht verstehen. Außerdem die benannten Konstanten in `vite.config.ts` (`SECONDS_PER_DAY`, `CACHE_MAX_AGE_DAYS`, `HTTP_STATUS_OK` …) statt `60 * 60 * 24 * 7` und `[0, 200]`. |
| **Korrigiert/Abgelehnt** | Den Kommentar über dem Block habe ich selbst umformuliert. `maxEntries: 5` habe ich so gelassen, weil die Regel Zahlen in Objekt-Properties standardmäßig nicht meldet. Ein eigener Name dafür hätte nichts klarer gemacht. |
| **Prüfmethode** | `npx eslint --print-config src/main.ts` zeigt danach für alle drei Regeln `2` (error). `npx eslint . --no-cache` zuerst mit den 5 erwarteten Fehlern in `vite.config.ts` (Zeilen 119 und 122), nach dem Umbau ohne Fehler. `npm run type-check` und `npm run build` laufen durch, der Service Worker wird weiter generiert (`precache 56 entries`). Commit `83d1c6a`. |

### Eintrag 4 — Block-Mechanismus: Pre-Commit-Hook und GitHub Action

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Claude Code (Desktop-App) |
| **Prompt** | `here are some of the commands and the output [eingefügte Terminal-Ausgabe] Let's go with the next step` |
| **Zweck** | Die Regeln allein blocken nichts. Ich brauchte einen Mechanismus, der einen fehlerhaften Commit wirklich verhindert, und zusätzlich einen, den man nicht mit `--no-verify` umgehen kann. |
| **Übernommen** | Script `lint:check` (`oxlint . && eslint . --max-warnings=0`, ohne `--fix`), Husky mit `.husky/pre-commit` (`npx lint-staged` + `npm run type-check`), lint-staged-Konfiguration in `package.json` und `.github/workflows/lint.yml` mit `npm ci`, `lint:check` und `type-check`. |
| **Korrigiert/Abgelehnt** | Beim Probelauf lief in lint-staged zuerst oxlint. Das hat nur die ungenutzte Variable gemeldet und abgebrochen, das `any` hat ESLint gar nicht mehr gesehen. Deshalb steht ESLint jetzt vorne. `--fix` habe ich im Gate bewusst weggelassen, weil es blocken und nicht still reparieren soll. Die Hook-Datei habe ich im Editor bearbeitet und nicht mit PowerShell, weil `Set-Content` sonst ein BOM an den Anfang schreibt. |
| **Prüfmethode** | Claude hat das Setup vorher auf einer Wegwerf-Kopie des Branches getestet: Ein normaler Commit ging durch, ein Commit mit `any` und ungenutzter Variable wurde mit `husky - pre-commit script failed (code 1)` abgelehnt. **[TODO: eigenen Test ergänzen, siehe Abschnitt 3.]** |

### Eintrag 5 — Entwurf dieses AI-LOGs

| Feld | Inhalt |
| :--- | :--- |
| **Datum** | 29.11.2026 |
| **Tool** | Claude Code (Desktop-App) |
| **Prompt** | `Create a first draft of the AI LOG from this conversation that I can review and edit myself` |
| **Zweck** | Die Einträge 1–4 aus dem Gesprächsverlauf zusammenfassen, damit Prompts und Ergebnisse vollständig drinstehen. |
| **Übernommen** | Grundstruktur mit den 7 Feldern und die Zusammenfassung der Einträge 1–4. |
| **Korrigiert/Abgelehnt** | Eigene Rehtschreibfehler korrigiert |
| **Prüfmethode** | Jeden Eintrag gegen den echten Stand geprüft: Dateinamen und Regelnamen gegen `eslint.config.ts`, `vite.config.ts` und `package.json`, Fehlerzahlen gegen meine Terminal-Ausgaben, Commit-Hash gegen `git log`. **[TODO: nach dem Gegenlesen bestätigen.]** |

---

## 2. Bewusst nicht mit AI erzeugt

1. **Test von Georgs Tastatur-Navigation (Cross-Review, Aufgabe A)**
   Den Test im Browser habe ich selbst von Hand gemacht: mit Tab in die Session-Liste, dann Pfeiltasten, Home/End und ←/→ zwischen Titel-Link und Bookmark-Button. Ob sich eine Tastatur-Navigation richtig anfühlt und der Fokus dort landet, wo man ihn erwartet, kann ich nur beurteilen, wenn ich selbst durch die Liste navigiere. Ein automatischer Test hätte mir nur gesagt, dass ein Element den Fokus hat.
2. **Einbau des Linters in `eslint.config.ts` und `vite.config.ts` (Aufgabe B)**
   Die AI hat mir erklärt, was zu tun ist (siehe Eintrag 3), die Änderungen an den Dateien habe ich aber selbst von Hand gemacht. Den Regel-Block eingetragen, die Magic Numbers in `vite.config.ts` durch Konstanten ersetzt und danach selbst `eslint`, `type-check` und `build` laufen lassen. Ich wollte das Setup verstehen und nicht nur eine generierte Config übernehmen, weil ich das Gate im Team vertreten und später auch anpassen können muss.

---

## 3. Nachweis Qualitäts-Gate (gemeinsamer Test mit Georg)

**[TODO: nach dem Test einfügen]**

- Terminal-Log oder Screenshot von meinem geblockten Commit (`src/lint-gate-test.ts` mit `any`, ungenutzter Variable und Magic Number)
- `git log --oneline -1` danach, um zu zeigen, dass kein Commit entstanden ist
- Georgs Test auf seinem Rechner nach `npm install`
- Optional: roter GitHub-Actions-Lauf nach einem Push mit `--no-verify`
