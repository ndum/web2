---
title: Kompetenzraster für Teil 4
description: Was du nach Teil 4 kannst und wie du es selbst prüfst, dazu der Stand der App nach Teil 4.
sidebar:
  label: Kompetenzraster
  order: 6
---

Mit diesem Raster schätzt du ein, ob du für Teil 5 bereit bist. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Fällt sie dir leicht, hast du das Ziel erreicht. Wenn nicht, führt dich der Link in der letzten Spalte zur passenden Stelle.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| eine Oberfläche in einen Baum von Komponenten zerlegen | Zeichne den Baum für die Seite eines Dings und nenne für jede Komponente ihre Aufgabe in einem Satz. | [Oberfläche zerlegen](../breaking-down/#der-baum-der-komponenten) |
| Komponenten passend benennen und ablegen | Erkläre, warum eine Komponente nicht `Card` heissen soll und in welchen Ordner `CatalogView.vue` gehört. | [Oberfläche zerlegen](../breaking-down/#namen-und-dateien) |
| entscheiden, welche Komponente einen Zustand besitzt | Begründe, warum die Favoriten zu `App` gehören und nicht zu den Karten. | [Oberfläche zerlegen](../breaking-down/#der-ort-für-den-zustand) |
| Props deklarieren und übergeben | Gib einer Karte eine Pflicht-Prop `deposit` vom Typ `Number` und übergib sie richtig. | [Props](../props/) |
| Events auslösen und prüfen | Lass eine Karte beim Klick `reserve` mit der id auslösen und prüf die id in der Objektschreibweise. | [Events und v-model](../events-and-v-model/#events-prüfen) |
| `v-model` auf eigenen Komponenten umsetzen | Bau ein Suchfeld mit `defineModel` und binde es in der Elternkomponente mit `v-model`. | [Events und v-model](../events-and-v-model/#v-model-auf-eigenen-komponenten) |
| Inhalte mit Slots übergeben | Bau eine Komponente mit einem Slot, die ohne Inhalt einen Ersatztext zeigt. | [Slots](../slots/#inhalte-übergeben) |
| benannte und Scoped Slots verwenden | Lass eine Liste ihre Einträge über einen Scoped Slot von der Elternkomponente gestalten. | [Slots](../slots/#scoped-slots) |
| einen Dialog bauen, den ein Screenreader erkennt | Nenne die Attribute, an denen ein Screenreader einen Dialog und seinen Titel erkennt. | [Slots](../slots/#ein-dialog-mit-slots) |
| Werte mit `provide` und `inject` durch den Baum geben | Stell in `App` einen Wert bereit und hol ihn drei Ebenen tiefer, ohne Props dazwischen. | [Provide und Inject](../provide-and-inject/#provide-und-inject) |
| Komponenten nach den Regeln für den Entwurf bauen | Ordne fünf Komponenten der App den Präsentations- und den Containerkomponenten zu. | [Provide und Inject](../provide-and-inject/#regeln-für-komponenten) |
| Inhalte mit `Teleport` verschieben | Erkläre, warum ein Dialog in einer Karte mit `transform` und `overflow: hidden` abgeschnitten wird und was `Teleport` daran ändert. | [Provide und Inject](../provide-and-inject/#teleport) |

Für Teil 5 brauchst du vor allem `ref`, `computed`, Props und Events, denn dort geht es darum, wie Vue Änderungen bemerkt.

## Repetitionsaufgaben

Diese Aufgaben wiederholen Teil 4. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Fehler finden]
Ein Klick auf «Reservieren» soll `App` melden, welches Ding reserviert wird, und der Knopf soll danach gesperrt sein. Stattdessen passiert nichts. Finde die beiden Fehler.

```vue
<script setup>
const props = defineProps({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  available: { type: Boolean, default: true },
})

function reserve() {
  props.available = false
  this.$emit('reserve', props.id)
}
</script>

<template>
  <h2>{{ name }}</h2>
  <button type="button" :disabled="!available" @click="reserve">Reservieren</button>
</template>
```

:::solution[Lösung]
1. `props.available = false` ändert eine Prop. Props sind schreibgeschützt, Vue blockiert die Zuweisung während der Entwicklung mit einer Warnung, und der Knopf bleibt frei. Ob ein Ding verfügbar ist, gehört der Elternkomponente, die es nach dem Event ändert.
2. In `<script setup>` gibt es kein `this`, der Aufruf scheitert mit einem `TypeError`, und kein Event erreicht `App`. Das Event kommt aus der Funktion, die `defineEmits` liefert.

```vue
<script setup>
const props = defineProps({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  available: { type: Boolean, default: true },
})

// The card reports the click, the parent owns the availability
const emit = defineEmits(['reserve'])
</script>
```

Im Template ruft der Knopf dann `emit('reserve', id)` auf, und `App` setzt die Verfügbarkeit des Dings.
:::
::::

::::exercise[Fehler finden]
Die Karte erwartet die Prop `id` als Zahl und `available` als Wahrheitswert. Der Beamer soll als ausgeliehen erscheinen, doch die Karte zeigt «Verfügbar», und die Konsole meldet zwei Warnungen. Finde die beiden Fehler.

```vue
<template>
  <ItemCard id="6" name="Beamer" available="false" />
</template>
```

:::solution[Lösung]
Bei `id` und `available` fehlt der Doppelpunkt. Ohne ihn übergibt Vue Text, also «6» und «false», und ein Text, der nicht leer ist, gilt als wahr. Vue warnt bei beiden Props vor dem falschen Typ.

```vue
<template>
  <ItemCard :id="6" name="Beamer" :available="false" />
</template>
```
:::
::::

::::exercise[Vorhersagen]
Jemand tippt «säge» in das erste Feld. Was zeigen danach das zweite Feld und der Absatz?

```vue
<!-- SearchBar.vue -->
<script setup>
const query = defineModel({ type: String, default: '' })
</script>

<template>
  <input v-model="query" aria-label="Suchen">
</template>

<!-- App.vue -->
<script setup>
import { ref } from 'vue'

import SearchBar from './SearchBar.vue'

const query = ref('zelt')
</script>

<template>
  <SearchBar v-model="query" />
  <SearchBar v-model="query" />
  <p>{{ query }}</p>
</template>
```

:::solution[Lösung]
Beide zeigen «säge». Die beiden `SearchBar` lesen und ändern dasselbe Ref `query` von `App`. Tippt jemand ins erste Feld, meldet es den Text mit `update:modelValue`, `App` ändert das Ref, und Vue gibt den neuen Wert über die Prop `modelValue` an beide Felder und an den Absatz.
:::
::::

::::exercise[Vorhersagen]
Was zeigen die beiden Boxen?

```vue
<!-- InfoBox.vue -->
<script setup>
const title = 'Hinweis aus der Box'
</script>

<template>
  <section>
    <h2><slot name="title">Hinweis</slot></h2>
    <slot>Kein Inhalt.</slot>
  </section>
</template>

<!-- App.vue -->
<script setup>
import InfoBox from './InfoBox.vue'

const title = 'Öffnungszeiten'
</script>

<template>
  <InfoBox>
    <template #title>{{ title }}</template>
  </InfoBox>
  <InfoBox />
</template>
```

:::solution[Lösung]
Die erste Box zeigt «Öffnungszeiten» und darunter «Kein Inhalt.». Der Inhalt eines Slots gehört zur Elternkomponente und liest darum `title` aus `App`, nicht aus `InfoBox`. Den Standard-Slot füllt `App` nicht, also erscheint dort der Ersatzinhalt. Die zweite Box zeigt «Hinweis» und «Kein Inhalt.», nur Ersatzinhalt.
:::
::::

::::exercise[Ergänzen]
`App` besitzt die Favoriten als Array von ids. Ergänze `toggleFavorite`, sodass ein Klick ein Ding zu den Favoriten nimmt oder es wieder entfernt, und ergänze die Prop `favorite`, mit der die Karte erfährt, ob sie ein Favorit ist.

```vue
<script setup>
import { ref } from 'vue'

import ItemCard from './ItemCard.vue'
import { items } from './items.js'

// The ids of the favorite things
const favorites = ref([])

function toggleFavorite(id) {
  // ___
}
</script>

<template>
  <ItemCard
    v-for="item in items"
    :id="item.id"
    :key="item.id"
    :name="item.name"
    :favorite="___"
    @toggle-favorite="toggleFavorite"
  />
</template>
```

:::solution[Lösung]
```js
function toggleFavorite(id) {
  favorites.value = favorites.value.includes(id)
    ? favorites.value.filter((entry) => entry !== id)
    : [...favorites.value, id]
}
```

Die Prop lautet `:favorite="favorites.includes(item.id)"`. `toggleFavorite` ersetzt das Array durch ein neues, mit oder ohne die id. Die Karte meldet nur den Klick und ändert ihre Prop nie selbst, `App` als Besitzerin ändert das Array, und Vue aktualisiert danach die Karten.
:::
::::

::::exercise[Ergänzen]
Das Formular liegt zwei Ebenen unter `App` und braucht das angemeldete Mitglied. Ergänze die Lücken, sodass `App` das Mitglied schreibgeschützt bereitstellt und das Formular ohne Anbieter `null` bekommt.

```js
// keys.js
export const memberKey = ___

// App.vue
const member = ref({ number: 'M-117', name: 'Martina Hostettler' })
provide(___, ___)

// ReservationForm.vue, two levels below App
const member = inject(___, ___)
```

:::solution[Lösung]
```js
// keys.js
export const memberKey = Symbol('member')

// App.vue
const member = ref({ number: 'M-117', name: 'Martina Hostettler' })
provide(memberKey, readonly(member))

// ReservationForm.vue, two levels below App
const member = inject(memberKey, null)
```

Ein `Symbol` ist eindeutig, darum kann kein anderes `provide` den Schlüssel aus Versehen verwenden. `readonly` lässt Änderungen nur in `App` zu, und das zweite Argument von `inject` ist der Standardwert, falls keine Komponente darüber das Mitglied bereitstellt.
:::
::::

::::exercise[Begründen]
Ordne `ItemCard`, `SearchBar`, `CatalogView`, `ReservationForm` und `App` den Präsentations- und den Containerkomponenten zu und begründe jede Zuordnung in einem Satz.

:::solution[Lösung]
Zum Beispiel so.

1. `ItemCard` ist eine Präsentationskomponente, sie zeigt ein Ding aus ihren Props und meldet Klicks mit Events.
2. `SearchBar` ist eine Präsentationskomponente, sie bindet nur den Suchtext, den ihr `v-model` gibt.
3. `CatalogView` ist eine Containerkomponente, sie berechnet aus dem Katalog die gefilterte Liste und gibt das Event `reserve` an `App` weiter.
4. `ReservationForm` ist eine Präsentationskomponente mit eigenem Zustand für die Felder, die Entscheidung über die fertige Anfrage meldet sie mit einem Event an `ItemView`.
5. `App` ist eine Containerkomponente, sie besitzt Katalog, Favoriten, Suchtext und Kategorie und entscheidet, was bei den Events geschieht.
:::
::::

::::exercise[Begründen]
Ein Freiwilliger schlägt vor, das angemeldete Mitglied wie die Dinge mit Props an das Formular zu geben. Begründe, warum `provide` und `inject` hier besser passen, und nenne einen Fall, in dem eine Prop deutlicher ist.

:::solution[Lösung]
Zum Beispiel so.

> Das Formular liegt unter `ItemView`, und mit Props müsste `ItemView` das Mitglied entgegennehmen und weiterreichen, obwohl sie es selbst nicht braucht. Mit `provide` kennen nur `App` und die Komponenten, die das Mitglied wirklich lesen, den Schlüssel, und mit `readonly` bleibt jede Änderung bei `App`. Braucht dagegen nur ein Kind einen Wert, etwa die Karte den Namen eines Dings aus der Liste, ist eine Prop deutlicher, weil man im Template sieht, woher der Wert kommt.
:::
::::

## Die App nach Teil 4

Was die Aufträge von Martina Hostettler in diesem Teil ergeben haben, steht im Kursrepo im Ordner `case/04-components/de`. Die App aus Teil 3 ist in Komponenten zerlegt, die Seiten liegen in `src/views` und die Bausteine in `src/components`. Die Karten haben Knöpfe zum Reservieren und für Favoriten, ein Dialog fragt vor dem Erfassen einer Anfrage nach, und das Testmitglied steht im Kopf und im Formular. Die Tests im Ordner `tests` prüfen die Wünsche aus diesem Teil.

```bash
npm install
npm test
```

Für die App startest du wie bisher den kleinen Server in einem Terminal und Vite in einem zweiten.

```bash
npm run server
npm run dev
```

Hast du in Teil 4 nicht alles geschafft, startest du Teil 5 mit diesem Stand.
