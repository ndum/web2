---
title: Frameworks im Vergleich
description: Vue, React und Angular nach fünf Kriterien verglichen, Zahlen aus Umfragen mit ihren Grenzen, Konzepte, die sich übertragen lassen, und die freie Wahl im Projekt.
sidebar:
  order: 1
---

:::assignment
Für den Umzug des Katalogs fallen im Verein drei Namen, Vue, React und Angular. Bevor die Freiwilligen loslegen, will der Vorstand die Wahl verstehen.

> Als Vorstand möchte ich wissen, mit welchem Framework die App weitergebaut wird und warum, damit wir auch in einigen Jahren Freiwillige finden, die daran arbeiten können.

Die Akzeptanzkriterien für deine Antwort lauten:

1. Sie vergleicht Vue, React und Angular nach denselben Kriterien.
2. Zahlen zur Verbreitung nennen ihre Quelle und das Jahr.
3. Sie sagt, was bei einem späteren Wechsel des Frameworks verloren wäre und was bleibt.
:::

:::goals
Nach diesem Kapitel kannst du

- erklären, welche Arbeit ein Framework einer SPA abnimmt,
- Vue, React und Angular nach Einarbeitung, Umfang, Sichtbarkeit der Konzepte, Verbreitung und Übertragbarkeit vergleichen,
- Zahlen aus Umfragen mit ihrer Quelle lesen und ihre Grenzen nennen,
- die Begriffe von Vue denen von React und Angular zuordnen.
:::

## Die Arbeit eines Frameworks

In Teil 2 hast du gesehen, wo die SPA von Hand an Grenzen stösst. Ein Framework für Oberflächen übernimmt diese Arbeit. Du beschreibst, wie die Seite bei einem bestimmten Zustand aussieht, und das Framework ändert im DOM nur die Elemente, die davon betroffen sind. Das Suchfeld, in das jemand tippt, bleibt deshalb dasselbe Element und behält den Fokus. Text aus Daten setzt das Framework als Text ein, solange du nicht ausdrücklich HTML verlangst. Dazu kommen Komponenten, also Teile einer Oberfläche mit eigenem Aufbau und eigenem Verhalten, die du an mehreren Stellen einsetzen kannst.

Drei Frameworks sind besonders verbreitet. React stammt von Meta, damals noch Facebook, und ist seit 2013 öffentlich. Vue hat Evan You 2014 veröffentlicht. Es ist ein unabhängiges Projekt, das von Spenden und Sponsoren lebt. Angular kommt von Google und erschien 2016 als vollständige Neuentwicklung des älteren AngularJS. Alle drei sind Open Source und lassen sich für dieselben Aufgaben einsetzen. Sie unterscheiden sich darin, was sie mitbringen und wie viel sie dir vorschreiben.

## Fünf Kriterien

Für den Verein zählt, wie schnell neue Freiwillige einsteigen und was das Framework schon mitbringt. Ebenso wichtig ist, wie gut man im Code erkennt, was passiert, wie viele Menschen das Framework kennen und was bei einem Wechsel bleibt. Daraus ergeben sich fünf Kriterien.

| Kriterium | Vue | React | Angular |
|---|---|---|---|
| Einarbeitung | Templates aus HTML mit wenigen Zusätzen | JSX und Hooks, die festen Regeln folgen | TypeScript, Klassen, Decorators und Dependency Injection |
| Umfang des offiziellen Ökosystems | Router, Zustand, DevTools und Testwerkzeuge vom Vue-Team | eine Bibliothek für Komponenten, der Rest aus anderen Projekten | alles aus einer Hand, auch Formulare und ein Client für HTTP |
| Sichtbarkeit der Konzepte | `ref` und `computed` zeigen, was reaktiv ist | die ganze Komponente läuft bei jeder Änderung neu | Signals zeigen, was reaktiv ist, wie `ref` in Vue |
| Verbreitung, Stack Overflow 2026 | 17,2 % | 41,5 % | 16,0 % |
| Übertragbarkeit | Komponenten, Props und Events wie in React | Komponenten und Props wie in Vue | `signal` und `computed` wie `ref` und `computed` in Vue |

## Einarbeitung

Eine Komponente in Vue ist eine Datei mit der Endung `.vue`, die HTML, JavaScript und CSS in drei Blöcken zusammenfasst. Das Template ist gewöhnliches HTML mit einigen Zusätzen wie `v-if` oder `{{ }}`. Wer HTML, CSS und JavaScript kann, liest eine solche Datei vom ersten Tag an.

React beschreibt die Oberfläche in JSX, einer Erweiterung von JavaScript, in der HTML-ähnliche Tags im Code stehen. Eine Komponente ist eine Funktion, die bei jeder Änderung des Zustands erneut läuft. Für den Zustand gibt es Hooks wie `useState`, die festen Regeln folgen. Sie dürfen zum Beispiel nicht in einer Bedingung stehen, weil React die Hooks einer Komponente an ihrer Reihenfolge erkennt.

Angular arbeitet mit TypeScript, Klassen und Decorators wie `@Component`. Dazu kommen Dependency Injection und feste Konventionen für den Aufbau eines Projekts. Das hilft grossen Teams, verlangt aber mehr Wissen, bevor die erste Komponente läuft.

## Umfang des offiziellen Ökosystems

Zu einer SPA gehören mehr als Komponenten, nämlich Routing, gemeinsamer Zustand, Werkzeuge für den Build und Tests. Bei Vue stammen Vue Router, Pinia für den Zustand, die Vue DevTools und Vue Test Utils vom Vue-Team. Das Build-Werkzeug Vite hat Evan You ursprünglich für Vue entwickelt, heute nutzen es auch andere Frameworks.

React selbst ist eine Bibliothek für Komponenten. Routing, Zustand, das Laden von Daten und der Build kommen aus anderen Projekten. Für eine neue App empfiehlt die Dokumentation auf [react.dev](https://react.dev/learn/creating-a-react-app) ein Framework wie Next.js oder React Router, die solche Teile mitbringen. Angular liefert dagegen alles aus einer Hand, Router, Formulare, einen Client für HTTP, Werkzeuge für Tests und ein Kommandozeilenwerkzeug.

## Sichtbarkeit der Konzepte

In Vue siehst du im Code, was reaktiv ist. Ein Wert, auf den die Seite reagieren soll, entsteht mit `ref`, ein abgeleiteter Wert mit `computed`. Vue merkt sich, welche Teile der Seite welche Werte lesen, und aktualisiert nur diese. Die Kapitel «Reaktiver Zustand» und Teil 5 zeigen das genauer.

React führt bei einer Änderung die ganze Komponentenfunktion erneut aus und vergleicht das Ergebnis mit dem vorherigen. Damit dabei nicht zu viel gerechnet wird, gibt es Hilfen wie `useMemo` und seit 2025 den React Compiler, der solche Optimierungen automatisch einsetzt. Angular baut seit einigen Versionen auf Signals, die `ref` und `computed` in Vue ähneln, und neue Apps laufen seit Version 21 ohne die Bibliothek Zone.js, die früher Änderungen erkannte.

## Verbreitung

Wie verbreitet ein Framework ist, zeigen Umfragen unter Entwicklerinnen und Entwicklern und die Zahl der Downloads.

![Verbreitung und Wiederverwendung von React, Vue und Angular. Zwei Balkendiagramme mit einer Skala von 0 bis 100 %. Oben die Umfrage von Stack Overflow 2026 mit dem Anteil der 10’281 Befragten, die im letzten Jahr ausgiebig mit dem Framework arbeiteten, React 41,5, Vue.js 17,2 und Angular 16,0 %. Unten State of JS 2025 mit dem Anteil der Nutzenden, die das Framework wieder verwenden würden, React 72, Vue.js 84 und Angular 48 %.](../../../assets/figures/de/p3c1-surveys.svg)

Im [Developer Survey 2026 von Stack Overflow](https://survey.stackoverflow.co/2026/technology/data) beantworteten 10’281 Personen die Frage nach Web-Frameworks. 41,5 % arbeiteten im letzten Jahr ausgiebig mit React, 17,2 % mit Vue und 16,0 % mit Angular. In der [Umfrage von 2025](https://survey.stackoverflow.co/2025/technology) lag React auch bei den Berufsleuten vorn, mit 46,9 % gegenüber 19,8 % für Angular und 18,4 % für Vue.

[State of JS 2025](https://2025.stateofjs.com/en-US/libraries/front-end-frameworks/) mit 13’002 Antworten fragt zusätzlich, ob jemand ein Framework wieder verwenden würde. Von denen, die ein Framework schon verwendet haben, würden 84 % Vue wieder verwenden, 72 % React und 48 % Angular. Bei npm, dem Verzeichnis der JavaScript-Pakete, wurde in der Woche ab dem 29. September 2026 das Paket `react` rund 224 Millionen Mal heruntergeladen, `vue` rund 20 Millionen und `@angular/core` rund 7 Millionen Mal.

An Umfragen nehmen nur Menschen teil, die davon erfahren und Lust dazu haben, und jede Umfrage erreicht ein anderes Publikum. State of JS fragt, ob jemand ein Framework schon verwendet hat, Stack Overflow, womit jemand im letzten Jahr ausgiebig gearbeitet hat. Downloads zählen jede Installation, auch die automatischen auf Build-Servern und die als Abhängigkeit anderer Pakete. Für die Wahl zeigen die Zahlen darum nur eine grobe Richtung. In allen drei Quellen liegt React mit Abstand vorn, in den Umfragen liegen Vue und Angular ungefähr gleichauf, und wer Vue schon verwendet hat, würde es am ehesten wieder tun.

## Übertragbarkeit

Wer ein Framework beherrscht, findet in den anderen dieselben Ideen unter anderen Namen. Die Tabelle ordnet die Begriffe dieses Kurses denen von React und Angular zu.

| Konzept | Vue | React | Angular |
|---|---|---|---|
| Komponente | Single File Component, `.vue` | Funktion, die JSX zurückgibt | Klasse mit `@Component` |
| Reaktiver Zustand | `ref` | `useState` | `signal` |
| Abgeleiteter Wert | `computed` | `useMemo` oder direkt berechnet | `computed` |
| Daten an Kindkomponenten | Props mit `defineProps` | Props | `input()` |
| Meldung an die Eltern | Events mit `defineEmits` | Funktion als Prop | `output()` |
| Bedingung im Template | `v-if` | `&&` oder `? :` in JSX | `@if` |
| Liste | `v-for` mit `:key` | `map` mit `key` | `@for` mit `track` |
| Inhalt einsetzen | Slots | `children` | `<ng-content>` |
| Routing | Vue Router | React Router oder ein Framework | Angular Router |

Die Konzepte nimmst du mit, Syntax und Eigenheiten lernst du neu. Ein Wechsel kostet vor allem den Code, der neu geschrieben werden muss, und die Erfahrung mit den Werkzeugen. Was eine Komponente leisten soll, wie Daten fliessen und wo der Zustand liegt, bleibt gleich.

## Die Wahl für Lorraine Commons

Der Kurs verwendet Vue, weil die Einarbeitung für Menschen mit HTML, CSS und JavaScript am kürzesten ist. Router, Zustand und Werkzeuge kommen vom selben Team, und was reaktiv ist, steht sichtbar im Code. So lernst du die Konzepte, ohne gleichzeitig JSX, TypeScript oder Dependency Injection lernen zu müssen. Dass React häufiger eingesetzt wird, gehört zur ehrlichen Antwort dazu.

Im Projekt am Ende des Moduls wählst du das Framework selbst, solange daraus eine SPA mit Routing im Browser entsteht. Zwei Wahlthemen zeigen später dieselbe App in React und in Angular.

## Im Code

Derselbe Zähler für Favoriten in den drei Frameworks zeigt, wie nah sich die Konzepte sind. Ein Klick auf «Favorit» erhöht die Zahl, und darunter steht «1 Favorit» oder zum Beispiel «2 Favoriten».

:::tabs[Ein Zähler in drei Frameworks]
::tab{label="Vue"}

```vue
<script setup>
import { computed, ref } from 'vue'

const count = ref(0)
const label = computed(() => (count.value === 1 ? '1 Favorit' : `${count.value} Favoriten`))
</script>

<template>
  <button type="button" @click="count++">Favorit</button>
  <p>{{ label }}</p>
</template>
```

::tab{label="React"}

```jsx
import { useState } from 'react'

export default function FavoriteCounter() {
  const [count, setCount] = useState(0)
  const label = count === 1 ? '1 Favorit' : `${count} Favoriten`
  return (
    <>
      <button type="button" onClick={() => setCount(count + 1)}>Favorit</button>
      <p>{label}</p>
    </>
  )
}
```

::tab{label="Angular"}

```ts
import { Component, computed, signal } from '@angular/core'

@Component({
  selector: 'app-favorite-counter',
  template: `
    <button type="button" (click)="count.set(count() + 1)">Favorit</button>
    <p>{{ label() }}</p>
  `,
})
export class FavoriteCounter {
  count = signal(0)
  label = computed(() => (this.count() === 1 ? '1 Favorit' : `${this.count()} Favoriten`))
}
```

:::

1. Wo steht in jeder Variante der Zustand, und wie ändert ihn der Klick?
2. Wo steht der abgeleitete Text, und wann wird er neu berechnet?
3. Wie schreibt jede Variante, dass sie auf den Klick reagiert?
4. Welche Variante liest du mit HTML, CSS und JavaScript am schnellsten, und warum?

:::solution[Antworten]
1. In Vue in `ref(0)`, der Klick zählt mit `count++` hoch, und im Template packt Vue das Ref selbst aus. In React liefert `useState(0)` den Wert und die Funktion `setCount`, die einen neuen Wert setzt. In Angular hält `signal(0)` den Wert, und `count.set(...)` setzt einen neuen.
2. In Vue und Angular in `computed`, das nur neu rechnet, wenn sich `count` ändert. In React ist `label` eine gewöhnliche Konstante, die bei jedem Aufruf der Funktion neu entsteht, denn React ruft die ganze Funktion bei jeder Änderung wieder auf.
3. Vue schreibt `@click`, React `onClick` mit einer Funktion und Angular `(click)`. Gemeint ist überall dasselbe Event `click` des Knopfs.
4. Meist Vue, weil das Template gewöhnliches HTML mit wenigen Zusätzen ist und das Script gewöhnliches JavaScript. Bei React stecken die Tags als JSX im JavaScript, bei Angular kommen TypeScript, eine Klasse und ein Decorator dazu.
:::

## Aufgaben

::::exercise[Einstieg]
Eine Freiwillige kennt React, ein anderer Angular. Nenne das Gegenstück in Vue zu `useState`, `@for`, `input()`, `children` und `signal` und zu einer Funktion, die eine Elternkomponente ihrer Kindkomponente als Prop übergibt.

:::solution[Lösung]
`useState` und `signal` entsprechen `ref`, `@for` entspricht `v-for`, und `input()` entspricht einer Prop mit `defineProps`. `children` entspricht einem Slot. Eine Funktion als Prop übernimmt in React die Rolle, die in Vue ein Event mit `defineEmits` spielt. Die Kindkomponente meldet etwas, und die Elternkomponente entscheidet, was passiert.
:::
::::

::::exercise[Vertiefung]
Schreib die Antwort an den Vorstand von Lorraine Commons, sechs bis zehn Sätze. Sie erfüllt die drei Akzeptanzkriterien aus dem Auftrag.

:::solution[Lösung]
Zum Beispiel diese Antwort.

> Wir haben Vue, React und Angular nach Einarbeitung, Umfang, Verbreitung und Übertragbarkeit verglichen. Vue lässt sich mit Kenntnissen in HTML, CSS und JavaScript am schnellsten lernen, und Router, Zustand und Werkzeuge stammen vom selben Team. React ist am weitesten verbreitet, im Developer Survey 2026 von Stack Overflow arbeiteten 41,5 % damit, mit Vue 17,2 %. Für Router und Zustand braucht React aber zusätzliche Projekte. Angular bringt alles mit, setzt jedoch TypeScript und mehr Vorwissen voraus. In State of JS 2025 würden 84 % derer, die Vue schon verwendet haben, es wieder verwenden. Wir empfehlen Vue, weil neue Freiwillige schnell einsteigen können. Würde der Verein später wechseln, müsste er den Code neu schreiben, die Aufteilung in Komponenten, die Daten und die Abläufe blieben aber gleich.

Die Antwort nennt für jede Zahl Quelle und Jahr, verschweigt die Stärke von React nicht und beantwortet die Frage nach einem Wechsel.
:::
::::

::::exercise[Knobelei]
In State of JS 2025 haben 52 % Vue schon verwendet, im Developer Survey 2026 von Stack Overflow sind es 17,2 %. Erkläre den Unterschied mit mindestens zwei Gründen und leite daraus eine Regel für den Umgang mit solchen Zahlen ab.

:::solution[Lösung]
Die Umfragen erreichen ein anderes Publikum. An State of JS nehmen vor allem Menschen teil, die sich für JavaScript interessieren und oft mehrere Frameworks ausprobieren. Stack Overflow erreicht Entwicklerinnen und Entwickler aller Richtungen, auch solche, die gar keine Oberflächen bauen. Ausserdem fragen die beiden etwas anderes. State of JS will wissen, ob jemand ein Framework schon verwendet hat, Stack Overflow, womit jemand im letzten Jahr ausgiebig gearbeitet hat. Daraus folgt eine Regel. Zahlen aus verschiedenen Umfragen vergleicht man nicht direkt, sondern nur innerhalb derselben Umfrage, und man nennt immer, wer gefragt wurde und was.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Eine Zahl aus einer Umfrage wird ohne Quelle und Jahr weitergegeben. | Immer Quelle, Jahr und die genaue Frage nennen, die Zahlen ändern sich jedes Jahr. |
| Downloads werden als Zahl der Menschen gelesen, die ein Framework nutzen. | Downloads zählen Installationen, auch automatische. Sie zeigen eine Richtung, keine Köpfe. |
| Ein Framework gilt als das beste. | Kriterien an der Aufgabe und am Team ausrichten, nicht an einer Rangliste. |
| Es heisst, mit Vue lerne man nichts für React oder Angular. | Komponenten, Props, Events, Zustand und Routing gibt es überall, nur die Namen ändern sich. |
| Ein KI-Assistent liefert Beispiele für Vue 2, etwa mit `new Vue()`, `Vue.component()` oder Filtern wie `{{ deposit \| chf }}`. | Auf Vue 3 mit `<script setup>` bestehen. Vue 2 wird seit Ende 2023 nicht mehr gepflegt. |
| Ein KI-Assistent nennt Zahlen zur Verbreitung. | Die Zahlen in der Quelle nachprüfen. Ohne Websuche kennt ein Assistent nur den Stand seiner Trainingsdaten, und auch mit Websuche gibt er Zahlen nicht immer richtig wieder. |

## Selbstcheck

::::selfcheck
1. Welche Arbeit nimmt ein Framework einer SPA ab, verglichen mit der SPA von Hand aus Teil 2?
2. Worin unterscheiden sich Vue, React und Angular beim Umfang des offiziellen Ökosystems?
3. Warum sagen die Downloads bei npm wenig darüber, wie viele Menschen ein Framework nutzen?
4. Wie heissen `ref`, `v-for` und Props in React und in Angular?

:::solution[Antworten]
1. Es hält die Seite im Takt mit dem Zustand und ändert nur, was sich geändert hat, sodass Eingabefelder ihren Fokus behalten. Text aus Daten setzt es als Text ein, solange du nicht ausdrücklich HTML verlangst. Dazu kommen Komponenten.
2. Bei Vue stammen Router, Zustand, DevTools und Testwerkzeuge vom Vue-Team. React ist eine Bibliothek für Komponenten, der Rest kommt aus anderen Projekten oder einem Framework wie Next.js. Angular liefert alles aus einer Hand.
3. Sie zählen Installationen, auch automatische auf Build-Servern und solche als Abhängigkeit anderer Pakete.
4. `ref` heisst in React `useState` und in Angular `signal`. `v-for` entspricht `map` in JSX und `@for`. Props heissen in React ebenfalls Props, in Angular `input()`.
:::
::::

:::assignment
Der Vorstand folgt der Empfehlung, und Martina Hostettler antwortet mit einem Satz. «Dann fangt an, und zwar so, dass sich auch der nächste Freiwillige zurechtfindet.»
:::
