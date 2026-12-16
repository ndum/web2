---
title: Projektstruktur und Schichten
description: Ordner nach Art oder nach Feature, die Schichten einer SPA von der App bis zur API, Abhängigkeiten in eine Richtung, gemeinsamer Code, eine Schnittstelle pro Feature und Regeln, die ein Test prüft.
sidebar:
  order: 1
---

:::assignment
Seit einer Woche arbeitet eine zweite Freiwillige an der App mit. Sie schreibt Martina Hostettler, dass sie sich darin nicht zurechtfindet.

> Als neue Freiwillige möchte ich alles zu einer Funktion der App an einem Ort finden, damit ich die Anfragen ändern kann, ohne die ganze App zu kennen.

Der Freiwillige gibt ihr recht. Die Dateien der Reservationsanfragen liegen in vier Ordnern, und die Adressen der Kurs-API stehen verteilt in den Stores. Die Akzeptanzkriterien lauten:

1. Alles, was zu einem Feature gehört, liegt in einem Ordner.
2. Nur eine Schicht kennt die Adressen der API und ruft `fetch` auf.
3. Ein Test meldet, wenn jemand eine dieser Regeln bricht.
:::

:::goals
Nach diesem Kapitel kannst du

- Ordner nach Art und Ordner nach Feature vergleichen,
- die Schichten einer SPA benennen und ihre Abhängigkeiten in eine Richtung zeigen lassen,
- gemeinsamen Code von den Features trennen,
- einem Feature eine Schnittstelle geben,
- Regeln der Struktur mit einem Test prüfen.
:::

## Ordner nach Art

create-vue legt ein Projekt mit Ordnern nach der Art der Dateien an, `components`, `views` mit den Seiten, `router` und mit Pinia `stores`. In einer kleinen App findet man so jede Datei schnell. Mit jeder Funktion wächst aber jeder dieser Ordner, und was zusammengehört, liegt verteilt. In der Fallbeispiel-App nach Teil 7 liegt die Seite «Meine Anfragen» in `views`, das Formular in `components`, der Store in `stores` und die Regeln einer Anfrage in `src/reservation.js`.

## Ordner nach Feature

Ein Feature ist eine Funktion, die auch Mitglieder als Teil der App erkennen, etwa der Katalog, die Favoriten oder die Anfragen. Jedes Feature bekommt einen Ordner in `src/features` mit seinen Seiten, seinen eigenen Komponenten, seinem Store und seinen Routen. Wer an den Anfragen arbeitet, findet fast alles in `src/features/reservations`.

![Ordner nach Art und nach Feature. Zwei Ordnerbäume nebeneinander. Links ist die App nach Art der Dateien geordnet, in views, components, stores und composables, und die vier markierten Dateien der Anfragen liegen in vier verschiedenen Ordnern. Rechts hat jedes Feature einen Ordner unter features, catalog und reservations mit ihren Seiten, Komponenten, Stores und Routen. Die Dateien der Anfragen liegen dort beisammen im Ordner reservations. Gemeinsame Bausteine stehen in components, die Schicht für die API in api.](../../../assets/figures/de/p8c1-folders.svg)

Beide Ordnungen sind verbreitet, und für eine App mit wenigen Seiten reichen Ordner nach Art. Ordner nach Feature lohnen sich, sobald mehrere Leute an verschiedenen Funktionen arbeiten oder eine Funktion viele Dateien hat. Der Wechsel ist ein Entscheid, wie ihn [Kapitel 8.3](../architecture-decisions/) festhält.

## Schichten

Neben den Ordnern hat eine SPA Schichten, die verschiedene Aufgaben übernehmen. Zuoberst setzen `main.js`, `App.vue` und der Router die App zusammen. Darunter liegen die Features mit Seiten, Komponenten und Stores. Sie verwenden gemeinsame Bausteine und die Schicht für die API, und nur diese Schicht spricht mit dem Server.

![Die Schichten der App. Vier Ebenen von oben nach unten, die Pfeile zeigen, wer wen importiert. Ein Bereich fasst die drei Schichten der App zusammen, der Server liegt darunter ausserhalb. Zuoberst setzen main.js, App.vue und der Router die App zusammen und importieren die Features. Die Features enthalten Seiten, eigene Komponenten und Stores und importieren gemeinsame Bausteine und die Schicht für die API. Gemeinsame Bausteine in components, composables und utils kennen kein Feature. Nur die Schicht für die API in src/api spricht über fetch mit dem Server. In ihr liegt neben http.js auch die Attrappe memory.js, die ihre Daten im Browser hält. Kein Pfeil zeigt nach oben.](../../../assets/figures/de/p8c1-layers.svg)

Die Imports zeigen nur nach unten. Ein gemeinsamer Baustein wie die Karte eines Dings kennt kein Feature, und die Schicht für die API kennt weder Seiten noch Stores. So lässt sich jede untere Schicht ändern oder testen, ohne die oberen zu kennen.

## Die Schicht für die API

In der Fallbeispiel-App nach Teil 8 kennt nur `src/api/http.js` die Adressen und Methoden der Kurs-API. Die Stores rufen Funktionen wie `loadItems()` auf und wissen nicht, ob dahinter `GET /items` steht.

::code{file="case/08-architecture/{lang}/src/api/http.js" lines="30-40"}

Jede Funktion nennt nur Pfad und Methode. Die Funktion `call` weiter oben in der Datei setzt die Adresse der Kurs-API davor und macht aus jeder Antwort dasselbe Objekt mit `ok`, `status` und `data`. Benennt die API eine Adresse um, ändert sich darum eine Zeile in dieser Datei, und kein Store merkt etwas davon. Wie die Stores an diese Schicht kommen, zeigt das nächste Kapitel.

## Gemeinsamer Code

Was nur ein Feature braucht, liegt im Ordner dieses Features. Sobald ein zweites Feature dasselbe braucht, wandert es zu den gemeinsamen Bausteinen. In der Fallbeispiel-App zeigen Katalog und Favoriten dieselbe Karte, darum liegt `ItemCard.vue` in `src/components`, das Composable `useLocalStorage` in `src/composables` und das Formatieren von Datumsangaben und Beträgen in `src/utils`. Kopf und Fuss der Seite liegen in `src/layout`. Sie lesen die Stores mehrerer Features und gehören darum wie `App.vue` zur obersten Schicht, nicht zu den gemeinsamen Bausteinen.

## Eine Schnittstelle pro Feature

Jedes Feature legt in einer `index.js` fest, was andere davon verwenden dürfen. Die Seite eines Dings gehört zum Katalog und zeigt das Formular der Anfragen, darum gibt das Feature der Anfragen das Formular, seinen Store und den Schlüssel für Entwürfe frei.

::code{file="case/08-architecture/{lang}/src/features/reservations/index.js"}

Die Routen bringt jedes Feature in einer `routes.js` mit, und der Router setzt sie zusammen.

::code{file="case/08-architecture/{lang}/src/router/index.js" lines="20-31"}

Ändert sich im Innern eines Features eine Datei, betrifft das nur die anderen Dateien darin, solange die `index.js` gleich bleibt.

## Regeln prüfen

Eine Regel, die nur in den Köpfen steht, geht bei einer Änderung unter Zeitdruck leicht vergessen. Darum liest ein Test die Quellen der Fallbeispiel-App und nennt jede Datei, die `fetch` ausserhalb von `src/api` aufruft oder ein anderes Feature an dessen `index.js` vorbei importiert.

::code{file="case/08-architecture/{lang}/tests/architecture.test.js" lines="18-50"}

`sources` enthält alle Dateien mit `.js` und `.vue` unter `src`, und `importsOf` sucht mit einem regulären Ausdruck, was eine Datei importiert, auch mit `import()` für Routen, die erst bei Bedarf laden. Aus dem Pfad liest `featureOf`, zu welchem Feature eine Datei gehört, damit Dateien desselben Features einander direkt importieren dürfen. Der Test braucht keinen Browser, denn er liest die Dateien mit `node:fs`. Bricht jemand eine Regel, landet die Datei in der Liste `offenders`, und die Meldung des Tests nennt sie.

## In deinem Projekt

Leg in deinem Projekt die Ordner fest, bevor die erste Seite entsteht, nach Art oder nach Feature, und halte den Entscheid im README fest. Lass von Anfang an nur eine Schicht mit dem Server sprechen, dann bleibt auch ein Wechsel auf eine andere Datenquelle klein.

## Im Code

Die Fragen gehen von der Fallbeispiel-App nach Teil 8 im Kursrepo aus, im Ordner `case/08-architecture/de`. Schreib auf, was du erwartest, bevor du etwas änderst, und mach jede Änderung danach rückgängig.

1. Zähle, in wie vielen Ordnern die Dateien der Anfragen jetzt liegen. Wo lagen sie in `case/07-state/de`?
2. Füg in `src/features/catalog/CatalogView.vue` einen Aufruf `fetch('/api/de/items')` ein und starte die Tests. Welcher Test meldet sich, und was nennt er?
3. Importiere in `src/features/catalog/ItemView.vue` den Store aus `@/features/reservations/reservationsStore.js` statt aus `@/features/reservations`. Was meldet der Test jetzt?
4. Die Kurs-API benennt `/reservations` in `/requests` um. Welche Dateien musst du ändern?

:::solution[Antworten]
1. Die sechs Dateien der Anfragen liegen jetzt in einem Ordner, `src/features/reservations`. Nur die Aufrufe der Kurs-API stehen weiter in `src/api/http.js`. In `case/07-state/de` lag die Seite in `views`, das Formular in `components`, der Store in `stores` und die Regeln in `src/reservation.js`.
2. Zwei Tests scheitern. Der Test der Architektur nennt `features/catalog/CatalogView.vue`, weil dort `fetch` ausserhalb von `src/api` steht. Der Test der Demo bemerkt, dass die App `fetch` aufruft, obwohl die Attrappe der API ohne Server antworten soll.
3. Der Test «erreicht andere Features nur über ihre index.js» scheitert und nennt `features/catalog/ItemView.vue -> @/features/reservations/reservationsStore.js`. Die App läuft trotzdem, denn die Regel schützt die Schnittstelle des Features.
4. In der App nur `src/api/http.js`, dort ändern sich die drei Zeilen mit `/reservations`. Die Attrappe der Kurs-API in `tests/fake-api.js` ahmt den Server nach und braucht die neue Adresse auch, ebenso die Tests, die nach `/reservations` fragen. Die Route `/reservations` bleibt, denn sie ist eine Seite der App und keine Adresse der API.
:::

## Aufgaben

In den Aufgaben ordnest du eine kleine App mit Katalog und Favoriten nach Features. Du findest das Projekt im Kursrepo im Ordner `exercises/08-architecture/structure/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Sortiere die Dateien nach Features. `CatalogView.vue` kommt nach `src/features/catalog`, `FavoritesView.vue` und der Store der Favoriten als `favoritesStore.js` nach `src/features/favorites`. `AppHeader.vue` und `ItemCard.vue` bleiben in `src/components`, die Ordner `src/views` und `src/stores` verschwinden. Pass die Imports im Router und im Kopf an.

:::solution[Lösung]
```text
src/
  components/AppHeader.vue, ItemCard.vue
  features/catalog/CatalogView.vue
  features/favorites/FavoritesView.vue, favoritesStore.js
  router/index.js
```

Die Lösung im Kursrepo enthält schon die Vertiefung und die Knobelei, ihr Router liest darum die Routen der Features.
:::
::::

::::exercise[Vertiefung]
Beide Seiten laden den Katalog selbst mit `fetch`. Leg die Schicht für die API in `src/api/items.js` mit der Funktion `fetchItems()` an und einen Store `useCatalogStore` in `src/features/catalog/catalogStore.js`, der den Katalog damit lädt, für beide Seiten nur einmal. Ausserhalb von `src/api` ruft niemand mehr `fetch` auf.

:::solution[Lösung]
::code{file="exercises/08-architecture/structure/solution/{lang}/src/api/items.js"}

::code{file="exercises/08-architecture/structure/solution/{lang}/src/features/catalog/catalogStore.js"}

Die Action `load` kehrt sofort zurück, wenn der Katalog schon lädt oder da ist. Die Seite der Favoriten ruft sie trotzdem auf, für den Fall, dass jemand sie direkt öffnet.
:::
::::

::::exercise[Knobelei]
Gib beiden Features eine `index.js`, über die andere ihren Store bekommen, und eine `routes.js` mit ihren Routen. Der Router setzt die Routen zusammen, und kein Feature greift tiefer in ein anderes.

:::solution[Lösung]
::code{file="exercises/08-architecture/structure/solution/{lang}/src/features/catalog/index.js"}

::code{file="exercises/08-architecture/structure/solution/{lang}/src/router/index.js"}

Die Seite der Favoriten holt den Katalog über `@/features/catalog`, der Kopf die Favoriten über `@/features/favorites`. Innerhalb eines Features importieren die Dateien einander direkt mit `./`.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Eine Datei passt zu keinem Feature und landet in einem Ordner für Verschiedenes. | Gehört sie zu genau einem Feature, kommt sie dorthin. Brauchen sie mehrere, gehört sie zu den gemeinsamen Bausteinen. |
| Zwei Features greifen tief in die Dateien des anderen. | Über die `index.js` gehen und prüfen, ob ein Teil zu den gemeinsamen Bausteinen gehört. |
| Eine Komponente in `src/components` liest einen Store. | Sie bekommt die Daten als Props, und die Seite des Features kennt den Store. |
| Nach dem Verschieben brechen Imports in vielen Dateien. | Mit dem Alias `@` importieren und andere Features nur über ihre `index.js`. |
| Ein KI-Assistent legt jede neue Datei in `src/components`. | Beschreib ihm, wie das Projekt geordnet ist, und prüf, wohin die Datei gehört. |

## Selbstcheck

::::selfcheck
1. Worin unterscheiden sich Ordner nach Art und Ordner nach Feature?
2. Welche Schichten hat die Fallbeispiel-App, und in welche Richtung zeigen ihre Imports?
3. Wozu dient die `index.js` eines Features?
4. Warum prüft ein Test die Regeln der Struktur?

:::solution[Antworten]
1. Nach Art liegen gleiche Arten von Dateien zusammen, etwa alle Seiten. Nach Feature liegt alles zusammen, was zu einer Funktion gehört.
2. App und Router, Features, gemeinsame Bausteine und die Schicht für die API. Die Imports zeigen nur nach unten.
3. Sie legt fest, was andere Features verwenden dürfen. Was nicht darin steht, darf sich ändern, ohne dass andere es merken.
4. Eine Regel, die nur in den Köpfen steht, geht bei einer Änderung leicht vergessen. Der Test meldet jeden Verstoss mit der Datei.
:::
::::

:::assignment
Bald ist Mitgliederversammlung, und Martina Hostettler möchte dort zeigen, was die App schon kann.
:::
