---
title: Oberfläche zerlegen
description: Eine Oberfläche anhand eines Entwurfs in einen Baum von Komponenten zerlegen, jeder Komponente eine Aufgabe und einen Namen geben und entscheiden, wer welche Daten besitzt.
sidebar:
  order: 1
---

:::assignment
Der Freiwillige hat sich `App.vue` angesehen und einen Vorschlag gemacht. «Wir zerlegen die App in Komponenten, dann muss niemand mehr 180 Zeilen verstehen, um das Formular zu ändern.» Martina Hostettler ist einverstanden. «Hauptsache, die Mitglieder merken nichts davon.»

> Als Freiwilliger möchte ich die App in kleine Komponenten mit je einer Aufgabe zerlegen, damit ich eine Stelle ändern kann, ohne den Rest zu verstehen.

Die Akzeptanzkriterien lauten:

1. Ein Baum zeigt alle Komponenten der App und die Aufgabe jeder Komponente.
2. Jede Komponente hat einen Namen aus mehreren Wörtern und eine eigene Datei.
3. Für jeden Zustand ist festgelegt, welche Komponente ihn besitzt.
4. Kopf, Fuss und Öffnungszeiten sind schon eigene Komponenten. Die Seite sieht aus wie vorher.
:::

:::goals
Nach diesem Kapitel kannst du

- eine Oberfläche anhand eines Entwurfs in einen Baum von Komponenten zerlegen,
- jeder Komponente genau eine Aufgabe geben und sie passend benennen,
- Komponenten in Dateien und Ordnern ablegen,
- entscheiden, welche Komponente einen Zustand besitzt,
- Teile ohne Daten in eigene Komponenten auslagern.

Du brauchst dafür Single File Components aus dem [Kapitel «Das erste Projekt»](../../vue/first-project/).
:::

## Der Baum der Komponenten

`App.vue` enthält am Ende von Teil 3 den Katalog, die Suche, den Filter, die Seite eines Dings und das Formular mit seinen Regeln. Wer das Formular ändert, scrollt an der Suche vorbei und eine Änderung an einer Stelle kann eine andere treffen. Spätestens dann lohnt es sich, die App zu zerlegen.

Am einfachsten geht das mit einem Entwurf der Seite, einer Skizze auf Papier oder einem Bildschirmfoto. Du zeichnest Rahmen um die Bereiche, die zusammengehören. Jeder Rahmen wird eine Komponente. Rahmen in einem anderen Rahmen werden ihre Kinder. So entsteht ein Baum mit `App` an der Spitze.

![Der Baum der Komponenten aus dem Entwurf. Links ein Entwurf der Seite mit dem Katalog. Der Kopf heisst AppHeader, das Suchfeld SearchBar, die Auswahl der Kategorie CategoryFilter, die Liste ItemList mit einer ItemCard für jedes Ding und der Fuss AppFooter. Rechts der geplante Baum der App. App enthält AppHeader, CatalogView, ItemView und AppFooter. CatalogView enthält SearchBar, CategoryFilter und ItemList mit ItemCard, ItemView enthält ReservationForm und BaseDialog, AppFooter enthält OpeningHours. App besitzt Katalog, Favoriten, Suchtext und Kategorie, ReservationForm die Anfrage.](../../../assets/figures/de/p4c1-component-tree.svg)

Die beiden Seiten der App heissen `CatalogView` und `ItemView`. Sie setzen die Bausteine darunter zusammen und in Teil 6 übernimmt Vue Router den Wechsel zwischen ihnen. Mit `BaseDialog` zeigt der Baum schon einen Baustein, der erst im [Kapitel «Slots»](../slots/) dazukommt. Dort entsteht auch `PageLayout`, ein Rahmen um alle Seiten, der im Baum noch fehlt.

## Eine Aufgabe pro Komponente

Eine gute Komponente lässt sich in einem Satz ohne «und» beschreiben. `ItemCard` zeigt ein Ding. `SearchBar` nimmt einen Suchtext entgegen. `ReservationForm` nimmt eine Reservationsanfrage entgegen. Brauchst du für eine Komponente ein «und», etwa «zeigt den Katalog und das Formular», steckt darin mehr als eine Aufgabe.

Eine Komponente kann auch zu klein sein. Eine Komponente für einen einzelnen Absatz bringt eine Datei mehr, aber keinen Gewinn. Gute Kandidaten sind Teile, die sich wiederholen, wie die Karte eines Dings. Ebenso eignen sich Teile mit eigener Logik wie das Formular oder die Öffnungszeiten.

## Namen und Dateien

Komponenten bekommen Namen aus mehreren Wörtern in PascalCase, damit sie sich nicht mit HTML-Elementen wie `header` oder `footer` verwechseln lassen. Der [Styleguide von Vue](https://vuejs.org/style-guide/) empfiehlt dazu einige Konventionen.

1. Komponenten, die es in der App nur einmal gibt, tragen ein gemeinsames Präfix. Der Styleguide nennt `The`, wie bei `TheWelcome` im Beispiel von create-vue. Der Kurs verwendet `App`, wie bei `AppHeader` und `AppFooter`.
2. Allgemeine Bausteine ohne Bezug zur App beginnen mit `Base`, wie `BaseDialog`.
3. Namen gehen vom Allgemeinen zum Besonderen, darum heissen die Teile des Katalogs `ItemList` und `ItemCard` und nicht `ListOfItems`.

Jede Komponente bekommt eine eigene Datei mit ihrem Namen. Bausteine liegen in `src/components`, ganze Seiten wie `CatalogView` in `src/views`. Diesen Ordner verwendet auch create-vue, sobald du den Router auswählst.

## Der Ort für den Zustand

Jeder Zustand gehört genau einer Komponente, die ihn hält, ändert und an die Komponenten darunter weitergibt. Braucht ihn nur eine Komponente, bleibt er bei ihr. Brauchen ihn mehrere, gehört er in die tiefste Komponente über allen Komponenten, die ihn brauchen. Für die App des Vereins heisst das:

1. Den Katalog brauchen `CatalogView` und `ItemView`. Die tiefste Komponente über beiden ist `App`.
2. Den Suchtext braucht nur `CatalogView`. Er soll aber erhalten bleiben, wenn jemand ein Ding öffnet und zurückkehrt. In dieser Zeit verschwindet `CatalogView`, darum gehört auch der Suchtext zu `App`.
3. Die Favoriten brauchen die Karten und der Kopf, also wieder `App`.
4. Die Felder der Anfrage braucht nur `ReservationForm`, sie bleiben dort.

Wie Daten von `App` zu den Karten kommen, zeigt das [Kapitel «Props»](../props/). Wie eine Karte `App` meldet, dass jemand reservieren will, zeigt das [Kapitel «Events und v-model»](../events-and-v-model/).

## Teile ohne Daten auslagern

Am einfachsten lagerst du Teile aus, die nichts von aussen brauchen, den Kopf, den Fuss und die Öffnungszeiten. Schau dir an, wie das Beispiel die Seite zusammensetzt. Überleg dir, welche Komponenten es gibt, bevor du es öffnest.

::playground{dir="examples/04-components/split-layout"}

Danach ist `App.vue` kurz und liest sich wie ein Inhaltsverzeichnis. Der Fuss verwendet seinerseits `OpeningHours`, denn Komponenten lassen sich beliebig tief verschachteln. Der Style wandert mit der Komponente in ihre Datei und gilt dank `scoped` nur dort.

## Im Code

Am Beispiel mit Kopf und Fuss liest du den Baum aus den Imports ab und prüfst, welche Datei eine Änderung betrifft.

1. Zeichne den Baum der Komponenten des Beispiels, bevor du den Playground öffnest. Stimmt er mit dem überein, was die Vorschau zeigt?
2. Ändere die Öffnungszeit am Samstag. In wie vielen Dateien musst du dafür etwas ändern und in welchen nicht?
3. Lagere die Zeile unter den Öffnungszeiten aus `AppFooter` in eine neue Komponente `AppAddress.vue` aus und binde sie im Fuss ein.
4. Überleg dir, warum `OpeningHours` in `AppFooter` steht und nicht direkt in `App`. Wann wäre `App` der bessere Ort?

:::solution[Antworten]
1. `App` steht an der Spitze, darunter `AppHeader` und `AppFooter`. Unter `AppFooter` hängt `OpeningHours`. Das Element `main` ist keine Komponente, es gehört zum Template von `App`.
2. Nur in `OpeningHours.vue`. `App.vue` und `AppFooter.vue` binden die Komponente nur ein und wissen nicht, was sie zeigt.
3. `AppAddress.vue` enthält ein Template mit dem Absatz. `AppFooter.vue` importiert sie mit `import AppAddress from './AppAddress.vue'` und setzt `<AppAddress />` an die Stelle des Absatzes.
4. Die Öffnungszeiten gehören zum Fuss. `App` setzt nur die grossen Teile zusammen. Sollten sie auch ausserhalb des Fusses erscheinen, etwa neben dem Katalog, oder müsste `App` sie je nach Seite ein- und ausblenden, wäre `App` der bessere Ort.
:::

## Aufgaben

In den Aufgaben zerlegst du eine verkürzte Fassung der App aus Teil 3, im Projekt `exercises/04-components/breaking-down/de` des Kursrepos. Kopiere den Ordner, installiere die Pakete und starte die Tests. Die Knobelei löst du auf Papier, für sie gibt es keine Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Lagere den Kopf aus `App.vue` in die Komponente `src/components/AppHeader.vue` aus und den Fuss in `AppFooter.vue`. Die Öffnungszeiten im Fuss werden zur eigenen Komponente `OpeningHours.vue`, die `AppFooter` verwendet. Binde Kopf und Fuss in `App.vue` mit dem Alias `@` ein. Danach enthält `App.vue` weder ein Element `header` noch ein Element `footer`. Die Seite sieht aus wie vorher.

:::solution[Lösung]
::code{file="exercises/04-components/breaking-down/solution/{lang}/src/components/AppHeader.vue"}

::code{file="exercises/04-components/breaking-down/solution/{lang}/src/components/AppFooter.vue"}

`OpeningHours.vue` enthält die Überschrift und die beiden Zeilen mit den Zeiten aus `App.vue`. In `App.vue` kommen die Imports `import AppHeader from '@/components/AppHeader.vue'` und `import AppFooter from '@/components/AppFooter.vue'` dazu und an der Stelle von Kopf und Fuss stehen `<AppHeader />` und `<AppFooter />`. Der Style von Kopf und Fuss gehört jetzt den Komponenten und gilt dank `scoped` nur für sie.
:::
::::

::::exercise[Vertiefung]
Lagere den Katalog mit Überschrift, Suchfeld und Liste in die Seite `src/views/CatalogView.vue` aus, sodass `App.vue` nur noch Kopf, Katalog und Fuss zusammensetzt. Entscheide nach der Regel aus dem Abschnitt «Der Ort für den Zustand», welche Komponente in diesem Projekt den Suchtext und die Daten besitzt. Begründe die Entscheidung und erkläre, warum die App des Vereins den Suchtext an einem anderen Ort hält.

:::solution[Lösung]
::code{file="exercises/04-components/breaking-down/solution/{lang}/src/views/CatalogView.vue"}

::code{file="exercises/04-components/breaking-down/solution/{lang}/src/App.vue"}

In diesem Projekt braucht nur `CatalogView` den Suchtext und die Daten, darum besitzt sie beide. `App` hält keinen Zustand mehr. Der Import der Daten beginnt jetzt mit `../../`, weil die Datei eine Ebene tiefer liegt. In der App des Vereins gibt es dagegen die Seite eines Dings. Der Suchtext soll einen Besuch dort überstehen, während `CatalogView` verschwindet, darum liegt er dort in `App`. Wie `App` ihn an `CatalogView` gibt, zeigen die nächsten beiden Kapitel [«Props»](../props/) und [«Events und v-model»](../events-and-v-model/).
:::
::::

::::exercise[Knobelei]
Für die Seite eines Dings plant der Freiwillige die Seite `ItemView` mit dem Formular `ReservationForm` und dem Dialog `BaseDialog`, der eine Anfrage vor dem Erfassen noch einmal zeigt. Zeichne den Baum der App mit dieser Seite, von `App` bis zu den Bausteinen der Seite. Lege danach für vier Zustände fest, welche Komponente sie besitzt. Begründe jede Entscheidung mit der Regel aus dem Abschnitt «Der Ort für den Zustand».

1. Der Katalog
2. Die Favoriten, die die Karten im Katalog und der Kopf anzeigen
3. Die Felder der Anfrage
4. Die Anfrage, die nach dem Senden auf die Bestätigung im Dialog wartet

:::solution[Lösung]
```text
App
├── AppHeader
├── CatalogView
├── ItemView
│   ├── ReservationForm
│   └── BaseDialog
└── AppFooter
    └── OpeningHours
```

1. `App`, denn `CatalogView` und `ItemView` brauchen den Katalog. `App` ist die tiefste Komponente über beiden.
2. `App`, denn die Karten in `CatalogView` und der Kopf zeigen die Favoriten. Die tiefste Komponente über ihnen ist wieder `App`.
3. `ReservationForm`, denn nur das Formular braucht die Felder.
4. `ItemView`. Das Formular erzeugt die Anfrage und der Dialog zeigt sie, also braucht die Komponente über beiden sie. `ReservationForm` meldet die fertige Anfrage mit einem Event, das [Kapitel «Events und v-model»](../events-and-v-model/) zeigt wie. `ItemView` hält sie, bis jemand bestätigt oder zurückgeht. Die Fallbeispiel-App macht es genauso.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Für jedes Element entsteht eine eigene Komponente. | Nur Teile mit einer eigenen Aufgabe auslagern, etwa Wiederholungen und Teile mit eigener Logik. |
| Eine Komponente heisst `Header` oder `Card`. | Namen aus mehreren Wörtern wählen, etwa `AppHeader` und `ItemCard`. |
| Zwei Komponenten halten denselben Zustand und laufen auseinander, etwa beim Suchtext. | Jeden Zustand genau einer Komponente geben und von dort weiterreichen. |
| Der Suchtext geht verloren, wenn jemand ein Ding öffnet und zurückkehrt. | Den Zustand in eine Komponente legen, die beim Wechsel der Seite bestehen bleibt. |
| Eine ausgelagerte Komponente importiert die Daten selbst, obwohl `App` sie schon lädt. | Daten von oben übergeben, das zeigt das [Kapitel «Props»](../props/). |
| Ein KI-Assistent registriert jede Komponente mit `app.component` in `main.js`. | Komponenten dort importieren, wo sie gebraucht werden. So bleibt sichtbar, woher sie kommen. Ausserdem lässt der Build Unbenutztes weg. |

## Selbstcheck

::::selfcheck
1. Woran erkennst du, dass eine Komponente zu viel tut?
2. Welche Präfixe verwendet der Kurs für allgemeine Bausteine und für Komponenten, die es nur einmal gibt?
3. Nach welcher Regel entscheidest du, welche Komponente einen Zustand besitzt?
4. Warum besitzt `App` den Suchtext und nicht `CatalogView`?

:::solution[Antworten]
1. Ihre Aufgabe lässt sich nicht in einem Satz ohne «und» beschreiben, ihr Template ist lang und sie hält Zustand, der nichts miteinander zu tun hat.
2. `Base` für allgemeine Bausteine wie `BaseDialog` und `App` für Komponenten, die es nur einmal gibt, wie `AppHeader`.
3. Braucht nur eine Komponente einen Zustand, bleibt er bei ihr. Sonst gehört er in die tiefste Komponente über allen Komponenten, die ihn brauchen.
4. `CatalogView` verschwindet, wenn jemand ein Ding öffnet. Der Suchtext soll das überstehen, darum liegt er in `App`, die immer da ist.
:::
::::

:::assignment
Martina Hostettler meldet sich nach der Vorstandssitzung. An der Theke fragen Mitglieder immer wieder, ob die Bohrmaschine gerade da ist.
:::
