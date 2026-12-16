---
title: Events und v-model
description: Mit defineEmits Events auslösen und prüfen, in der Elternkomponente darauf reagieren und v-model mit defineModel auf eigenen Komponenten umsetzen, auch mehrfach.
sidebar:
  order: 3
---

:::assignment
Martina Hostettler hat die Wünsche von der Theke gesammelt.

> Als Mitglied möchte ich ein Ding direkt auf seiner Karte reservieren und als Favorit markieren, damit ich schneller zum Formular komme und meine Lieblingsdinge wiederfinde.

Die Akzeptanzkriterien lauten:

1. Der Knopf «Reservieren» auf einer Karte öffnet die Seite des Dings mit dem Formular.
2. Ein Knopf «Favorit» markiert ein Ding und hebt die Markierung wieder auf, und ein Screenreader erfährt, ob der Knopf gedrückt ist.
3. Im Kopf steht, wie viele Favoriten es gibt.
4. Suchfeld und Kategorie sind eigene Komponenten und funktionieren wie bisher.
:::

:::goals
Nach diesem Kapitel kannst du

- mit `defineEmits` Events deklarieren und mit Daten auslösen,
- in der Elternkomponente auf Events reagieren,
- Events in der Objektschreibweise prüfen,
- `v-model` auf eigenen Komponenten mit `defineModel` umsetzen,
- mehrere `v-model` auf einer Komponente verwenden.
:::

## Events auslösen

Props tragen Daten von der Elternkomponente zum Kind. Für den Weg zurück löst das Kind ein Event aus, und die Elternkomponente reagiert darauf. Die Karte meldet also nur, dass jemand auf «Reservieren» geklickt hat. Was dann passiert, entscheidet die Komponente, der die Daten gehören.

`defineEmits` deklariert die Events einer Komponente und gibt eine Funktion zurück, mit der sie sie auslöst. Lies das Beispiel und überleg dir, was nach einem Klick auf die zweite Karte erscheint.

::playground{dir="examples/04-components/emit-reserve"}

`emit('reserve', id)` löst das Event `reserve` aus und gibt die id als Daten mit. `App` hört mit `@reserve="reserve"` zu, wie bei einem Klick auf ein HTML-Element, und die Funktion `reserve` bekommt die id als Argument. Anders als Events im DOM steigen die Events einer Komponente nicht weiter nach oben. Nur die direkte Elternkomponente kann zuhören.

![Props nach unten, Events nach oben. Oben steht App. Links darunter ItemCard, App gibt ihr mit Props die id und den Namen, die Karte meldet mit dem Event reserve die id zurück. Rechts darunter SearchBar, App gibt ihr den Wert modelValue, das Suchfeld meldet Änderungen mit dem Event update\:modelValue. v-model verbindet beides.](../../../assets/figures/de/p4c3-props-events.svg)

Ein Event heisst nach dem, was jemand in der Komponente tun will, etwa `reserve` für den Knopf «Reservieren» oder `toggleFavorite` für den Knopf «Favorit». Es heisst nicht nach dem, was die Elternkomponente daraufhin tut, wie `openItemPage`, denn die Karte weiss nicht, was danach geschieht. Im Script schreibst du die Namen in camelCase, im Template der Elternkomponente meist in kebab-case, `@toggle-favorite`. Vue setzt beide Schreibweisen gleich, wie bei Props.

## Events prüfen

Statt eines Arrays nimmt `defineEmits` auch ein Objekt. Zu jedem Event gehört dann eine Funktion, die die Daten prüft und `true` oder `false` zurückgibt. Liefert sie `false`, schreibt Vue während der Entwicklung eine Warnung in die Konsole, löst das Event aber trotzdem aus.

::playground{dir="examples/04-components/emit-validate"}

Die zweite Karte bekommt ihre id als Text «6», weil der Doppelpunkt fehlt. Beim Laden warnt Vue vor dem falschen Typ der Prop, beim Klick vor den Daten des Events mit `Invalid event arguments: event validation failed for event "reserve".`. Die Deklaration mit `defineEmits` dokumentiert ausserdem, welche Events eine Komponente kennt. Wer die Komponente verwendet, sieht in der Deklaration, auf welche Events sie hören kann.

## v-model auf eigenen Komponenten

Das Suchfeld wird zur Komponente `SearchBar`. Der Suchtext gehört weiter `App`, die Komponente soll ihn aber lesen und ändern können, wie ein Eingabefeld mit `v-model`. Dafür gibt es seit Vue 3.4 das Makro `defineModel`.

::playground{dir="examples/04-components/define-model"}

`defineModel` gibt ein Ref zurück. Liest `SearchBar` es, bekommt sie den Wert von `App`. Ändert sie es, weil jemand tippt, ändert sich der Wert in `App`. Dahinter stecken eine Prop und ein Event, wie du sie schon kennst. Die beiden Zeilen tun dasselbe.

```vue
<SearchBar v-model="query" />
<SearchBar :model-value="query" @update:model-value="query = $event" />
```

Die Prop heisst `modelValue`, das Event `update:modelValue`. `defineModel` deklariert beides und spart dir den Code, der sie verbindet.

## Mehrere v-model

Eine Komponente kann mehrere Werte binden. Jedes Model bekommt dann einen Namen, `defineModel('query')` und `defineModel('category')`, und die Elternkomponente bindet sie mit `v-model:query` und `v-model:category`.

::playground{dir="examples/04-components/several-models"}

Die Fallbeispiel-App nutzt das für die Seite mit dem Katalog. `App` besitzt Suchtext und Kategorie, damit beides einen Besuch auf der Seite eines Dings übersteht. `CatalogView` bekommt sie über zwei Models und gibt sie mit `v-model` an `SearchBar` und `CategoryFilter` weiter.

## Favoriten

Favoriten zeigen, wie Props und Events zusammenspielen. `App` besitzt die ids der Favoriten in einem Array. Jede Karte bekommt mit der Prop `favorite` gesagt, ob sie ein Favorit ist, und meldet einen Klick mit dem Event `toggleFavorite`. `App` ändert das Array, und Vue aktualisiert die Karte und den Kopf, der die Favoriten zählt.

Der Knopf «Favorit» ist ein Schalter. `:aria-pressed="favorite"` sagt einem Screenreader, ob er gedrückt ist, und das CSS kann ihn mit dem Selektor `[aria-pressed='true']` hervorheben. Bis Teil 5 vergisst die App die Favoriten beim Neuladen, dann kommt ein Composable, das sie sich merkt.

## Im Code

Mit dem Beispiel zur Prüfung der Events sagst du voraus, wann Vue warnt und welche Daten in `App` ankommen. Die letzte Frage gehört zum Beispiel mit `defineModel`.

1. Klick auf beide Knöpfe «Reservieren». Was steht danach in der Konsole des Playgrounds, und welche Zeile stammt von `App`?
2. Setz den Doppelpunkt vor `id="6"`. Welche Warnungen verschwinden?
3. Ändere die Prüfung auf `(id) => id > 0` und nimm den Doppelpunkt wieder weg. Warum warnt Vue jetzt beim Klick nicht mehr?
4. Wechsle zum Beispiel mit `defineModel` und setz in `App` den Startwert von `query` auf «säge». Was zeigen das Feld und die Liste?

:::solution[Antworten]
1. Schon beim Laden warnt Vue, dass die Prop `id` eine Zahl erwartet und den Text «6» bekommen hat. Nach den Klicks folgen `reserve 1` und `reserve 6`, beide von der Funktion `reserve` in `App`, die zweite mit dem Text «6» statt einer Zahl. Dazwischen warnt Vue mit `Invalid event arguments`, weil die Prüfung beim Beamer `false` liefert.
2. Beide Warnungen verschwinden. Mit dem Doppelpunkt kommt die Zahl 6 an, die Prop hat den richtigen Typ, und `Number.isInteger(6)` ergibt `true`.
3. Beim Vergleich `'6' > 0` wandelt JavaScript den Text in eine Zahl um, und die Prüfung ergibt `true`. Die Warnung zum Typ der Prop beim Laden bleibt, und `App` bekommt weiter einen Text.
4. Das Feld zeigt «säge», und die Liste zeigt nur die Stichsäge und die Kreissäge. `SearchBar` liest den Wert über die Prop `modelValue` von `App`, und die Liste rechnet mit demselben Ref.
:::

## Aufgaben

In den Aufgaben baust du den Knopf «Reservieren» und zerlegst die Filter des Katalogs in Komponenten, im Projekt `exercises/04-components/events/de` des Kursrepos. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Ergänze in `ItemCard` einen Knopf «Reservieren» mit der Klasse `reserve`. Ein Klick löst das Event `reserve` mit der id des Dings aus. Deklariere das Event mit `defineEmits`. `App` zeigt danach in einem Element mit der Klasse `message` zum Beispiel «Reservation für Bohrmaschine angefragt.».

:::solution[Lösung]
`ItemCard` deklariert das Event und löst es beim Klick aus.

::code{file="exercises/04-components/events/solution/{lang}/src/components/ItemCard.vue" lines="10-12"}

::code{file="exercises/04-components/events/solution/{lang}/src/components/ItemCard.vue" lines="21-21"}

`App` hört an der Karte mit `@reserve="reserve"` zu, sucht das Ding zur id und schreibt die Meldung in ein Ref `message`.

::code{file="exercises/04-components/events/solution/{lang}/src/App.vue" lines="12-15"}

Die Lösung prüft die id in der Objektschreibweise aus dem Abschnitt «Events prüfen». Für den Einstieg genügt auch `defineEmits(['reserve'])`.
:::
::::

::::exercise[Vertiefung]
Mach aus dem Suchfeld die Komponente `src/components/SearchBar.vue` und aus der Auswahl der Kategorie die Komponente `src/components/CategoryFilter.vue`. Beide binden ihren Wert mit `defineModel`, und `CategoryFilter` bekommt die Kategorien als Prop `categories`. `App` verwendet sie mit `<SearchBar v-model="query" />` und `<CategoryFilter v-model="category" :categories="categories" />`, und Suche und Filter funktionieren danach wie vorher.

:::solution[Lösung]
::code{file="exercises/04-components/events/solution/{lang}/src/components/SearchBar.vue"}

::code{file="exercises/04-components/events/solution/{lang}/src/components/CategoryFilter.vue"}

Beide Komponenten binden das Ref aus `defineModel` mit `v-model` an ihr Feld wie ein gewöhnliches Ref. `App` behält `query`, `category` und die berechneten Werte und ersetzt nur die Felder durch die beiden Komponenten. Die Kategorien bekommt `CategoryFilter` als Prop, weil sie aus den Daten von `App` entstehen.
:::
::::

::::exercise[Knobelei]
Fasse Überschrift, Filter und Karten in der Seite `src/views/CatalogView.vue` zusammen. Sie bekommt die Dinge als Prop `items` und bindet Suchtext und Kategorie mit zwei Models, `defineModel('query')` und `defineModel('category')`. `App` besitzt beide weiter und bindet sie mit `v-model:query` und `v-model:category`. Ein Klick auf «Reservieren» zeigt weiterhin die Meldung in `App`, obwohl die Karte jetzt in `CatalogView` steckt.

:::solution[Lösung]
::code{file="exercises/04-components/events/solution/{lang}/src/views/CatalogView.vue"}

::code{file="exercises/04-components/events/solution/{lang}/src/App.vue"}

`CatalogView` gibt die beiden Models mit `v-model` an `SearchBar` und `CategoryFilter` weiter. Tippt jemand, meldet `SearchBar` den Text an `CatalogView`, und `CatalogView` meldet ihn mit `update:query` an `App`, die das Ref ändert. Events steigen nicht weiter als bis zur Elternkomponente, darum gibt `CatalogView` das Event `reserve` mit `emit('reserve', $event)` an `App` weiter. Die Fallbeispiel-App ist genauso aufgebaut.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| In `<script setup>` steht `this.$emit('reserve')`. | Es gibt kein `this`. `const emit = defineEmits([...])` liefert die Funktion `emit`. |
| Die Grosselternkomponente hört auf ein Event des Enkels und bekommt nichts. | Events steigen nicht weiter nach oben. Die Komponente dazwischen gibt das Event weiter, `@reserve="emit('reserve', $event)"`. |
| Die Kindkomponente ändert ihre Prop, und Vue warnt, dass sie schreibgeschützt ist. | Ein Event auslösen oder für einen gebundenen Wert `defineModel` verwenden. |
| Ein Event kommt in der Elternkomponente ohne Daten an. | Die Daten als zweites Argument von `emit` mitgeben, `emit('reserve', id)`. |
| Ein KI-Assistent schlägt `.sync` oder die Option `model` vor. | Beides stammt aus Vue 2. In Vue 3 übernimmt `defineModel` diese Aufgabe. |
| Ein KI-Assistent verbindet Komponenten über einen Event-Bus. | Zwischen Eltern und Kind genügen Props und Events. Für Zustand, den viele Komponenten teilen, gibt es in Teil 7 Pinia. |

## Selbstcheck

::::selfcheck
1. Wie teilt eine Kindkomponente ihrer Elternkomponente etwas mit?
2. Was passiert, wenn die Prüffunktion eines Events `false` zurückgibt?
3. Wofür ist `v-model` auf einer Komponente eine Kurzform?
4. Warum besitzt `App` die Favoriten und nicht die Karten?

:::solution[Antworten]
1. Sie löst mit der Funktion aus `defineEmits` ein Event aus, auf Wunsch mit Daten, und die Elternkomponente hört mit `@` zu.
2. Vue warnt während der Entwicklung in der Konsole und löst das Event trotzdem aus.
3. Für die Prop `modelValue` zusammen mit dem Event `update:modelValue`.
4. Die Favoriten brauchen alle Karten und der Kopf. Die tiefste Komponente über ihnen allen ist `App`.
:::
::::

:::assignment
Martina Hostettler möchte eine Anfrage noch einmal sehen und bestätigen, bevor sie abgeht. Der Freiwillige wünscht sich dazu für alle Seiten denselben Rahmen mit Kopf und Fuss.
:::
