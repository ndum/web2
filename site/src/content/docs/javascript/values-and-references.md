---
title: Werte und Referenzen
description: Wie sich primitive Werte und Objekte beim Zuweisen unterscheiden, Kopien mit Spread und structuredClone, Vergleiche und Änderungen, die das Original unverändert lassen.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler meldet einen Fehler. Der Verein hat zwei weitere Zelte für vier Personen gekauft, und ein Freiwilliger hat sie mit einer kleinen Funktion in den Katalog eingetragen.

> Seit die neuen Zelte im Katalog sind, passiert etwas Seltsames. Leiht jemand eines davon aus, steht das andere auch als ausgeliehen da. Dabei haben wir zwei.

Die Akzeptanzkriterien lauten:

1. Jedes Zelt ist im Katalog ein eigener Eintrag mit einer eigenen Nummer.
2. Wer ein Zelt ausleiht, ändert nur dieses eine Zelt.
3. Die Teile eines Zelts, etwa die Heringe, gehören nur zu diesem Zelt.
:::

:::goals
Nach diesem Kapitel kannst du

- erklären, wie sich primitive Werte und Objekte beim Zuweisen unterscheiden,
- Fehler finden, bei denen zwei Variablen auf dasselbe Objekt zeigen,
- Objekte und Arrays mit Spread flach und mit `structuredClone` tief kopieren,
- Objekte vergleichen und Daten ändern, ohne das Original zu verändern.
:::

## Werte und Verweise

Weist du eine Zahl einer zweiten Variablen zu, bekommt diese eine Kopie des Werts. Bei einem Objekt kopiert JavaScript nur den Verweis darauf, auch Referenz genannt, wie es die Einheit [J4 Objekte und Arrays](../../js/objects-and-arrays/#verweise-und-kopien) an der Bohrmaschine zeigt. Das Beispiel stellt beide Fälle nebeneinander.

::code{file="examples/01-javascript/values-and-references/{lang}/references.mjs"}

`copy += 1` ändert nur `copy`, `count` bleibt 3. `sameTent` zeigt dagegen auf dasselbe Zelt wie `tent`, darum ist das Datum über beide Namen zu sehen, und `===` meldet `true`. So verhalten sich alle Objekte, also auch Arrays, Datumswerte und Funktionen. Kopiert werden beim Zuweisen nur primitive Werte wie Strings, Zahlen, Wahrheitswerte, `null` und `undefined`.

## Objekte in Funktionen

Eine Funktion bekommt beim Aufruf dieselben Verweise wie die Variablen, die du übergibst. Sie kann ein übergebenes Objekt deshalb ändern.

::code{file="examples/01-javascript/values-and-references/{lang}/params.mjs"}

`markAsLent` ändert das Objekt, auf das auch `drill` zeigt. `shout` weist ihrem Parameter `name` dagegen einen neuen Wert zu. Das ändert nur die Variable in der Funktion, die Variable `name` ausserhalb bleibt, wie sie war. Eine Funktion, die übergebene Objekte ändert, hat eine Nebenwirkung, die beim Aufruf niemand sieht. Solche Funktionen führen leicht zu Fehlern wie dem mit den Zelten.

## Der Fehler mit den Zelten

Die Funktion des Freiwilligen sieht harmlos aus. Lies sie und sag voraus, was die beiden Zeilen am Schluss ausgeben.

::code{file="examples/01-javascript/values-and-references/{lang}/bug.mjs"}

Die Schleife schiebt zweimal dasselbe Objekt ins Array. `items[0]` und `items[1]` sind ein einziges Zelt mit zwei Plätzen in der Liste. Darum ist nach dem Ausleihen von `items[0]` auch `items[1]` ausgeliehen. Auch die Nummern verraten den Fehler. Der zweite Durchgang hat die Nummer des einen Objekts überschrieben, beide Plätze zeigen 2. Für jedes Zelt braucht es ein eigenes Objekt.

## Kopien

Ein neues Objekt mit denselben Feldern legst du mit dem Spread-Operator `...` an, den du aus [J4](../../js/objects-and-arrays/#verweise-und-kopien) kennst. Die Abbildung zeigt das Zelt aus dem ersten Beispiel mit einer Kopie, die vor dem Ausleihen mit `const tentCopy = { ...tent }` entstanden ist. `sameTent` zeigt auf dasselbe Objekt wie `tent`, `tentCopy` auf ein eigenes, in dem `availableFrom` noch `null` ist.

![Zwei Variablen, ein Objekt. Links stehen die Variablen tent, sameTent und tentCopy, rechts zwei Objekte im Speicher. Von tent und von sameTent führt je ein Pfeil zum selben Objekt, in dem availableFrom gleich 2026-11-14 steht. Von tentCopy führt ein Pfeil zu einem zweiten Objekt, das mit dem Spread-Operator entstanden ist und in dem availableFrom noch null ist.](../../../assets/figures/de/p1c2-references.svg)

Das nächste Beispiel kopiert ein Zelt, das ein Array mit seinen Teilen hat.

::code{file="examples/01-javascript/values-and-references/{lang}/copies.mjs"}

Nach `{ ...tent }` hat die Kopie ihr eigenes Feld `availableFrom`, das Ausleihen der Kopie lässt das Original unverändert. Das Array `parts` hat Spread aber nicht kopiert, nur den Verweis darauf. Original und Kopie teilen sich die Teile, darum hat das Original danach drei. Spread kopiert also flach, nur die oberste Ebene.

`structuredClone` aus der Einheit [J9 JSON und Datenformate](../../js/json/#kopien) kopiert dagegen tief, mit allen Objekten und Arrays darin. Die Kopie `deepCopy` hat darum eigene Teile, und `pop` nimmt dem Original keines weg. Funktionen kann `structuredClone` nicht kopieren und meldet dann einen Fehler, und bei Objekten einer Klasse geht die Klasse verloren. Für Daten wie den Katalog, die als JSON vom Server kommen, passt es.

## Vergleichen

Auch beim Vergleichen zählen bei Objekten die Verweise, wie in [J4](../../js/objects-and-arrays/#verweise-und-kopien). Das Beispiel vergleicht zwei Zelte mit gleichem Inhalt.

::code{file="examples/01-javascript/values-and-references/{lang}/compare.mjs"}

Zwei Objekte mit gleichem Inhalt sind für `===` nicht gleich, zwei gleiche Strings schon. Dinge im Katalog vergleichst du deshalb über ein Feld, das jedes Ding eindeutig macht, die Nummer `id`. Der Vergleich über `JSON.stringify` funktioniert hier, ist aber unzuverlässig, weil er von der Reihenfolge der Felder abhängt und Datumswerte zu Text macht.

## Ändern ohne Nebenwirkung

Statt ein Ding im Katalog zu ändern, kann eine Funktion eine neue Liste zurückgeben, in der nur das geänderte Ding ein neues Objekt ist. Dafür braucht es die Methode `map`, die das nächste Kapitel genauer zeigt. `map` ruft eine Funktion für jedes Element eines Arrays auf und baut aus ihren Rückgabewerten ein neues Array, gleich lang wie das alte. Das alte Array bleibt dabei, wie es war.

::code{file="examples/01-javascript/values-and-references/{lang}/update.mjs"}

Die Pfeilfunktion in `map` gibt für das Ding mit der gesuchten `id` ein neues Objekt mit dem Datum zurück und für alle anderen Dinge das alte Objekt. Die neue Liste übernimmt so alle Dinge, die sich nicht geändert haben, als Verweis, nur das ausgeliehene Zelt ist neu. Das kostet wenig Speicher, und ein einziger Vergleich mit `===` zeigt, ob sich ein Ding geändert hat. React zum Beispiel erkennt Änderungen am Zustand auf diese Weise. Vue bemerkt zwar auch Änderungen an bestehenden Objekten, wie Teil 5 zeigt. Eine Funktion ohne Nebenwirkung bleibt trotzdem leichter zu verstehen und zu testen, weil sie nur über ihren Rückgabewert wirkt.

## Im Code

Hier untersuchst du die beiden Funktionen aus `params.mjs`. Schreib vor jeder Änderung auf, was du erwartest, und prüf es dann mit «Bearbeiten» und «Ausführen».

::code{file="examples/01-javascript/values-and-references/{lang}/params.mjs"}

1. Ersetze in `markAsLent` die Zeile durch `item = { ...item, availableFrom: '2026-11-14' }`. Was gibt das Programm jetzt aus?
2. Stelle die Zeile wieder her. Lass `shout` den Namen mit `return name.toUpperCase()` zurückgeben und hänge am Schluss `console.log(shout(name), name)` an. Was zeigt die neue Zeile?
3. Hänge stattdessen `console.log(drill === { ...drill }, drill.name === name)` an. Was erscheint, und warum?
4. Warum darf `markAsLent` das Objekt ändern, obwohl `drill` mit `const` angelegt ist?

:::solution[Antworten]
1. `null Bohrmaschine`. Die Zuweisung gibt nur dem Parameter `item` ein neues Objekt. `drill` zeigt weiter auf das alte, und das hat niemand geändert.
2. `BOHRMASCHINE Bohrmaschine`. `toUpperCase` liefert einen neuen String, den `shout` jetzt zurückgibt. `name` behält seinen Wert, denn ein String lässt sich nicht verändern.
3. `false true`. Spread legt ein neues Objekt an, und `===` vergleicht bei Objekten die Verweise. Zwei Strings vergleicht `===` dagegen nach ihrem Inhalt.
4. `const` verhindert nur, dass `drill` einen anderen Wert bekommt. Die Felder des Objekts, auf das die Variable zeigt, lassen sich trotzdem ändern, auch über den Parameter einer Funktion.
:::

## Aufgaben

In den Aufgaben korrigierst du die Funktionen des Freiwilligen, bis die Dinge im Katalog nichts mehr miteinander teilen. Sie liegen im Kursrepo im Ordner `exercises/01-javascript/references/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Korrigiere `addCopies` in `src/catalog.js`. Jede Kopie soll ein eigenes Objekt mit der nächsten freien Nummer sein, und das übergebene Ding soll unverändert bleiben. Die Tests in `level-1.test.js` prüfen das.

:::solution[Lösung]
Eine Zeile genügt, `items.push({ ...thing, id: items.length + 1 })`. Spread legt bei jedem Durchgang ein neues Objekt an und übernimmt alle Felder, `id` dahinter überschreibt die Nummer. Weil die Funktion `thing.id` nicht mehr setzt, bleibt das übergebene Ding unverändert.
:::
::::

::::exercise[Vertiefung]
Ein Freiwilliger ergänzt bei einem Ding ein Teil, etwa beim Zelt eine Plane. `addPart` in `src/catalog.js` ändert dafür das Ding im übergebenen Array. Schreib die Funktion so um, dass sie eine neue Liste zurückgibt, in der das Ding ein neues Array `parts` mit dem zusätzlichen Teil hat. Die alte Liste, ihre Dinge und deren Teile bleiben unverändert, und alle anderen Dinge bleiben dieselben Objekte.

:::solution[Lösung]
::code{file="exercises/01-javascript/references/solution/{lang}/src/catalog.js" lines="9-13"}

`map` baut die neue Liste. Für das gesuchte Ding entsteht mit `{ ...item }` ein neues Objekt, doch Spread kopiert nur die oberste Ebene, und das Array `parts` wäre noch dasselbe wie im alten Ding. Darum bekommt das neue Objekt mit `[...item.parts, part]` ein eigenes Array mit dem zusätzlichen Teil. Alle anderen Dinge übernimmt `map` unverändert, der dritte Test prüft das mit `toBe`, also mit `===`. Eine Schleife `for...of`, die eine neue Liste füllt, besteht die Tests ebenso.
:::
::::

::::exercise[Knobelei]
Zelte haben Teile, etwa `parts: ['Heringe', 'Gestänge']`. Ändere `addCopies` so, dass jede Kopie ihre eigenen Teile hat und die Teile der Vorlage unverändert bleiben, wenn jemand bei einer Kopie ein Teil ergänzt oder entfernt.

:::solution[Lösung]
::code{file="exercises/01-javascript/references/solution/{lang}/src/catalog.js" lines="1-7"}

Mit Spread allein teilen sich alle Kopien dasselbe Array `parts`. `structuredClone` kopiert das Ding mit allen Arrays darin, danach setzt Spread die neue Nummer. `id` muss nach dem kopierten Ding stehen, sonst überschreibt eine Nummer der Vorlage die neue. Hat ein Ding nur das eine Array mit Teilen, genügt auch `{ ...thing, parts: [...thing.parts], id: items.length + 1 }` wie in der Vertiefung. `structuredClone` kopiert dagegen jede Ebene, auch eine, die später dazukommt.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| `const copy = original` soll eine Kopie sein. | Mit `{ ...original }` oder `[...original]` kopieren. |
| Nach einer Kopie mit Spread ändert sich ein Array oder Objekt darin auch im Original. | Spread kopiert flach. Für verschachtelte Daten `structuredClone` verwenden. |
| `sort`, `push`, `splice` oder `reverse` ändern ein Array, das auch andere verwenden. | Mit einer Kopie arbeiten oder Methoden wie `toSorted` und `toReversed` nehmen, die ein neues Array liefern. |
| Zwei Dinge werden mit `===` verglichen und sind nie gleich. | Die Nummern vergleichen, `a.id === b.id`. |
| `structuredClone` meldet `DataCloneError`. | Das Objekt enthält eine Funktion oder einen anderen Wert, den es nicht kopieren kann. Nur die Daten kopieren. |
| Ein KI-Assistent kopiert tief mit `JSON.parse(JSON.stringify(...))`. | `structuredClone` verwenden, das auch Datumswerte, `Map` und `Set` richtig kopiert. |

## Selbstcheck

::::selfcheck
1. Was gibt `const a = { n: 1 }; const b = a; b.n = 2; console.log(a.n)` aus, und warum?
2. Wann genügt eine Kopie mit Spread, und wann braucht es `structuredClone`?
3. Eine Funktion bekommt ein Array und ruft darauf `sort()` auf. Was merkt die Stelle, die sie aufgerufen hat?
4. Warum lässt sich mit `===` schnell erkennen, ob sich ein Ding geändert hat, wenn Funktionen nie bestehende Objekte ändern?

:::solution[Antworten]
1. `2`. `b` zeigt auf dasselbe Objekt wie `a`, die Zuweisung hat nur den Verweis kopiert.
2. Spread genügt, wenn das Objekt nur primitive Werte enthält oder die inneren Objekte sich nicht ändern. Sobald Arrays oder Objekte darin geändert werden, braucht es `structuredClone`.
3. Ihr Array ist danach sortiert. `sort` ändert das Array selbst, die Funktion hat eine Nebenwirkung.
4. Jede Änderung erzeugt ein neues Objekt. Ist ein Ding noch dasselbe Objekt wie vorher, hat es sich nicht geändert, ohne dass jemand die Felder einzeln vergleichen muss.
:::
::::

:::assignment
Die Zelte sind korrigiert. Für die nächste Vorstandssitzung wünscht sich Martina Hostettler Auswertungen über den ganzen Katalog.
:::
