---
title: Funktionen und Arrays
description: Funktionen als Argumente, die Methoden map, filter, find, some, every und reduce, sortieren mit toSorted und localeCompare und Funktionen, die Funktionen bauen.
sidebar:
  order: 3
---

:::assignment
Martina Hostettler bereitet die nächste Vorstandssitzung vor und hat zwei Wünsche aufgeschrieben.

> Als Vorstand möchte ich wissen, wie viel Pfand für ausgeliehene Dinge in jeder Kategorie in der Kasse liegt, damit wir an der Sitzung über die Höhe der Pfänder reden können.

> Als Freiwillige an der Theke möchte ich vor einer Abholung sehen, ob alle Dinge einer Reservation da sind, damit ich ein Mitglied rechtzeitig anrufen kann, wenn etwas fehlt.

Die Akzeptanzkriterien lauten:

1. Die Übersicht zeigt für jede Kategorie mit ausgeliehenen Dingen das Pfand, das für sie in der Kasse liegt.
2. Eine Funktion sagt für die Nummern einer Reservation, ob alle Dinge da sind, auch wenn eine Nummer nicht im Katalog steht.
3. Der Katalog selbst bleibt dabei unverändert.
:::

:::goals
Nach diesem Kapitel kannst du

- Funktionen als Argumente übergeben und Callbacks lesen,
- Listen mit `map`, `filter`, `find`, `some` und `every` auswerten,
- mit `reduce` Summen und Zählungen berechnen,
- Listen mit `toSorted` und `localeCompare` sortieren, ohne das Original zu ändern,
- Funktionen schreiben, die andere Funktionen bauen.

Pfeilfunktionen und Closures kennst du aus der Einheit [J3 Funktionen und Gültigkeitsbereich](../../js/functions/) der JS-Werkstatt.
:::

## Funktionen als Argumente

Eine Funktion, die du einer anderen Funktion übergibst, damit diese sie aufruft, heisst Callback. Du kennst das von `addEventListener`. Auch Arrays haben Methoden, die für jedes Element einen Callback aufrufen.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/callbacks.mjs"}

`forEachItem` zeigt, was dabei passiert. Die Schleife steckt in der Funktion, und der Callback sagt, was mit jedem Element geschehen soll. `forEach` ist die eingebaute Variante und übergibt dem Callback neben dem Element auch seine Stelle. Die folgenden Methoden funktionieren alle nach diesem Muster, sie unterscheiden sich darin, was sie mit den Ergebnissen des Callbacks machen.

## map und filter

`map` ruft den Callback für jedes Element auf und baut aus den Rückgabewerten eine neue Liste, gleich lang wie die alte. `filter` behält die Elemente, für die der Callback `true` liefert.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/map-filter.mjs"}

Beide Methoden ändern die alte Liste nicht, sie liefern eine neue. Darum lassen sie sich verketten. Die letzte Anweisung filtert zuerst das Werkzeug, das da ist, und macht aus den übrigen Dingen eine Liste von Namen. `filter` steht dabei vorne, weil nach `map` nur noch Namen übrig sind und sich Kategorie und Verfügbarkeit nicht mehr prüfen lassen.

## find, some und every

Vier weitere Methoden liefern statt einer neuen Liste ein einzelnes Element oder eine Antwort mit Ja oder Nein.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/find-some.mjs"}

| Methode | Liefert | Hört auf, sobald |
|---|---|---|
| `find` | das erste Element, für das der Callback `true` liefert, sonst `undefined` | ein Element passt |
| `findIndex` | die Stelle dieses Elements, sonst -1 | ein Element passt |
| `some` | `true`, wenn mindestens ein Element passt | ein Element passt |
| `every` | `true`, wenn alle Elemente passen | ein Element nicht passt |

Das Zelt mit der Nummer 2 steht an der Stelle 1, darum liefert `findIndex` dort 1. Für die Nummer 99 findet `find` kein Ding und gibt `undefined` zurück. Die letzte Zeile meldet zweimal `true`, weil das Zelt mehr als 40 Franken Pfand hat und kein Ding weniger als 20.

Ein Zugriff wie `items.find((item) => item.id === 99).name` wirft deshalb einen `TypeError`, denn `undefined` hat keine Felder. Die optionale Verkettung `?.` aus der Einheit [J4 Objekte und Arrays](../../js/objects-and-arrays/#destrukturieren-und-fehlende-werte) fängt diesen Fall ab. `items.find(...)?.name` liefert `undefined`, wenn `find` nichts gefunden hat.

## reduce

`reduce` fasst eine Liste zu einem einzigen Wert zusammen. Der Callback bekommt das bisherige Ergebnis und das nächste Element und gibt das neue Ergebnis zurück. Das zweite Argument von `reduce` ist der Startwert.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/reduce.mjs"}

Die erste Summe beginnt beim Startwert 0, und jeder Aufruf des Callbacks zählt ein Pfand dazu. Die zweite Auswertung beginnt mit einem leeren Objekt und zählt für jede Kategorie mit, wie oft sie vorkommt. `counts[item.category] ?? 0` liefert 0, solange eine Kategorie noch fehlt. Der Callback gibt `counts` am Schluss zurück, denn sein Rückgabewert ist das bisherige Ergebnis der nächsten Runde. Seit 2024 kennt JavaScript für das Gruppieren auch `Object.groupBy`, das die Dinge einer Kategorie als Liste sammelt. Für eine Zählung genügt `reduce`.

## Sortieren ohne Nebenwirkung

`sort` sortiert ein Array an Ort und Stelle und ändert damit das Original. `toSorted` liefert eine sortierte Kopie. Wie verglichen wird, sagt eine Vergleichsfunktion. Sie liefert eine negative Zahl, wenn `a` vor `b` kommt, eine positive, wenn `b` vor `a` kommt, und 0, wenn beide gleich sind.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/sort.mjs"}

`localeCompare` vergleicht Text nach den Regeln einer Sprache und setzt Umlaute an die richtige Stelle, der Häcksler kommt so vor die Heckenschere. Ein Vergleich der Zeichencodes würde ihn erst nach ihr einordnen, weil das ä einen höheren Code hat als das e. Für Zahlen genügt eine Subtraktion, `b.deposit - a.deposit` sortiert absteigend. Die letzte Zeile zeigt, dass das Original seine Reihenfolge behalten hat.

## Funktionen, die Funktionen bauen

Eine Funktion kann eine Funktion zurückgeben, die sich ihre Argumente merkt. So entsteht ein Callback für `filter` nach Mass.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/closure.mjs"}

`byCategory('Werkzeug')` liefert eine neue Funktion, die nur noch ein Ding braucht und die Kategorie aus ihrer Closure kennt. Solche Funktionen machen Code lesbar, `items.filter(isTool)` sagt, was es tut. In der Knobelei baust du so einen Filter aus mehreren Kriterien.

## Im Code

Mit `reduce` lässt sich manches falsch machen, ohne dass JavaScript sofort einen Fehler meldet. Probier das am Beispiel aus und sag jeweils vorher, was herauskommt.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/reduce.mjs"}

1. Was gibt die erste Zählung aus, wenn du den Startwert 0 weglässt? Und was die zweite ohne `{}`?
2. Hänge `console.log(items.reduce((max, item) => Math.max(max, item.deposit), 0))` an. Was erscheint?
3. Wie sieht die zweite Zählung aus, wenn du sie mit einer Schleife `for...of` schreibst? Was ist leichter zu lesen?
4. Was gibt `[].reduce((sum, item) => sum + item.deposit)` aus, ohne Startwert und mit einer leeren Liste?

:::solution[Antworten]
1. Die erste Zählung gibt `[object Object]502020` aus. Ohne Startwert nimmt `reduce` das erste Element als Startwert, die Bohrmaschine, und ein Objekt plus eine Zahl ergibt Text. Die zweite Zählung zählt in die Bohrmaschine hinein. Das Objekt bekommt die Felder `Camping: 1` und `Werkzeug: 2`, und weil die Bohrmaschine selbst nicht gezählt wird, fehlt ein Werkzeug.
2. `50`. `Math.max` gibt in jeder Runde den grösseren der beiden Werte zurück, das bisher grösste Pfand oder das des nächsten Dings. Am Schluss bleibt das Pfand des Zelts.
3. Zum Beispiel `const counts = {}` und darunter `for (const item of items) counts[item.category] = (counts[item.category] ?? 0) + 1`. Die Schleife ändert eine Variable ausserhalb, `reduce` liefert das Ergebnis als einen Ausdruck. Beides ergibt dasselbe Objekt, und viele finden die Schleife leichter zu lesen.
4. Nichts, das Programm bricht mit dem `TypeError` `Reduce of empty array with no initial value` ab. Ohne Startwert und ohne Element hat `reduce` nichts, womit es beginnen könnte. Gib den Startwert deshalb immer an.
:::

## Aufgaben

In den Aufgaben schreibst du die Auswertungen für die Vorstandssitzung und für die Theke. Das Projekt liegt im Kursrepo im Ordner `exercises/01-javascript/arrays/de`, mit dem ganzen Katalog in `data/items.json`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

Mit `npm run overview` siehst du die Übersicht, die deine Funktionen verwendet. Zu Beginn fehlen darin die Beträge, und beide Reservationen gelten als unvollständig.

::::exercise[Einstieg]
Schreib in `src/catalog.js` die Funktion `allBack(items, ids)`. Sie bekommt die Nummern der Dinge einer Reservation und liefert `true`, wenn alle diese Dinge da sind. Eine Nummer, die es im Katalog nicht gibt, zählt als nicht da, ohne dass die Funktion abbricht. Für die Bohrmaschine und den Raclette-Ofen, `[1, 3]`, liefert sie `true`, zusammen mit dem Zelt, `[1, 2, 3]`, aber `false`.

:::solution[Lösung]
::code{file="exercises/01-javascript/arrays/solution/{lang}/src/catalog.js" lines="1-5"}

`every` liefert `true`, wenn der Callback für jede Nummer `true` liefert, und hört bei der ersten Nummer auf, für die das nicht gilt. Für jede Nummer sucht `find` das passende Ding. Gibt es die Nummer nicht, liefert `find` `undefined`, und `?.` gibt dann ebenfalls `undefined` zurück, statt einen `TypeError` zu werfen. `undefined === null` ist falsch, darum zählt eine fehlende Nummer als nicht da.
:::
::::

::::exercise[Vertiefung]
Schreib die Funktion `depositByCategory(items)`. Sie liefert ein Objekt, das für jede Kategorie mit ausgeliehenen Dingen deren Pfand zusammenzählt. Für den ganzen Katalog ergibt das zum Beispiel 50 Franken für das Werkzeug und 170 Franken für die Feste, über alle Kategorien 520 Franken.

:::solution[Lösung]
::code{file="exercises/01-javascript/arrays/solution/{lang}/src/catalog.js" lines="7-15"}

`filter` behält nur die ausgeliehenen Dinge. `reduce` beginnt mit einem leeren Objekt und zählt bei der Kategorie jedes Dings sein Pfand dazu, wie die Zählung pro Kategorie im Abschnitt zu `reduce`, nur mit `item.deposit` statt 1. Eine Kategorie, in der nichts ausgeliehen ist, erscheint darum gar nicht im Objekt.
:::
::::

::::exercise[Knobelei]
Schreib die Funktion `createFilter(criteria)`. Sie bekommt ein Objekt mit den Kriterien `category`, `query` und `onlyAvailable`, jedes davon optional, und liefert eine Funktion, die `filter` verwenden kann. Der Suchtext soll ohne Rücksicht auf Gross- und Kleinschreibung im Namen vorkommen.

:::solution[Lösung]
::code{file="exercises/01-javascript/arrays/solution/{lang}/src/catalog.js" lines="17-24"}

Die Funktion zerlegt das Objekt mit den Kriterien schon in der Parameterliste, und `= {}` erlaubt auch einen Aufruf ohne Argument. Den Suchtext bereitet sie einmal vor, nicht bei jedem Ding. Die zurückgegebene Funktion prüft jedes Kriterium nur, wenn es angegeben ist, `!category ||` lässt jedes Ding durch, solange keine Kategorie gesetzt ist. Einen solchen Filter brauchst du in Teil 3 wieder, wenn der Katalog in Vue ein Suchfeld bekommt.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| `map` mit geschweiften Klammern liefert eine Liste voller `undefined`. | Im Block `return` schreiben oder die Klammern weglassen. |
| Das Ergebnis von `forEach` wird weiterverwendet und ist `undefined`. | `forEach` liefert nichts. Für eine neue Liste `map` oder `filter` nehmen. |
| `find` findet nichts, und der Zugriff auf `.name` wirft einen `TypeError`. | Das Ergebnis prüfen oder `?.name` schreiben. |
| `reduce` ohne Startwert meldet bei einer leeren Liste einen `TypeError`. | Den Startwert immer angeben. |
| `sort` ändert den Katalog für alle, die ihn verwenden. | `toSorted` verwenden. |
| Zahlen werden mit `sort()` als Text sortiert, 10 kommt vor 9. | Eine Vergleichsfunktion wie `(a, b) => a - b` übergeben. |
| Ein KI-Assistent installiert eine Bibliothek wie Lodash für `groupBy` oder `sortBy`. | `reduce`, `Object.groupBy` und `toSorted` erledigen das ohne Paket. |

## Selbstcheck

::::selfcheck
1. Was ist der Unterschied zwischen `map` und `forEach`?
2. Was liefert `find`, wenn kein Element passt, und was `filter`?
3. Wozu dient das zweite Argument von `reduce`?
4. Warum verwendet der Kurs `toSorted` statt `sort`?

:::solution[Antworten]
1. `map` liefert eine neue Liste mit den Rückgabewerten des Callbacks. `forEach` ruft den Callback nur auf und liefert `undefined`.
2. `find` liefert `undefined`, `filter` eine leere Liste.
3. Es ist der Startwert. Ohne ihn nimmt `reduce` das erste Element und meldet bei einer leeren Liste einen Fehler.
4. `toSorted` liefert eine sortierte Kopie und lässt das Original unverändert. `sort` ändert das Array selbst, eine Nebenwirkung, die andere Stellen überrascht.
:::
::::

:::assignment
Die Auswertungen haben den Vorstand überzeugt. Als Nächstes zieht der Katalog auf den Server des Vereins, und die Übersicht soll ihn von dort holen.
:::
