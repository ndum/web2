---
title: KI-generierten Code prüfen
description: Typische Fehler in vorgeschlagenem Vue-Code mit ihrer Quelle in der Dokumentation, Muster aus Vue 2, die Options API in script setup, Vuex, verlorene Reaktivität, geänderte Props, Listen ohne Schlüssel, eine Checkliste und Tests und Linter als Sicherheitsnetz.
sidebar:
  order: 7
---

:::assignment
Das Team an der Theke braucht eine Übersicht der Ausleihen, die überfällig sind.

> Als Team an der Theke möchte ich die überfälligen Ausleihen sehen und Mitglieder daran erinnern, damit die Dinge rechtzeitig zurückkommen.

Die neue Freiwillige hat einen KI-Assistenten um die Komponenten gebeten. Der Code sieht vernünftig aus, die Listen bleiben aber leer und die Konsole meldet Fehler. Die Akzeptanzkriterien lauten:

1. Der Code folgt Vue 3 mit `<script setup>`, ohne Muster aus Vue 2.
2. Keine Komponente ändert eine Prop und keine verliert die Verbindung zu ihrem Zustand.
3. Eine Checkliste und Tests fangen solche Fehler ab, bevor der Code auf `main` kommt.
:::

:::goals
Nach diesem Kapitel kannst du:

- Typische Fehler in vorgeschlagenem Vue-Code erkennen und ihre Quelle in der Dokumentation finden
- Muster aus Vue 2 in Vue 3 übersetzen
- Verlorene Reaktivität und geänderte Props finden und beheben
- Listen mit Schlüssel und ohne `v-if` neben `v-for` schreiben
- Eine Checkliste, Tests und einen Linter als Sicherheitsnetz einsetzen
:::

## Code prüfen, den du nicht geschrieben hast

[Kapitel 0.3](../../start/tools-and-ai/) hat festgehalten, dass Assistenten bei Vue Muster vorschlagen können, die der Kurs nicht verwendet oder die veraltet sind. Was du committest, verantwortest du, egal wer es geschrieben hat. Lies vorgeschlagenen Code darum Zeile für Zeile wie in einem Review und such für jedes Muster, das dir fremd ist, die Stelle in der Dokumentation. Im Projekt erklärst du im Screencast Eigenheiten deines Codes, auch solche, die ein Werkzeug vorgeschlagen hat.

## Muster aus Vue 2

Vue 2 hat am 31. Dezember 2023 sein [Lebensende](https://v2.vuejs.org/eol/) erreicht und bekommt seither keine Korrekturen mehr. Der [Migrationsleitfaden](https://v3-migration.vuejs.org/) nennt, was sich in Vue 3 geändert hat, darunter diese Muster.

| Vue 2 | Vue 3 | Quelle |
|---|---|---|
| `new Vue({ … })` startet eine App | `createApp(App).mount('#app')` | [Global API](https://v3-migration.vuejs.org/breaking-changes/global-api.html) |
| globale Funktionen wie `Vue.component` | Funktionen der App wie `app.component` | [Global API](https://v3-migration.vuejs.org/breaking-changes/global-api.html) |
| Filter wie `{{ day \| date }}` | eine Funktion oder ein berechneter Wert | [Filters](https://v3-migration.vuejs.org/breaking-changes/filters.html) |
| `$on`, `$off` und `$once` | entfernt, dafür Props und Events, `provide` und `inject` oder ein Store | [Events API](https://v3-migration.vuejs.org/breaking-changes/events-api.html) |
| der Modifier `.native` | entfernt, Listener ohne Eintrag in `emits` landen am äussersten Element des Kinds | [v-on.native](https://v3-migration.vuejs.org/breaking-changes/v-on-native-modifier-removed.html) |
| `$listeners` | entfernt, die Listener stehen in `$attrs` | [$listeners](https://v3-migration.vuejs.org/breaking-changes/listeners-removed.html) |
| `Vue.set` und `this.$set` für neue Eigenschaften | nicht mehr nötig | [Removed APIs](https://v3-migration.vuejs.org/breaking-changes/) |

Vue 2 machte die Eigenschaften eines Objekts beim Anlegen mit Gettern und Settern reaktiv. Eine Eigenschaft, die erst später dazukam, oder einen Eintrag, den jemand über den Index eines Arrays setzte, [bemerkte es darum nicht](https://v2.vuejs.org/v2/guide/reactivity.html#Change-Detection-Caveats). `Vue.set` holte das nach. Vue 3 arbeitet mit einem Proxy, der jeden Zugriff abfängt, auch auf neue Eigenschaften.

Manches davon fällt nicht sofort auf. Ein Filter wie `{{ loan.until | date }}` kompiliert in Vue 3 ohne Fehler, denn Vue liest den Ausdruck als JavaScript und `|` ist dort ein bitweises Oder. Auf der Seite steht dann eine Zahl statt eines Datums.

## Die Options API in script setup

Code in `<script setup>` läuft wie der Inhalt von `setup()` und dort gibt es [kein `this`](https://vuejs.org/api/composition-api-setup.html). Ein vorgeschlagenes `this.loans` in einem berechneten Wert scheitert darum zur Laufzeit. Felder wie `data`, `methods` oder `computed` in einem zweiten `<script>` gehören zur Options API und passen nicht zu `<script setup>`. `defineProps` und `defineEmits` muss niemand importieren. Wer es trotzdem tut, bekommt beim Kompilieren die Warnung, dass `defineProps` ein Makro des Compilers sei. Props ohne Typen wie `defineProps(['loans'])` lässt der [Styleguide](https://vuejs.org/style-guide/rules-essential.html) nur für Prototypen gelten.

## Vuex und Vue CLI

Für geteilten Zustand empfiehlt die Vue-Dokumentation Pinia, Vuex ist im Wartungsmodus. Ein Vorschlag mit `new Vuex.Store`, `commit` und `mapState` gehört darum in einen Store mit `defineStore`, wie in [Kapitel 7.2](../../state/pinia/). Ebenso ist [Vue CLI](https://cli.vuejs.org/) im Wartungsmodus, ein neues Projekt entsteht mit create-vue und Vite. Anleitungen mit `vue create` oder `npm run serve` stammen aus dieser Zeit.

## Verlorene Reaktivität

Wer ein reaktives Objekt oder einen Store direkt zerlegt, bekommt Kopien der Werte. Die Seite zeigt dann den Stand vom Zerlegen und folgt keiner Änderung mehr, wie [Kapitel 5.1](../../reactivity/in-detail/) und [7.2](../../state/pinia/) gezeigt haben.

::playground{dir="examples/08-architecture/lost-reactivity"}

`toRefs` hält die Verbindung für ein reaktives Objekt, `storeToRefs` für einen Store. Props darf man seit Vue 3.5 zerlegen, eine zerlegte Prop braucht `watch` aber [als Funktion](https://vuejs.org/guide/components/props.html#reactive-props-destructure), etwa `watch(() => loans, …)`.

## Geänderte Props

Daten fliessen in Vue nur von der Elternkomponente zum Kind, wie [Kapitel 4.2](../../components/props/) gezeigt hat. Weist ein Kind einer Prop einen neuen Wert zu, warnt Vue in der Konsole und die Zuweisung wirkt nicht. Ändert es dagegen ein Array oder Objekt aus einer Prop, etwa mit `splice`, warnt Vue nicht und die Änderung trifft die Daten der Elternkomponente.

::playground{dir="examples/08-architecture/mutated-prop"}

Das Kind meldet stattdessen ein Event und die Elternkomponente ändert ihren Zustand. Braucht das Kind nur einen Startwert, legt es mit `ref` eine eigene Kopie an. Ein Array oder Objekt muss es dafür selbst kopieren, denn `ref(props.notes)` zeigt weiter auf das Array der Elternkomponente.

## Listen mit Schlüssel

Der Styleguide verlangt zu jedem `v-for` einen `key`. Ohne Schlüssel oder mit dem Index als Schlüssel verwendet Vue die Elemente nach ihrer Position wieder. Verschwindet ein Eintrag, wandert der Zustand in den Elementen, etwa ein getippter Text, zum nächsten Eintrag.

::playground{dir="examples/08-architecture/missing-key"}

`v-if` und `v-for` gehören nie an dasselbe Element, auch das verlangt der Styleguide. In Vue 3 wertet Vue `v-if` zuerst aus, die Variable der Schleife gibt es dann noch nicht. Ein berechneter Wert filtert die Liste vorher, oder ein `<template v-for>` umschliesst das Element mit `v-if`.

## Eine Checkliste

Diese Fragen helfen bei jedem vorgeschlagenen Stück Vue-Code.

1. Läuft der Code mit Vue 3 und `<script setup>`, ohne `this`, Filter, `$on` und `new Vue`?
2. Haben Props Typen und ändert keine Komponente ihre Props?
3. Bleiben Werte aus Stores und reaktiven Objekten verbunden?
4. Hat jedes `v-for` einen eindeutigen `key` und steht kein `v-if` am selben Element?
5. Verwendet der Code Pinia, Vue Router und Vite statt Vuex, Vue CLI und älterer Funktionen?
6. Zeigt die Seite Laden, Fehler und leere Listen, wenn Daten von einem Server kommen?
7. Gibt es einen Test für das, was der Code tun soll? Scheitert er, wenn der Code falsch ist?

## Tests und Linter als Sicherheitsnetz

Tests prüfen, was der Code tun soll. Wie du prüfst, ob sie einen Fehler auch bemerken, zeigt [Kapitel 8.4](../testing/). Ein Linter findet manche Fehler schon beim Tippen. create-vue richtet mit der Option «Linter» ESLint mit [eslint-plugin-vue](https://eslint.vuejs.org/rules/) ein, wie [Kapitel 3.2](../../vue/first-project/) gezeigt hat. Seine Regeln für Vue 3 melden unter anderem geänderte Props mit `vue/no-mutating-props`, fehlende Schlüssel mit `vue/require-v-for-key`, `v-if` neben `v-for` mit `vue/no-use-v-if-with-v-for` und Muster aus Vue 2 mit Regeln wie `vue/no-deprecated-filter`. Verlorene Reaktivität erkennt er nur mit Regeln, die nicht in den Vorgaben stehen. Ob eine Liste richtig sortiert, weiss nur ein Test.

## Dem Assistenten Kontext geben

Ein Assistent kennt dein Projekt nicht. Nenn ihm die Ordnung deines Projekts und die Versionen, etwa Vue 3 mit `<script setup>`, Pinia und Vue Router. Lass dir erklären, was sein Vorschlag tut. Was du nicht erklären kannst, übernimmst du nicht. Passwörter, Schlüssel und Personendaten gehören nie in eine Anfrage an einen Assistenten. Wie du diesen Kontext in einer Datei `AGENTS.md` festhältst, zeigt das [nächste Kapitel](../building-with-agents/).

## In deinem Projekt

Im Projekt darfst du KI einsetzen. Im Screencast erklärst du Eigenheiten deines Codes und dabei zeigt sich, ob du verstehst, was in deinem Repository steht. Prüf darum jeden Vorschlag, bevor du ihn übernimmst.

## Im Code

Die ersten drei Fragen gehen von den Beispielen oben aus, die vierte vom Übungsprojekt dieses Kapitels. Schreib auf, was du erwartest, bevor du etwas änderst.

1. Klick im Beispiel mit der geänderten Prop auf «Dazuzählen». Was meldet die Konsole und was zeigt die Zahl? Schreib das Kind so um, dass es ein Event meldet.
2. Tipp im Beispiel mit dem Index als Schlüssel einen Text in die zweite Zeile und entferne die erste. Wo steht dein Text jetzt? Ändere den Schlüssel auf `note.id` und wiederhole es.
3. Klick im Beispiel mit der verlorenen Reaktivität mehrmals. Welche Zahl folgt? Ersetze das Zerlegen durch `toRefs(state)`.
4. Starte im Übungsprojekt dieses Kapitels die Tests, bevor du etwas änderst. Welche Meldungen deuten auf Muster aus Vue 2?

:::solution[Antworten]
1. Die Konsole meldet `[Vue warn] Set operation on key "count" failed: target is readonly.` und die Zahl bleibt bei 0, denn eine Prop ist im Kind nur lesbar. Das Kind meldet stattdessen mit `defineEmits(['add'])` ein Event `add`. `App.vue` zählt mit `@add="count++"` selbst hoch.
2. Dein Text steht danach in der Zeile «Bänke reservieren», nicht mehr bei «Zelt trocknen». Vue verwendet die Elemente nach ihrer Position wieder und das Feld der zweiten Zeile behält seinen Text. Mit `note.id` als Schlüssel rückt der Text zusammen mit «Zelt trocknen» an die erste Stelle.
3. `state.count` zählt hoch, `count` bleibt bei 0, denn das Zerlegen hat die Zahl beim Start kopiert. Mit `toRefs(state)` folgen beide Zahlen jedem Klick.
4. Die Tests zum Einstieg scheitern mit «Cannot read properties of undefined (reading 'filter')» in der Zeile mit `this.loans`, denn in `<script setup>` gibt es kein `this`. Ein Test findet ausserdem `this.` und `filters:` im Quelltext. In der Knobelei warnt Vue, dass `note` beim Zeichnen nicht definiert sei, weil Vue 3 `v-if` vor `v-for` auswertet.
:::

## Aufgaben

In den Aufgaben korrigierst du den Code, den der Assistent für das Team vorgeschlagen hat. Du findest das Projekt im Kursrepo im Ordner `exercises/08-architecture/ai-review/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
`OverdueList.vue` mischt `<script setup>` mit `this` und einem Filter aus Vue 2. Ihre Props haben keine Typen. Schreib die Komponente in Vue 3 neu. Sie zeigt die Ausleihen, deren Tag vor `today` liegt, die älteste zuerst, mit einem Datum wie in der Sprache der Seite üblich.

:::solution[Lösung]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/OverdueList.vue"}
:::
::::

::::exercise[Vertiefung]
Die Seite des Teams zerlegt den Store direkt und zeigt darum keine Ausleihen. `LoanRow.vue` ändert ihre Prop `reminded`, statt den Klick auf «Erinnern» zu melden. Behebe beides, sodass der Store festhält, wer erinnert wurde.

:::solution[Lösung]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/views/TeamPage.vue" lines="10-15"}

::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/LoanRow.vue"}
:::
::::

::::exercise[Knobelei]
`NoteList.vue` hat `v-if` und `v-for` am selben Element, keinen Schlüssel und ändert beim Entfernen die Prop `notes`. Zeig nur die offenen Notizen, gib jeder Zeile einen eindeutigen Schlüssel und lass die Prop unverändert.

:::solution[Lösung]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/NoteList.vue"}
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Ein berechneter Wert in `<script setup>` liest `this` und scheitert. | Props mit `defineProps` übernehmen und `props.loans` lesen. |
| Eine Interpolation mit `\|` zeigt eine Zahl statt Text. | Filter gibt es in Vue 3 nicht mehr. Eine Funktion aufrufen. |
| Eine Liste aus einem Store bleibt leer, obwohl der Store geladen hat. | Den Store mit `storeToRefs` zerlegen oder über den Store lesen. |
| Die Konsole meldet, dass ein Ziel nur lesbar ist. | Eine Komponente weist ihrer Prop einen neuen Wert zu. Ein Event melden. |
| Ein getippter Text springt nach dem Entfernen in eine andere Zeile. | Einen eindeutigen `key` verwenden, nicht den Index. |
| Eine Anleitung beginnt mit `vue create` oder installiert Vuex. | create-vue und Pinia verwenden. |

## Selbstcheck

::::selfcheck
1. Woran erkennst du Code, der aus Vue 2 stammt?
2. Warum bleibt eine Liste aus einem direkt zerlegten Store leer?
3. Was passiert, wenn eine Liste den Index als Schlüssel hat und ein Eintrag verschwindet?
4. Welche Fehler findet ein Linter und welche nur ein Test?

:::solution[Antworten]
1. An `new Vue`, `this` in `<script setup>`, Filter, `$on`, `.native`, `Vue.set` oder an Vuex und Vue CLI.
2. Das Zerlegen kopiert die Werte. Ersetzt der Store später seine Liste, zeigt die Seite noch die alte.
3. Vue verwendet die Elemente nach ihrer Position wieder und ihr Zustand landet bei einem anderen Eintrag.
4. Der Linter findet Muster wie geänderte Props, fehlende Schlüssel und Funktionen aus Vue 2. Ob die App das Richtige tut, zeigt nur ein Test.
:::
::::

:::assignment
Die Liste der überfälligen Ausleihen stimmt jetzt. Die neue Freiwillige möchte trotzdem weiter mit einem Agenten arbeiten. Wie das Repository einem Agenten die Regeln des Projekts mitgibt, zeigt das [nächste Kapitel](../building-with-agents/).
:::
