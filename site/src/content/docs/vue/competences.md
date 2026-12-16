---
title: Kompetenzraster für Teil 3
description: Was du nach Teil 3 kannst und wie du es selbst prüfst, dazu der Stand der App nach Teil 3.
sidebar:
  label: Kompetenzraster
  order: 6
---

Mit diesem Raster schätzt du ein, ob du für Teil 4 bereit bist. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Fällt sie dir leicht, hast du das Ziel erreicht. Wenn nicht, führt dich der Link in der letzten Spalte zur passenden Stelle.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| Vue, React und Angular nach Kriterien vergleichen | Begründe in drei Sätzen, was für Vue und was für React spricht, wenn ein Verein mit wechselnden Freiwilligen eine App baut. | [Frameworks im Vergleich](../frameworks/) |
| Zahlen aus Umfragen mit ihrer Quelle lesen | Erkläre, warum die Downloads eines Pakets nicht die Zahl der Menschen zeigen, die es nutzen. | [Frameworks im Vergleich](../frameworks/#verbreitung) |
| ein Projekt mit create-vue anlegen und seine Dateien erklären | Leg ein Projekt an und erkläre, was `index.html`, `src/main.js` und `src/App.vue` tun. | [Das erste Projekt](../first-project/) |
| eine Single File Component mit eigenem Style schreiben | Schreib eine Komponente, deren Überschrift rot ist, ohne die anderen Überschriften der App zu färben. | [Das erste Projekt](../first-project/#komponenten-einbinden) |
| die Vue DevTools einsetzen | Finde in den DevTools den Zustand einer Komponente und ändere einen Wert darin. | [Das erste Projekt](../first-project/#die-vue-devtools) |
| Werte mit Interpolation und `v-bind` anzeigen | Zeig für ein Ding einen Link, dessen Adresse seine id enthält. | [Template-Syntax](../template-syntax/#attribute-binden) |
| Listen und Bedingungen rendern | Zeig nur die ausgeliehenen Dinge, ohne `v-if` und `v-for` an dasselbe Element zu setzen. | [Template-Syntax](../template-syntax/#listen) |
| auf Events reagieren und Modifikatoren einsetzen | Schreib einen Link, der eine Zahl hochzählt, ohne dass der Browser ihm folgt. | [Template-Syntax](../template-syntax/#events) |
| Zustand mit `ref` und `reactive` halten | Erkläre, warum `const { query } = filters` die Suche bricht. | [Reaktiver Zustand](../reactive-state/#reactive) |
| abgeleitete Werte mit `computed` berechnen | Berechne die Zahl der Werkzeuge, die gerade da sind. | [Reaktiver Zustand](../reactive-state/#computed) |
| Felder mit `v-model` und Modifikatoren binden | Bind ein Textfeld für die Anzahl Tage so, dass im Ref eine Zahl ankommt. | [Formulare](../forms/#modifikatoren) |
| Eingaben prüfen und Meldungen zugänglich anzeigen | Verbinde eine Fehlermeldung so mit ihrem Feld, dass ein Screenreader sie vorliest. | [Formulare](../forms/#eingaben-prüfen) |

Für Teil 4 brauchst du vor allem Single File Components, die Template-Syntax und `ref` mit `computed`.

## Repetitionsaufgaben

Diese Aufgaben wiederholen Teil 3. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Vorhersagen]
Was zeigt der Absatz, und welche der drei Knöpfe sind gesperrt?

```vue
<script setup>
const note = '<b>Akku</b> fehlt'
const available = false
</script>

<template>
  <p>{{ note }}</p>
  <button type="button" disabled="false">A</button>
  <button type="button" :disabled="available">B</button>
  <button type="button" :disabled="!available">C</button>
</template>
```

:::solution[Lösung]
Der Absatz zeigt `<b>Akku</b> fehlt` mit den spitzen Klammern, denn Interpolation setzt Text immer als Text ein. A und C sind gesperrt, B nicht. Bei A ist `"false"` ohne Doppelpunkt ein gewöhnlicher Text, und das Attribut `disabled` ist gesetzt, egal was darin steht. Bei B ergibt der Ausdruck `false`, und Vue entfernt das Attribut. Bei C ergibt `!available` den Wert `true`.
:::
::::

::::exercise[Vorhersagen]
Was zeigt der Absatz nach zwei Klicks auf A? Und nach einem weiteren Klick auf B?

```vue
<script setup>
import { ref } from 'vue'

let plain = 0
const counted = ref(0)

function addPlain() {
  plain++
}

function addRef() {
  counted.value++
}
</script>

<template>
  <button type="button" @click="addPlain">A</button>
  <button type="button" @click="addRef">B</button>
  <p>{{ plain }} {{ counted }}</p>
</template>
```

:::solution[Lösung]
Nach zwei Klicks auf A steht `0 0` da. `plain` ist zwar 2, aber Vue erfährt nichts davon und rendert nicht neu. Nach dem Klick auf B steht `2 1` da, denn die Änderung des Refs löst ein neues Rendern aus, und dabei liest Vue auch `plain` wieder. Darauf darf sich eine App nicht verlassen, alles, was die Seite zeigen soll und sich ändert, gehört in ein Ref.
:::
::::

::::exercise[Fehler finden]
Die Liste soll nur Dinge zeigen, die da sind, und jeder Name soll auf die Seite seines Dings verlinken. Finde die beiden Fehler und korrigiere sie.

```vue
<template>
  <ul>
    <li v-for="item in items" v-if="item.availableFrom === null" :key="item.id">
      <a href="{{ '#/items/' + item.id }}">{{ item.name }}</a>
    </li>
  </ul>
</template>
```

:::solution[Lösung]
1. `v-if` und `v-for` stehen am selben Element. Vue wertet `v-if` zuerst aus, und `item` gibt es in diesem Moment noch nicht. `v-for` gehört an ein umschliessendes `<template>`, oder ein berechneter Wert filtert die Liste vorher.
2. In Attributen gibt es keine Interpolation. Der Link führt auf eine Adresse mit geschweiften Klammern, richtig ist `:href="'#/items/' + item.id"`.

```vue
<template>
  <ul>
    <template v-for="item in items" :key="item.id">
      <li v-if="item.availableFrom === null">
        <a :href="'#/items/' + item.id">{{ item.name }}</a>
      </li>
    </template>
  </ul>
</template>
```
:::
::::

::::exercise[Fehler finden]
Das Suchfeld ist an `filters.query` gebunden. Der Absatz soll den Suchtext zeigen, und «Zurücksetzen» soll die Filter leeren. Beides funktioniert nicht. Finde die zwei Fehler.

```vue
<script setup>
import { reactive } from 'vue'

const filters = reactive({ query: '', category: '' })
const { query } = filters

function reset() {
  filters = reactive({ query: '', category: '' })
}
</script>

<template>
  <input v-model="filters.query" aria-label="Suchen">
  <p>{{ query }}</p>
  <button type="button" @click="reset">Zurücksetzen</button>
</template>
```

:::solution[Lösung]
1. `const { query } = filters` kopiert den leeren Text vom Anfang, und `query` folgt dem Objekt danach nicht. Der Absatz bleibt darum leer, richtig ist `{{ filters.query }}`.
2. `reset` weist `filters` ein neues Objekt zu. Bei `const` scheitert das mit einem `TypeError`, und mit `let` würde die Seite weiter dem alten Objekt folgen. `reset` ändert darum die Felder einzeln.

```js
function reset() {
  filters.query = ''
  filters.category = ''
}
```
:::
::::

::::exercise[Ergänzen]
Ergänze den berechneten Wert, sodass er zählt, wie viele Dinge der gewählten Kategorie gerade da sind. Was zeigt der Absatz zu Beginn, und was nach dem Klick auf «Camping»?

```vue
<script setup>
import { computed, ref } from 'vue'

const items = [
  { id: 1, name: 'Bohrmaschine', category: 'Werkzeug', availableFrom: null },
  { id: 5, name: 'Stichsäge', category: 'Werkzeug', availableFrom: null },
  { id: 11, name: 'Akkuschrauber', category: 'Werkzeug', availableFrom: '2026-11-05' },
  { id: 2, name: 'Zelt für vier Personen', category: 'Camping', availableFrom: '2026-11-12' },
]
const category = ref('Werkzeug')

const availableInCategory = computed(() => ___)
</script>

<template>
  <p>{{ availableInCategory }}</p>
  <button type="button" @click="category = 'Camping'">Camping</button>
</template>
```

:::solution[Lösung]
```js
const availableInCategory = computed(
  () => items.filter((item) => item.category === category.value && item.availableFrom === null).length,
)
```

Zu Beginn zeigt der Absatz 2, die Bohrmaschine und die Stichsäge. Nach dem Klick auf «Camping» rechnet Vue neu, weil der berechnete Wert `category` liest, und der Absatz zeigt 0, denn das Zelt ist ausgeliehen.
:::
::::

::::exercise[Ergänzen]
Ergänze die Lücken, sodass `days` eine Zahl ist, die Notiz ohne Leerzeichen am Rand ankommt, das Kontrollkästchen `rulesRead` auf `true` oder `false` setzt und das Senden die Seite nicht neu lädt.

```vue
<script setup>
import { ref } from 'vue'

const days = ref(1)
const note = ref('')
const rulesRead = ref(false)

function submit() {
  // records the request
}
</script>

<template>
  <form ___>
    <label for="days">Anzahl Tage</label>
    <input id="days" ___>
    <label for="note">Notiz</label>
    <textarea id="note" ___></textarea>
    <label><input type="checkbox" ___> Ich habe die Ausleihregeln gelesen.</label>
    <button type="submit">Anfrage senden</button>
  </form>
</template>
```

:::solution[Lösung]
```vue
<form @submit.prevent="submit">
  <label for="days">Anzahl Tage</label>
  <input id="days" v-model.number="days">
  <label for="note">Notiz</label>
  <textarea id="note" v-model.trim="note"></textarea>
  <label><input v-model="rulesRead" type="checkbox"> Ich habe die Ausleihregeln gelesen.</label>
  <button type="submit">Anfrage senden</button>
</form>
```

`.number` wandelt den Text des Felds in eine Zahl um, und `.trim` entfernt die Leerzeichen am Rand. Ein einzelnes Kontrollkästchen liefert mit `v-model` einen Wahrheitswert. `.prevent` ruft `preventDefault()` auf, sonst würde der Browser das Formular abschicken und die Seite neu laden. Mit `type="number"` statt `.number` würde ebenfalls eine Zahl ankommen.
:::
::::

::::exercise[Begründen]
Ein Freiwilliger möchte im Katalog `:key="index"` schreiben, weil jedes Ding ohnehin an seiner Position steht. Begründe, warum der Katalog die id als Schlüssel braucht.

:::solution[Lösung]
Zum Beispiel so.

> Der Schlüssel sagt Vue, welches Element zu welchem Ding gehört. Filtert jemand nach einer Kategorie oder sucht nach einem Namen, ändern sich die Positionen, und mit `index` als Schlüssel ordnet Vue die Elemente nach der Position zu. Ein Eingabefeld oder ein offenes Detail würde dann an seiner Stelle bleiben und zu einem anderen Ding gehören. Die id bleibt beim Filtern gleich, darum findet Vue mit ihr zu jedem Ding sein Element.
:::
::::

::::exercise[Begründen]
Ein neuer Freiwilliger kennt React und fragt, warum der Katalog von Lorraine Commons mit Vue gebaut wird. Begründe die Wahl in drei bis vier Sätzen und nenne auch, was für React spricht.

:::solution[Lösung]
Zum Beispiel so.

> Der Verein ist auf wechselnde Freiwillige angewiesen, und mit Kenntnissen in HTML, CSS und JavaScript arbeiten sie sich in Vue am schnellsten ein, weil die Templates gewöhnliches HTML mit wenigen Zusätzen sind. Router, Zustand und Werkzeuge kommen vom selben Team, darum muss niemand zuerst Bibliotheken auswählen. React ist deutlich weiter verbreitet, und das wäre bei der Suche nach Freiwilligen ein Vorteil. Was du aus React kennst, Komponenten, Props und Zustand, findest du in Vue unter anderen Namen wieder.
:::
::::

## Die App nach Teil 3

Was die Aufträge von Martina Hostettler in diesem Teil ergeben haben, steht im Kursrepo im Ordner `case/03-vue/de`. Die App zeigt den Katalog mit Suche, Filter nach Kategorie und der Zahl der Dinge, die da sind. Jedes Ding hat eine eigene Seite mit dem Formular für die Reservationsanfrage. Die Regeln der Anfrage stehen in `src/reservation.js`, alles andere in `src/App.vue`. Die Tests im Ordner `tests` prüfen die Wünsche aus diesem Teil.

```bash
npm install
npm test
```

Für die App startest du wie in Teil 2 den kleinen Server in einem Terminal und Vite in einem zweiten.

```bash
npm run server
npm run dev
```

Hast du in Teil 3 nicht alles geschafft, startest du Teil 4 mit diesem Stand.
