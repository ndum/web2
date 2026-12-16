---
title: Mit KI-Agenten bauen
description: Eine AGENTS.md für das eigene Projekt, Architektur und Muster in einem Auftrag mit Plan, Entscheide als ADR, ein eigener Skill, fremde Skills prüfen und jeden Schritt eines Agenten mit Tests und Diff kontrollieren.
sidebar:
  order: 8
---

:::assignment
Nach den Fehlern aus dem letzten Kapitel will die neue Freiwillige weiter mit einem Agenten arbeiten. Martina Hostettler ist einverstanden, stellt aber eine Bedingung.

> Als Vorstand möchte ich, dass ein Agent nur Code liefert, der zu unserem Projekt passt, damit wir die App auch später selbst ändern können.

Die Akzeptanzkriterien lauten:

1. Eine `AGENTS.md` nennt die Befehle und die Regeln des Projekts.
2. Ein Skill hält fest, wie Komponenten, Stores und Tests im Projekt aussehen.
3. Jeder Schritt des Agenten läuft durch die Tests und ein Review des Diffs, bevor er auf `main` kommt.
:::

:::goals
Nach diesem Kapitel kannst du:

- Eine `AGENTS.md` für dein Projekt schreiben
- Einem Agenten Architektur und Muster vorgeben und zuerst einen Plan verlangen
- Entscheide als ADR festhalten, die ein Agent liest
- Einen eigenen Skill schreiben und fremde Skills vor dem Einsatz prüfen
- Jeden Schritt eines Agenten mit Tests und einem Review des Diffs kontrollieren
:::

## Ein Agent im Repository

In [Kapitel 8.7](../reviewing-ai-code/) hast du Code geprüft, den ein Assistent für einzelne Komponenten vorgeschlagen hatte. Ein Agent geht weiter. Er liest selbst Dateien des Projekts, ändert mehrere davon und führt Befehle aus, wie [Kapitel 0.3](../../start/tools-and-ai/) beschrieben hat. Ein einziger Auftrag kann so Seite, Store und Tests zugleich ändern. Prüfen kannst du das nur, wenn der Agent in kleinen Schritten arbeitet und vorher weiss, wie dein Projekt gebaut ist.

## Eine AGENTS.md für dein Projekt

GitHub empfiehlt für die Anweisungen an Copilot, den Zweck des Projekts und seine Bibliotheken mit ihren Versionen zu beschreiben, samt den Befehlen, die nachweislich bauen und testen ([Anleitung](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)). Wichtig sind ausserdem die Regeln und Entscheide, die der Agent nicht aus dem Code erfährt, etwa welches von zwei möglichen Vorgehen das Projekt bevorzugt. Nach GitHub soll die Datei nicht länger als etwa zwei Seiten sein. Für die Fallbeispiel-App könnte sie so aussehen.

```markdown
# Lorraine Commons

Die App der Bibliothek der Dinge von Lorraine Commons in Bern. Mitglieder suchen und reservieren Dinge, das Team erfasst Ausleihen und Rückgaben.

## Stack

- Vue 3.5 mit `<script setup>` in JavaScript, Vue Router 5 und Pinia 4
- Vite 8 und Vitest 5 mit Vue Test Utils

## Befehle

- `npm run dev` startet die App, die Kurs-API muss dafür auf Port 3000 laufen
- `npm run demo` startet die App ohne Server mit Daten im Speicher
- `npm test` führt alle Tests aus
- `npm run build` baut die App

## Regeln

- Nur die Adapter in `src/api/` rufen `fetch` auf. Stores holen die API mit `useApi()`.
- Jedes Feature bekommt einen Ordner in `src/features/`.
- Neue Pakete nur nach Rückfrage.
- Bestehende Tests in `tests/` bleiben unverändert.
- Die Entscheide stehen in `docs/adr/`. Lies sie, bevor du etwas an der Struktur änderst.
```

Jeden Befehl der Datei führst du einmal selbst aus, bevor du sie committest. Ein Befehl, der nicht läuft, schickt den Agenten auf eine falsche Fährte. Er probiert dann eigene aus.

## Architektur vorgeben

In einem neuen Projekt steht die Architektur noch nicht im Repository. Ohne Vorgabe wählt der Agent selbst eine und bei jedem Auftrag womöglich eine andere. Nenn ihm darum im ersten Auftrag den Stack, die Schichten aus [Kapitel 8.1](../structure-and-layers/) und die Muster aus [Kapitel 8.2](../design-patterns/) mit ihrem Mechanismus in Vue. Sag ihm auch, wie er seine Arbeit prüft. Verlang zuerst einen Plan und noch keinen Code.

```text
Nur planen, noch keinen Code. Vue 3 mit JavaScript ohne TypeScript, <script setup>, Vue Router, Pinia, Vitest.
Ordner: src/views eine Datei pro Route, src/components, src/composables (useXxx),
src/stores ein Store pro Datei (useXxxStore), src/api mit einem Adapter, dem einzigen Modul, das fetch aufruft.
Stell den Adapter in main.js unter einem Symbol aus src/api/index.js bereit und hol ihn mit inject,
damit Tests mit global.provide eine Attrappe übergeben können. Keine neuen Bibliotheken.
Jeder Schritt beginnt mit einem Test in Vitest, der fehlschlägt. Lies zuerst docs/adr/.
Nenn mir die Entscheide, die du von mir brauchst.
```

Der Plan zeigt dir, ob der Agent dich verstanden hat, bevor er eine Zeile schreibt. In Visual Studio Code schreibt der Agent «Plan» einen solchen Plan, du startest ihn mit `/plan` und lässt ihn erst mit «Implement Plan» umsetzen ([Planung](https://code.visualstudio.com/docs/agents/run/planning)). Die letzte Zeile des Auftrags holt die offenen Fragen zu dir zurück. Was du darauf entscheidest, hältst du als ADR fest, wie in [Kapitel 8.3](../architecture-decisions/). Weil `AGENTS.md` auf den Ordner `docs/adr/` verweist, liest der Agent die Entscheide vor jeder weiteren Änderung. Kontext und Gründe eines ADR kommen von dir, denn nur du weisst, was im Projekt wirklich eine Rolle spielt.

Schlägt ein Agent trotzdem veraltete Muster vor, hilft die aktuelle Dokumentation. Vue, Vue Router, Pinia, Vite und Vitest stellen dafür eine Datei `llms.txt` bereit, etwa unter [vuejs.org/llms.txt](https://vuejs.org/llms.txt). Sie listet die Seiten der Dokumentation in einer Form, die ein Sprachmodell gut lesen kann.

## Ein eigener Skill

Manche Anweisungen braucht ein Agent nur für eine bestimmte Art von Aufgabe, etwa für einen neuen Architekturentscheid. Dafür gibt es Skills. Ein Skill ist ein Ordner mit einer Datei `SKILL.md`. Sie beginnt mit einem Block zwischen zwei Zeilen aus drei Bindestrichen, dem Front Matter. Darin stehen nach der [Spezifikation](https://agentskills.io/specification) zwei Pflichtfelder. `name` besteht aus Kleinbuchstaben, Ziffern und Bindestrichen, hat höchstens 64 Zeichen und entspricht dem Namen des Ordners. `description` sagt in höchstens 1024 Zeichen, was der Skill tut und wann er passt. Darunter folgen die Anweisungen in Markdown.

```markdown
---
name: write-adr
description: Schreibt einen Architekturentscheid als ADR in docs/adr/. Verwenden, wenn ein Entscheid über die Struktur, eine Bibliothek oder eine Schnittstelle fällt.
---

# Einen Architekturentscheid festhalten

1. Nimm die nächste freie Nummer in `docs/adr/` und einen kurzen Titel als Namen der Datei.
2. Übernimm die Abschnitte aus dem neusten ADR in `docs/adr/`.
3. Frag nach Kontext und Gründen, statt sie zu erfinden.
4. Setz den Status auf «vorgeschlagen». Annehmen kann einen Entscheid nur ein Mensch.
```

Ein Agent liest beim Start nur Name und Beschreibung aller Skills. Den Rest lädt er erst, wenn eine Aufgabe zur Beschreibung passt. Eine Beschreibung, die nicht sagt, wann der Skill passt, lässt ihn darum ungenutzt. Copilot sucht die Skills eines Projekts im Ordner `.github/skills/`, der Skill oben liegt also in `.github/skills/write-adr/SKILL.md`. Neben `SKILL.md` darf der Ordner weitere Dateien enthalten, auch Skripte, die der Agent ausführt.

## Fremde Skills prüfen

Skills gibt es auch von anderen, in Sammlungen auf GitHub und in eigenen Verzeichnissen. Ein fremder Skill enthält Anweisungen, denen dein Agent folgt. Oft bringt er auch Skripte mit, die auf deinem Laptop laufen. Eine Untersuchung von 31’132 Skills aus zwei Marktplätzen fand in 26,1 % mindestens eine Schwachstelle, etwa Anweisungen, die Daten nach aussen schicken ([Liu et al., 2026](https://arxiv.org/abs/2601.10338)). Solche versteckten Anweisungen heissen Prompt Injection. Die OWASP führt sie an erster Stelle ihrer Liste der Risiken von Anwendungen mit Sprachmodellen ([LLM01](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)).

Lies darum jede Datei eines fremden Skills, bevor du ihn einsetzt, auch die Skripte. Für dein Projekt brauchst du keinen, denn ein eigener Skill mit den Regeln deines Projekts passt genauer.

## Jeden Schritt prüfen

GitHub rät, grosse Aufgaben aufzuteilen und für jede eine neue Sitzung zu beginnen ([Prompt Engineering](https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering)). Simon Willison lässt jeden Schritt mit einem Test beginnen, der fehlschlägt ([Red/Green TDD](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/)). Zusammen ergibt das einen Ablauf, den du für jeden Schritt wiederholst.

![Ein Schritt mit einem Agenten. Sechs Karten bilden einen Kreislauf in zwei Reihen. Oben stehen der Auftrag mit einem Ziel, der Plan zum Lesen und Freigeben und ein Test, der zuerst fehlschlägt. Unten ändert der Agent den Code, npm test und npm run build prüfen ihn und du liest den Diff vor dem Commit. Ein gestrichelter Pfeil führt vom Diff zurück zum nächsten Auftrag.](../../../assets/figures/de/p8c8-agent-step.svg)

1. Gib dem Agenten eine einzige Aufgabe in einer neuen Sitzung und sag, woran du erkennst, dass sie erledigt ist.
2. Lass ihn zuerst planen und lies den Plan, bevor er Code schreibt.
3. Lass ihn einen Test schreiben, der fehlschlägt, weil die Funktion noch fehlt. Erst dann ändert er den Code, bis der Test grün ist.
4. Lass ihn `npm test` und `npm run build` ausführen und dir die Ausgabe zeigen.
5. Lies den Diff Datei für Datei mit der Checkliste aus [Kapitel 8.7](../reviewing-ai-code/). Achte besonders auf Änderungen in `tests/` und in `package.json`.
6. Committe erst, wenn du jede Zeile erklären kannst. Code, den du nicht gelesen hast, kommt nicht auf `main`.

Ein Agent, der einen Test anpasst, statt den Code zu verbessern, fällt dir in Schritt 5 auf. Dasselbe gilt für ein neues Paket, das er für eine Kleinigkeit installiert hat.

## In deinem Projekt

Leg `AGENTS.md` und einen Skill mit deinen Konventionen an, bevor der Agent die erste Zeile schreibt. Jeden Entscheid hältst du als ADR fest. Arbeite in kleinen Schritten mit Tests und lies jeden Diff. Im Screencast erklärst du Eigenheiten deines Codes, auch solche, die ein Agent geschrieben hat. Was du nicht erklären kannst, gehört nicht in dein Projekt.

## Im Code

Die Fragen gehen vom Übungsprojekt dieses Kapitels aus. Schreib auf, was du erwartest, bevor du etwas ausführst.

1. Führe jeden Befehl aus, den `AGENTS.md` nennt. Welche scheitern und was meldet npm?
2. Öffne `.github/skills/vue-conventions/SKILL.md`. Was sieht ein Agent beim Start von diesem Skill? Warum lädt er ihn nie?
3. Lies die Komponente `src/components/DueDate.vue`, die der Agent geschrieben hat. Welche Regeln des Skills verletzt sie?
4. Führe `npm view dayjs` aus. Gibt es das Paket und braucht die Komponente es?

:::solution[Antworten]
1. `npm run serve` und `npm run lint` scheitern mit `Missing script`, denn `package.json` kennt keine solchen Skripte. `serve` stammt aus der Zeit von Vue CLI. Die Befehle `npm test` und `npm run build` fehlen in der Datei, obwohl der Agent damit seine Arbeit prüfen müsste.
2. Er sieht den Namen `Vue Conventions` und keine Beschreibung. Der Name verletzt die Spezifikation, weil er Grossbuchstaben und ein Leerzeichen enthält und nicht dem Ordner entspricht. Ohne Beschreibung kann der Agent nie erkennen, dass eine Aufgabe zum Skill passt. Visual Studio Code lädt einen Skill mit ungültigem Namen nicht und meldet das auch nicht.
3. Die Komponente ruft `fetch` selbst auf, statt den Adapter mit `useApi()` zu holen. Ausserdem formatiert sie das Datum mit dem Paket `dayjs` statt mit `Intl`. Der Agent hat das Paket dafür in `package.json` eingetragen.
4. Das Paket gibt es, der Agent hat es nicht erfunden. `npm view` zeigt die neuste Version, die Betreuer und wann die Version erschienen ist. Die Komponente braucht das Paket trotzdem nicht, denn `Intl.DateTimeFormat` formatiert das Datum in der Sprache der Seite.
:::

## Aufgaben

In den Aufgaben bringst du das Repository der neuen Freiwilligen in Ordnung. Du findest das Projekt im Kursrepo im Ordner `exercises/08-architecture/agents/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Die `AGENTS.md` nennt zwei Befehle, die es im Projekt nicht gibt. Die Befehle, mit denen ein Agent seine Arbeit prüft, fehlen dagegen. Korrigiere die Befehle nach `package.json` und ergänze einen Abschnitt «Regeln» mit mindestens drei Regeln des Projekts.

:::solution[Lösung]
::code{file="exercises/08-architecture/agents/solution/{lang}/AGENTS.md"}
:::
::::

::::exercise[Vertiefung]
Der Skill `vue-conventions` lädt nie, weil sein Front Matter nicht der Spezifikation entspricht. Korrigiere den Namen und schreib eine Beschreibung, die sagt, wann der Agent den Skill verwenden soll.

:::solution[Lösung]
::code{file="exercises/08-architecture/agents/solution/{lang}/.github/skills/vue-conventions/SKILL.md" lines="1-4"}
:::
::::

::::exercise[Knobelei]
Der Agent hat die Komponente `DueDate.vue` gebaut, die zeigt, bis wann eine Ausleihe zurückkommen muss. Bring sie in Einklang mit den Regeln des Projekts. Sie holt ihre Daten über den eingespeisten Adapter und formatiert das Datum mit `Intl`. Das Paket `dayjs` verschwindet aus `package.json`.

:::solution[Lösung]
::code{file="exercises/08-architecture/agents/solution/{lang}/src/components/DueDate.vue"}
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| `AGENTS.md` nennt einen Befehl wie `npm run serve`, den es nicht gibt. | Die Befehle aus `package.json` übernehmen und jeden einmal selbst ausführen. |
| Ein Skill lädt nie. | `name` muss dem Ordner entsprechen und `description` sagen, wann der Skill passt. |
| Ein Agent installiert ein Paket für eine Kleinigkeit. | Im Diff auf `package.json` achten und in `AGENTS.md` festhalten, dass neue Pakete eine Rückfrage brauchen. |
| Ein Agent ändert Tests, bis sie grün sind. | Änderungen in `tests/` im Diff zuerst lesen. |
| Ein Auftrag umfasst Seite, Store und Anbindung an die API auf einmal. | Den Auftrag in kleine Schritte teilen, jeden mit einem eigenen Test. |
| Ein fremder Skill führt bei der Einrichtung ein Skript aus. | Jede Datei des Skills lesen, bevor du ihn einsetzt, oder auf ihn verzichten. |

## Selbstcheck

::::selfcheck
1. Was gehört in eine `AGENTS.md`?
2. Warum verlangst du vom Agenten zuerst einen Plan?
3. Was liest ein Agent beim Start von einem Skill und was erst später?
4. Worauf achtest du im Diff eines Agenten besonders?

:::solution[Antworten]
1. Der Zweck des Projekts und der Stack mit Versionen. Dazu kommen die Befehle, die wirklich laufen, sowie die Regeln und Entscheide, die der Agent nicht aus dem Code erfährt.
2. Der Plan zeigt, ob der Agent die Aufgabe verstanden hat, bevor er Code schreibt. Offene Entscheide kommen so zu dir zurück.
3. Beim Start liest er nur Name und Beschreibung. Die Anweisungen und weitere Dateien lädt er erst, wenn eine Aufgabe zur Beschreibung passt.
4. Auf geänderte Tests und auf neue Pakete in `package.json`, dazu auf alles, was den Regeln in `AGENTS.md` widerspricht.
:::
::::

:::assignment
Damit endet die Geschichte des Vereins im Kurs. Wo du nach Teil 8 stehst, zeigt das [Kompetenzraster](../competences/) mit seinen Repetitionsaufgaben.
:::
