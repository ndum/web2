---
title: Kompetenzraster für Teil 8
description: Was du nach Teil 8 kannst und wie du es selbst prüfst, dazu der Stand der App nach Teil 8.
sidebar:
  label: Kompetenzraster
  order: 9
---

Teil 8 ist freiwillig. Mit diesem Raster schätzt du ein, ob du seine Kapitel in deinem Projekt anwenden kannst. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Deine Lösung vergleichst du danach mit den Aufgaben und Lösungen des Kapitels und mit dem Abschnitt, auf den die letzte Spalte verweist. Die Repetitionsaufgaben unter dem Raster haben eigene Lösungen zum Aufklappen.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| eine App nach Features ordnen | Ordne eine App mit Katalog und Favoriten nach Features und begründe, wohin die Karte eines Dings gehört. | [Projektstruktur und Schichten](../structure-and-layers/#ordner-nach-feature) |
| die Schichten einer SPA benennen | Zeichne die Schichten der Fallbeispiel-App und die Richtung ihrer Imports. | [Projektstruktur und Schichten](../structure-and-layers/#schichten) |
| Regeln der Struktur mit einem Test prüfen | Schreib einen Test, der `fetch` ausserhalb von `src/api` meldet. | [Projektstruktur und Schichten](../structure-and-layers/#regeln-prüfen) |
| Darstellung und Container trennen | Mach eine Karte unabhängig von jedem Store. | [Entwurfsmuster in SPAs](../design-patterns/#darstellung-und-container) |
| Abhängigkeiten mit `provide` und `inject` übergeben | Gib einem Store die API über `inject` und ersetze sie in einem Test. | [Entwurfsmuster in SPAs](../design-patterns/#abhängigkeiten-mit-provide-und-inject) |
| einen Adapter und Strategien schreiben | Übersetze ein fremdes Format mit einem Adapter und sortiere mit einer Tabelle von Strategien. | [Entwurfsmuster in SPAs](../design-patterns/#ein-adapter-für-die-api) |
| einen Architekturentscheid festhalten | Schreib ein ADR mit Status, Kontext, Entscheid und Konsequenzen. | [Architekturentscheide festhalten](../architecture-decisions/#der-aufbau) |
| einen Entscheid ersetzen | Ersetze ein ADR durch ein neues, ohne das alte zu löschen. | [Architekturentscheide festhalten](../architecture-decisions/#ein-entscheid-ersetzt-einen-anderen) |
| Komponenten über ihr Verhalten testen | Teste ein Formular über Eingaben, Meldungen und Events. | [Testen](../testing/#eine-komponente-testen) |
| Stores mit ersetztem `fetch` testen | Teste einen Store, der eine Anfrage sendet, ohne Server. | [Testen](../testing/#einen-store-testen-und-fetch-ersetzen) |
| meine Tests mit Mutanten prüfen | Erkläre, was ein Mutant, der alle Tests besteht, über deine Tests sagt. | [Testen](../testing/#tests-prüfen-mit-mutanten) |
| Bedienelemente benennen und beschriften | Gib einem Knopf, der nur ein Zeichen zeigt, einen Namen. | [Barrierefreiheit](../accessibility/#namen-für-knöpfe-und-links) |
| den Fokus nach einer Änderung setzen | Setz den Fokus nach dem Entfernen eines Eintrags auf den nächsten. | [Barrierefreiheit](../accessibility/#der-fokus-nach-einer-änderung) |
| Statusmeldungen ausgeben | Melde die Zahl der Treffer in einer Live-Region. | [Barrierefreiheit](../accessibility/#statusmeldungen) |
| eine SPA für GitHub Pages bauen | Setz Basispfad und `404.html` für eine Projektseite. | [Build und Deployment](../build-and-deployment/#eine-rückfallseite-für-github-pages) |
| Umgebungsvariablen und Modi einsetzen | Erkläre, welche Dateien `vite build --mode demo` liest und was davon in den Browser gelangt. | [Build und Deployment](../build-and-deployment/#umgebungsvariablen-und-modi) |
| einen Workflow schreiben, der testet, baut und veröffentlicht | Schreib einen Workflow für GitHub Pages, der bei einem gescheiterten Test nichts veröffentlicht. | [Build und Deployment](../build-and-deployment/#ein-workflow-von-github-actions) |
| Muster aus Vue 2 erkennen und übersetzen | Übersetze einen Filter und `this` in `<script setup>` nach Vue 3. | [KI-generierten Code prüfen](../reviewing-ai-code/#muster-aus-vue-2) |
| verlorene Reaktivität und geänderte Props beheben | Finde in vorgeschlagenem Code einen direkt zerlegten Store und eine geänderte Prop. | [KI-generierten Code prüfen](../reviewing-ai-code/#verlorene-reaktivität) |
| vorgeschlagenen Code mit einer Checkliste prüfen | Prüf ein Stück Vue-Code mit der Checkliste und nenne zu jedem Fund die Quelle. | [KI-generierten Code prüfen](../reviewing-ai-code/#eine-checkliste) |
| eine `AGENTS.md` für mein Projekt schreiben | Nenne vier Angaben, die in die `AGENTS.md` eines Vue-Projekts gehören. | [Mit KI-Agenten bauen](../building-with-agents/#eine-agentsmd-für-dein-projekt) |
| einem Agenten Architektur und Muster vorgeben | Schreib den ersten Auftrag für ein neues Projekt mit Stack, Schichten, Adapter und Tests, der zuerst einen Plan verlangt. | [Mit KI-Agenten bauen](../building-with-agents/#architektur-vorgeben) |
| einen eigenen Skill schreiben und fremde Skills prüfen | Schreib das Front Matter eines Skills `write-tests` und nenne, was du an einem fremden Skill vor dem Einsatz liest. | [Mit KI-Agenten bauen](../building-with-agents/#ein-eigener-skill) |
| jeden Schritt eines Agenten mit Tests und Diff kontrollieren | Zähle die sechs Schritte des Ablaufs auf und sag, worauf du im Diff besonders achtest. | [Mit KI-Agenten bauen](../building-with-agents/#jeden-schritt-prüfen) |

Diese Zeilen helfen dir, dein Projekt sauber zu strukturieren, zu testen und barrierefrei zu machen. Die [Prüfung](../../exam/) fragt Teil 8 nicht ab.

## Repetitionsaufgaben

Diese Aufgaben wiederholen Teil 8. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Fehler finden]
Diese Seite liegt in `src/features/catalog/ItemView.vue` der Fallbeispiel-App. Welche zwei Regeln der Struktur bricht sie und wie korrigierst du sie?

```vue
<script setup>
import { onMounted, ref } from 'vue'

import { useReservationsStore } from '@/features/reservations/reservationsStore.js'

const props = defineProps({ id: { type: Number, required: true } })
const reservations = useReservationsStore()
const item = ref(null)

onMounted(async () => {
  const response = await fetch('/api/de/items')
  item.value = (await response.json()).find((thing) => thing.id === props.id)
})
</script>
```

:::solution[Lösung]
Die Seite importiert den Store an der `index.js` des Features vorbei. Richtig ist `import { useReservationsStore } from '@/features/reservations'`. Ausserdem ruft sie `fetch` ausserhalb von `src/api` auf, obwohl nur die Schicht für die API die Adressen der Kurs-API kennen soll. Das Ding holt die Seite darum aus dem Store des Katalogs, etwa mit `useCatalogStore().byId(props.id)`. Der Test der Architektur nennt die Datei bei beiden Regeln.
:::
::::

::::exercise[Vorhersagen]
Was gibt das Programm aus? Schreib beide Zeilen auf.

::code{file="examples/08-architecture/review/{lang}/sorters.mjs" run="false"}

:::solution[Lösung]
```text
deposit: Bohrmaschine, Stichsäge, Festbankgarnitur, Zelt für vier Personen, Velo-Anhänger, Beamer
availability: Beamer, Bohrmaschine, Stichsäge, Festbankgarnitur, Velo-Anhänger, Zelt für vier Personen
```

Bei gleichem Pfand entscheidet `byName`, darum steht die Bohrmaschine vor der Stichsäge. Für die Verfügbarkeit wird `null` zu einem leeren Text, der vor jedem Datum steht, darum kommt zuerst, was da ist. Velo-Anhänger und Zelt sind beide am 12.11.2026 zurück, dort entscheidet wieder der Name.
:::
::::

::::exercise[Begründen]
ADR 4 der Fallbeispiel-App hält fest, dass die App die Kurs-API über den Proxy von Vite erreicht. Später liefert ein Server des Vereins App und API unter derselben Adresse aus und der Proxy fällt weg. Was geschieht mit ADR 4 und was steht im neuen ADR? Begründe beides.

:::solution[Lösung]
ADR 4 bleibt stehen, sein Status lautet «Ersetzt durch ADR 8» mit einem Link. Wer später fragt, warum die App einmal einen Proxy brauchte, findet dort den Grund, nämlich die zwei Origins in der Entwicklung. Das neue ADR bekommt mit der 8 die nächste freie Nummer und nennt in seinem Status, dass es ADR 4 ersetzt. Sein Kontext beschreibt den Server, der App und API gemeinsam ausliefert, der Entscheid den neuen Weg in ganzen Sätzen. Die Konsequenzen nennen Vor- und Nachteile.
:::
::::

::::exercise[Vorhersagen]
Das Programm lässt zwei Tests gegen die richtige Grenze von sieben Tagen und gegen drei Mutanten laufen. Was gibt es aus? Welche zwei Tests fehlen, damit jeder Mutant auffällt?

::code{file="examples/08-architecture/review/{lang}/mutants.mjs" run="false"}

:::solution[Lösung]
```text
MAX_DAYS = 7: alle Tests bestehen
MAX_DAYS = 6: alle Tests bestehen
MAX_DAYS = 9: alle Tests bestehen
MAX_DAYS = 10: 1 Test scheitert
```

Drei Tage sind bei jeder dieser Grenzen erlaubt und der Test mit zehn Tagen scheitert erst, wenn die Grenze selbst zehn Tage erlaubt. Die Mutanten 6 und 9 bleiben darum unbemerkt. Ein Test mit genau sieben Tagen, die gelten, fängt die Grenze 6. Ein Test mit acht Tagen, die nicht gelten, fängt die Grenzen 9 und 10. Eine Grenze prüft ein Test darum auf beiden Seiten.
:::
::::

::::exercise[Ergänzen]
Die Hilfsfunktion ruft ein Composable in einer kleinen App auf, damit `inject` funktioniert. Ergänze die Lücken (1) bis (3), sodass der Test besteht.

```js
import { createApp } from 'vue'
import { expect, it } from 'vitest'

import { apiKey, useApi } from '../src/api/index.js'
import { createMemoryApi } from '../src/api/memory.js'

function withSetup(composable, provides = {}) {
  let result
  const app = createApp({
    setup() {
      // (1)
      return () => {}
    },
  })
  for (const key of Reflect.ownKeys(provides)) app.provide(key, provides[key])
  // (2)
  return [result, app]
}

it('gibt useApi die API, die die App bereitstellt', () => {
  const api = createMemoryApi()
  const [result, app] = withSetup(() => useApi(), /* (3) */)
  expect(result).toBe(api)
  app.unmount()
})
```

:::solution[Lösung]
1. `result = composable()` ruft das Composable in `setup` auf, während Vue die Komponente aufbaut.
2. `app.mount(document.createElement('div'))` hängt die App ein und erst dabei läuft `setup`.
3. `{ [apiKey]: api }` gibt der App die Attrappe unter dem Schlüssel, den `useApi` liest.

Die Werte stehen bereit, bevor die App eingehängt wird, denn `inject` liest sie in `setup`. Die ganze Hilfsfunktion steht im Kapitel [Testen](../testing/#composables-testen).
:::
::::

::::exercise[Fehler finden]
Für einen Screenreader ist diese Suche schwer zu bedienen. Finde die zwei Fehler und korrigiere sie.

```vue
<template>
  <input v-model="query" type="search" placeholder="Suchen">
  <p v-if="query" role="status">{{ hits.length }} Dinge gefunden</p>
</template>
```

:::solution[Lösung]
Das Feld hat nur einen Platzhalter. Er verschwindet beim Tippen und erreicht meist den nötigen Kontrast nicht, darum braucht das Feld ein `label`, das mit `for` auf seine `id` zeigt. Die Live-Region erscheint wegen `v-if` erst zusammen mit ihrer ersten Meldung und bleibt darum stumm. Sie muss von Anfang an auf der Seite stehen, nur ihr Inhalt ändert sich.

```vue
<template>
  <label for="search">Suchen</label>
  <input id="search" v-model="query" type="search">
  <p role="status">{{ hits.length }} Dinge gefunden</p>
</template>
```
:::
::::

::::exercise[Begründen]
Die Demo auf der Kursseite läuft im Hash-Modus. Dein eigenes Projekt kann auf GitHub Pages dagegen im History-Modus laufen, wenn es eine `404.html` mitbringt. Begründe beide Entscheide.

:::solution[Lösung]
Die Demo liegt in einem Ordner der Kursseite. Deren `404.html` gehört dem Kurs. Eine eigene Rückfallseite kann die Demo dort nicht mitbringen. Den Teil nach `#` schickt der Browser nie an den Server, darum funktioniert jede Adresse der Demo auch beim Neuladen. Dein Projekt liegt in einem eigenen Repository und die `404.html` seiner Seite auf GitHub Pages bestimmst du selbst. Als Kopie von `index.html` startet sie die App auf jeder Adresse und die Adressen bleiben ohne `#`.
:::
::::

::::exercise[Fehler finden]
Ein KI-Assistent hat diese Liste der überfälligen Ausleihen vorgeschlagen. Der Store ersetzt seine Liste `loans`, sobald die Ausleihen geladen sind. Finde die zwei Fehler und korrigiere sie.

```vue
<script setup>
import { computed } from 'vue'

import { useLoansStore } from '@/stores/loans.js'

const { loans } = useLoansStore()
const overdue = computed(() => loans.filter((loan) => loan.until < '2026-11-18'))
</script>

<template>
  <ul>
    <li v-for="loan in overdue" :key="loan.id">{{ loan.name }}, {{ loan.until | date }}</li>
  </ul>
</template>
```

:::solution[Lösung]
Das direkte Zerlegen holt die Liste, die beim Aufruf im Store steht. Dabei verliert es die Verbindung zum Store. Ersetzt der Store die Liste nach dem Laden, zeigt die Seite weiter die alte, leere. `storeToRefs` hält die Verbindung und der berechnete Wert liest dann `loans.value`. Der Filter `| date` stammt aus Vue 2. In Vue 3 ist `|` ein bitweises Oder. Sobald die Liste Einträge hat, steht statt des Datums eine 0 da. Eine Funktion übernimmt die Arbeit des Filters.

```vue
<script setup>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { useLoansStore } from '@/stores/loans.js'

const { loans } = storeToRefs(useLoansStore())
const overdue = computed(() => loans.value.filter((loan) => loan.until < '2026-11-18'))
const formatDate = (day) => new Date(day).toLocaleDateString('de-CH', { timeZone: 'UTC' })
</script>

<template>
  <ul>
    <li v-for="loan in overdue" :key="loan.id">{{ loan.name }}, {{ formatDate(loan.until) }}</li>
  </ul>
</template>
```
:::
::::

::::exercise[Fehler finden]
Diese `AGENTS.md` soll einem Agenten das Projekt erklären. Finde die drei Stellen, die ihn in die Irre führen.

```markdown
# Ausleihen

## Befehle

- `npm run serve` startet die App
- `npm test` führt die Tests aus

## Regeln

- Wenn ein Test fehlschlägt, passe ihn an
- Installiere Pakete, wo sie Arbeit sparen
```

:::solution[Lösung]
`npm run serve` stammt aus Vue CLI, Projekte mit Vite starten mit `npm run dev`. Die erste Regel lässt den Agenten Tests anpassen, statt den Code zu verbessern. Grüne Tests sagen dann nichts mehr. Die zweite Regel lädt ihn ein, für jede Kleinigkeit ein Paket zu installieren, dabei brauchen neue Pakete eine Rückfrage. Ausserdem fehlt `npm run build`, mit dem der Agent prüft, ob die App baut.
:::
::::

## Die App nach Teil 8

Was die Aufträge von Martina Hostettler in diesem Teil ergeben haben, steht im Kursrepo im Ordner `case/08-architecture/de`. Die Dateien liegen nach Features geordnet, nur `src/api` spricht mit dem Server und die Stores bekommen die API von `main.js`. Die Entscheide stehen in `docs/adr`. Die App lässt sich mit der Tastatur und einem Screenreader bedienen und die [Demo](../../demo/de/) läuft ohne Server auf der Kursseite. Die Tests im Ordner `tests` prüfen die Wünsche aus allen Teilen, dazu die Regeln der Struktur und die Barrierefreiheit.

```bash
npm install
npm test
npm run demo
```
