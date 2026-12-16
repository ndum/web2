---
title: Kompetenzraster für Teil 5
description: Was du nach Teil 5 kannst und wie du es selbst prüfst, dazu der Stand der App nach Teil 5.
sidebar:
  label: Kompetenzraster
  order: 5
---

Mit diesem Raster schätzt du ein, ob du für Teil 6 bereit bist. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Fällt sie dir leicht, hast du das Ziel erreicht. Wenn nicht, führt dich der Link in der letzten Spalte zur passenden Stelle.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| erklären, wie Vue Abhängigkeiten verfolgt | Erkläre an einem berechneten Wert, was `track` und `trigger` tun. | [Reaktivität im Detail](../in-detail/#effekte-und-abhängigkeiten) |
| die Abhängigkeiten einer Komponente sichtbar machen | Lass eine Komponente mit `onRenderTriggered` melden, welche Änderung sie neu rendern lässt. | [Reaktivität im Detail](../in-detail/#abhängigkeiten-sichtbar-machen) |
| Fehler durch kopierte Werte finden | Finde den Fehler in `const total = props.items.length` und behebe ihn. | [Reaktivität im Detail](../in-detail/#kopierte-werte) |
| ein reaktives Objekt zurücksetzen, ohne die Verbindung zu verlieren | Setze ein Objekt aus `reactive` mit drei Feldern in einer Zeile zurück. | [Reaktivität im Detail](../in-detail/#ersetzte-objekte) |
| `toRef` und `toRefs` einsetzen | Zerlege ein reaktives Objekt so, dass die Variablen ihm weiter folgen. | [Reaktivität im Detail](../in-detail/#einzelne-felder-mit-toref-und-torefs) |
| `shallowRef` und `triggerRef` einsetzen | Erkläre, warum `push` auf ein Array in einem `shallowRef` die Seite nicht ändert, und nenne zwei Abhilfen. | [Reaktivität im Detail](../in-detail/#grosse-daten-mit-shallowref) |
| mit `nextTick` auf das DOM warten | Erkläre, warum ein Element direkt nach einer Änderung noch den alten Text zeigt. | [Reaktivität im Detail](../in-detail/#warten-auf-das-dom-mit-nexttick) |
| Nebeneffekte mit `watch` umsetzen | Speichere die gewählte Kategorie bei jeder Änderung im Speicher des Browsers. | [Watcher](../watchers/#nebeneffekte) |
| Quellen und Optionen von `watch` wählen | Beobachte ein einzelnes Feld eines reaktiven Objekts und lass den Watcher gleich beim Start laufen. | [Watcher](../watchers/#quellen) |
| mit `onWatcherCleanup` aufräumen | Bau eine Suche, die erst nach einer Pause von 300 Millisekunden filtert. | [Watcher](../watchers/#aufräumen-mit-onwatchercleanup) |
| zwischen `computed`, `watch` und `watchEffect` wählen | Ordne die Zahl der Treffer, den Titel des Tabs und den Klick auf «Reservieren» dem passenden Werkzeug zu. | [Watcher](../watchers/#die-wahl-zwischen-computed-und-watch) |
| die Hooks des Lebenszyklus einsetzen | Nenne die Reihenfolge der Hooks und den Hook, in dem ein Timer startet. | [Lebenszyklus und Template-Refs](../lifecycle/#der-lebenszyklus) |
| Elemente mit `useTemplateRef` ansprechen | Setz den Fokus auf ein Feld, sobald seine Komponente erscheint. | [Lebenszyklus und Template-Refs](../lifecycle/#template-refs-mit-usetemplateref) |
| Listener und Timer aufräumen | Bau eine Uhr, die nach dem Entfernen keine Meldungen mehr schreibt. | [Lebenszyklus und Template-Refs](../lifecycle/#listener-und-timer) |
| den Fokus in einem Dialog führen | Nenne die Regeln für den Fokus beim Öffnen und beim Schliessen eines Dialogs. | [Lebenszyklus und Template-Refs](../lifecycle/#fokus-in-einem-dialog) |
| Logik mit Zustand in ein Composable auslagern | Lagere einen Zähler, den sich der Browser merkt, in ein Composable aus. | [Composables](../composables/#logik-mit-zustand-auslagern) |
| die Regeln für Composables anwenden | Erkläre, warum `useSearch` ein Objekt mit Refs zurückgibt und kein `reactive`. | [Composables](../composables/#regeln-für-composables) |
| Argumente mit `toValue` annehmen | Lass ein Composable einen Suchtext als Ref, als Funktion oder als Text annehmen. | [Composables](../composables/#flexible-argumente-mit-tovalue) |

Für Teil 6 brauchst du vor allem Komponenten mit Props und Events, dazu `watch` und die Hooks des Lebenszyklus. Der Router zeigt die Seiten der App als Komponenten an, und die Seiten reagieren auf Teile der Adresse.

## Repetitionsaufgaben

Diese Aufgaben wiederholen Teil 5. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Vorhersagen]
Was zeigt der Absatz nach einem Klick auf «Ausfüllen»?

```vue
<script setup>
import { reactive, toRefs } from 'vue'

const filters = reactive({ query: '', category: '' })
const { query } = filters
const { category } = toRefs(filters)

function fill() {
  filters.query = 'zelt'
  category.value = 'Camping'
}
</script>

<template>
  <button type="button" @click="fill">Ausfüllen</button>
  <p>{{ query }} | {{ category }} | {{ filters.category }}</p>
</template>
```

:::solution[Lösung]
Vor dem ersten Strich steht nichts, danach zweimal «Camping». Beim Destrukturieren hat `query` den leeren Text dieses Moments kopiert und folgt dem Objekt nicht mehr. `category` ist ein Ref aus `toRefs`, das in das Feld des Objekts schreibt, darum zeigen `category` und `filters.category` denselben Wert.
:::
::::

::::exercise[Fehler finden]
Die Komponente zeigt, wie viele Dinge zur Suche passen. Lädt die Elternkomponente weitere Dinge nach, bleibt die Zahl hinter «von» stehen. Nach «Zurücksetzen» bleibt der Suchtext im Feld, und die Zahl der Treffer folgt dem Tippen nicht mehr. Finde die zwei Fehler und korrigiere sie.

```vue
<script setup>
import { computed, reactive } from 'vue'

const props = defineProps({ items: { type: Array, required: true } })

let filter = reactive({ query: '' })
const total = props.items.length
const hits = computed(() => props.items.filter((item) => item.name.toLowerCase().includes(filter.query)).length)

function reset() {
  filter = reactive({ query: '' })
}
</script>

<template>
  <input v-model="filter.query" aria-label="Suchen">
  <button type="button" @click="reset">Zurücksetzen</button>
  <p>{{ hits }} von {{ total }} Dingen</p>
</template>
```

:::solution[Lösung]
`total` kopiert die Länge einmal beim Erstellen der Komponente und folgt der Prop danach nicht mehr. `reset` ersetzt das reaktive Objekt, dessen Felder das Template und `hits` gelesen haben, und eine neue Zuweisung an die Variable bemerkt Vue nicht. Mit einem berechneten Wert für `total` und einem Objekt, das bleibt, folgen Zahl, Feld und Treffer wieder.

```js
const filter = reactive({ query: '' })
const total = computed(() => props.items.length)

function reset() {
  filter.query = ''
}
```
:::
::::

::::exercise[Vorhersagen]
Was erscheint in der Konsole, und in welcher Reihenfolge?

```js
import { nextTick, ref, watch, watchEffect } from 'vue'

const query = ref('')
const category = ref('')

watch(query, (now, before) => console.log('watch', JSON.stringify(before), JSON.stringify(now)))
watchEffect(() => {
  if (query.value !== '') console.log('effect', query.value, category.value)
})

category.value = 'Garten'
await nextTick()
query.value = 'schere'
await nextTick()
category.value = 'Werkzeug'
await nextTick()
```

:::solution[Lösung]
```text
watch "" "schere"
effect schere Garten
effect schere Werkzeug
```

`watchEffect` läuft sofort, liest aber nur `query`, weil die Bedingung nicht erfüllt ist. Die neue Kategorie «Garten» lässt ihn darum aus, und `watch` beobachtet ohnehin nur `query`. Mit «schere» melden sich beide, und ab diesem Durchlauf liest der Effekt auch `category`, darum meldet er sich bei «Werkzeug» erneut.
:::
::::

::::exercise[Ergänzen]
`settledQuery` soll dem Suchfeld erst folgen, wenn 300 Millisekunden lang nichts getippt wurde. Ergänze die fehlende Zeile im Watcher.

```js
import { onWatcherCleanup, ref, watch } from 'vue'

const query = ref('')
const settledQuery = ref('')

watch(query, (text) => {
  const timer = setTimeout(() => {
    settledQuery.value = text
  }, 300)
  ______________________________
})
```

:::solution[Lösung]
```js
  onWatcherCleanup(() => clearTimeout(timer))
```

Vue ruft diese Funktion auf, bevor der Watcher für den nächsten Buchstaben läuft, und bricht so den Timer des vorherigen Buchstabens ab. Ohne die Zeile läuft jeder Timer ab, und `settledQuery` springt durch alle Zwischenstände.
:::
::::

::::exercise[Begründen]
Die Liste der Fallbeispiel-App filtert nach `settledQuery`, das ein Watcher 300 Millisekunden nach dem letzten Tastendruck setzt. Sonst rät das Kapitel «Watcher», einen Wert, der aus anderen Werten entsteht, mit `computed` zu berechnen. Begründe die Ausnahme.

:::solution[Lösung]
Ein berechneter Wert hängt nur von reaktiven Werten ab und rechnet sofort neu, wenn sich einer davon ändert. Warten kann er nicht. `settledQuery` hängt aber auch von der Zeit ab, denn es soll sich erst ändern, wenn eine Weile nichts mehr getippt wurde. Einen Timer starten und beim nächsten Tastendruck abbrechen ist ein Nebeneffekt, und dafür gibt es Watcher mit `onWatcherCleanup`. Was danach aus `settledQuery` entsteht, etwa die Zahl der Treffer, bleibt ein berechneter Wert.
:::
::::

::::exercise[Vorhersagen]
`App` zeigt `ItemList` mit `v-if` und entfernt sie später wieder. In welcher Reihenfolge erscheinen die Meldungen beim Einhängen und beim Entfernen?

`ItemList.vue` mit einer Karte als Kind:

```vue
<script setup>
import { onBeforeUnmount, onMounted, onUnmounted } from 'vue'

import ItemCard from './ItemCard.vue'

console.log('ItemList setup')
onMounted(() => console.log('ItemList onMounted'))
onBeforeUnmount(() => console.log('ItemList onBeforeUnmount'))
onUnmounted(() => console.log('ItemList onUnmounted'))
</script>

<template>
  <ItemCard />
</template>
```

`ItemCard.vue`:

```vue
<script setup>
import { onBeforeUnmount, onMounted, onUnmounted } from 'vue'

console.log('ItemCard setup')
onMounted(() => console.log('ItemCard onMounted'))
onBeforeUnmount(() => console.log('ItemCard onBeforeUnmount'))
onUnmounted(() => console.log('ItemCard onUnmounted'))
</script>

<template>
  <p>Karte</p>
</template>
```

:::solution[Lösung]
Beim Einhängen erscheinen «ItemList setup», «ItemCard setup», «ItemCard onMounted» und «ItemList onMounted». Beim Entfernen erscheinen «ItemList onBeforeUnmount», «ItemCard onBeforeUnmount», «ItemCard onUnmounted» und «ItemList onUnmounted».

Vue richtet zuerst die Elternkomponente ein und dann ihre Kinder. Eingehängt ist eine Komponente erst, wenn ihre Kinder eingehängt sind, darum kommt `onMounted` der Liste zuletzt. Beim Entfernen meldet sich die Liste zuerst mit `onBeforeUnmount`, ihr `onUnmounted` läuft aber erst, wenn auch die Karte weg ist.
:::
::::

::::exercise[Vorhersagen]
Die Funktion `read` prüft einen gespeicherten Eintrag wie das Composable `useLocalStorage`, bekommt aber den gespeicherten Text statt des Schlüssels. Was gibt das Programm aus?

::code{file="examples/05-reactivity/review/{lang}/read-entry.mjs" run="false"}

:::solution[Lösung]
```text
""
"zelt"
""
""
[1,6]
{"id":6}
```

Ohne Eintrag gilt der Anfangswert. `"zelt"` in Anführungszeichen ist gültiges JSON für einen Text. Ohne Anführungszeichen scheitert `JSON.parse`, und `catch` gibt den Anfangswert zurück. Aus `123` wird eine Zahl, deren Typ nicht zum leeren Text passt. Die letzte Zeile zeigt die Grenze der Prüfung mit `typeof`, denn ein Objekt hat wie ein Array den Typ `object`.
:::
::::

::::exercise[Fehler finden]
Ein Klick auf «Beamer merken» ändert die Zahl der Favoriten nicht. Nach dem Neuladen ist der Beamer aber markiert. Finde den Fehler und korrigiere ihn.

```vue
<script setup>
import { useFavorites } from '@/composables/useFavorites.js'

const { count, isFavorite } = useFavorites()

function onToggle(id) {
  const { toggle } = useFavorites()
  toggle(id)
}
</script>

<template>
  <p>{{ count }} Favoriten</p>
  <button type="button" :aria-pressed="isFavorite(6)" @click="onToggle(6)">Beamer merken</button>
</template>
```

:::solution[Lösung]
`onToggle` ruft `useFavorites` bei jedem Klick neu auf. Jeder Aufruf legt ein eigenes Ref an, und `toggle` ändert nur das Ref dieses neuen Aufrufs. Dessen Watcher schreibt in den Speicher, darum stimmt nach dem Neuladen alles, aber `count` und `isFavorite` gehören zum ersten Aufruf und ändern sich nicht. Der Watcher aus dem Klick gehört ausserdem zu keiner Komponente und läuft weiter. Ein Composable wird deshalb einmal synchron in `<script setup>` aufgerufen.

```js
const { count, isFavorite, toggle } = useFavorites()
```

Der Knopf ruft danach direkt `toggle(6)` auf.
:::
::::

## Die App nach Teil 5

Was die Aufträge von Martina Hostettler in diesem Teil ergeben haben, steht im Kursrepo im Ordner `case/05-reactivity/de`. Die App merkt sich Suchtext, Kategorie und Favoriten mit den Composables in `src/composables`, und die Liste folgt dem Suchfeld nach einer kurzen Pause. Im Katalog steht der Fokus gleich im Suchfeld. Der Dialog schliesst mit Escape und führt den Fokus hinein und wieder hinaus. Den Listener für die Adresse meldet `App` jetzt in `onMounted` an und in `onUnmounted` wieder ab. Die Tests im Ordner `tests` prüfen die Wünsche aus diesem Teil.

```bash
npm install
npm test
```

Für die App startest du wie bisher den kleinen Server in einem Terminal und Vite in einem zweiten.

```bash
npm run server
npm run dev
```

Hast du in Teil 5 nicht alles geschafft, startest du Teil 6 mit diesem Stand.
