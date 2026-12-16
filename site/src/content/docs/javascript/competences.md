---
title: Kompetenzraster für Teil 1
description: Was du nach Teil 1 kannst und wie du es selbst prüfst, dazu Repetitionsaufgaben und der Stand der App nach Teil 1.
sidebar:
  label: Kompetenzraster
  order: 6
---

Mit diesem Raster schätzt du ein, ob du für Teil 2 bereit bist. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Fällt sie dir leicht, hast du das Ziel erreicht. Wenn nicht, führt dich der Link in der letzten Spalte zur passenden Stelle.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| Code mit `export` und `import` auf Module verteilen | Erkläre, warum `node main.mjs` vor der ersten Ausgabe abbricht, wenn in `catalog.mjs` ein `export` fehlt. | [Module und Pakete](../modules/) |
| ein Projekt mit `package.json` einrichten und Skripte starten | Füge einem Projekt ein Skript hinzu und starte es mit `npm run`. | [Module und Pakete](../modules/#npm-und-packagejson) |
| Versionsangaben lesen und den Zweck der Lock-Datei erklären | Erkläre den Unterschied zwischen `5.1.2` und `^5.1.2` und sag, ob `package-lock.json` ins Repo gehört. | [Module und Pakete](../modules/#versionen-und-die-lock-datei) |
| erklären, warum zwei Variablen dasselbe Objekt ändern können | Erkläre den Fehler mit den Zelten an der Abbildung mit den zwei Variablen. | [Werte und Referenzen](../values-and-references/) |
| Objekte flach und tief kopieren | Sag, wann `{ ...item }` genügt und wann es `structuredClone` braucht. | [Werte und Referenzen](../values-and-references/#kopien) |
| Daten ändern, ohne das Original zu verändern | Schreib eine Funktion, die ein Ding in einer neuen Liste als ausgeliehen markiert. | [Werte und Referenzen](../values-and-references/#ändern-ohne-nebenwirkung) |
| Listen mit `map`, `filter`, `find` und `some` auswerten | Liste die Namen der Dinge auf, die da sind und deren Pfand höher als CHF 40 ist. | [Funktionen und Arrays](../functions-and-arrays/) |
| mit `reduce` zählen und Listen ohne Nebenwirkung sortieren | Zähle die ausgeliehenen Dinge pro Kategorie und sortiere ihre Namen mit `localeCompare`. | [Funktionen und Arrays](../functions-and-arrays/#reduce) |
| die Reihenfolge von Code mit Promises und Timern vorhersagen | Sag die Ausgabe des Beispiels zur Ereignisschleife voraus und begründe sie. | [Asynchrones JavaScript](../async/#die-ereignisschleife) |
| Daten mit `fetch` laden und Fehler verständlich melden | Erkläre, warum `fetch` bei Status 404 nicht ablehnt. Zeig dann, wie du den Fehler trotzdem bemerkst. | [Asynchrones JavaScript](../async/#fetch) |
| eine Anfrage nach einer Wartezeit abbrechen | Lade den Katalog mit einer Wartezeit von einer Sekunde vom Server, der mit `?delay=3000` antwortet. | [Asynchrones JavaScript](../async/#anfragen-abbrechen) |
| erklären, wie ein Proxy Änderungen bemerkt (Exkurs) | Erkläre, was `track` und `trigger` im kleinen reaktiven System tun. | [Proxy und Getter](../proxies/) |

Für Teil 2 brauchst du vor allem Module, Arrays und `fetch`. Die letzte Zeile gehört zum Exkurs und ist freiwillig.

## Repetitionsaufgaben

Diese Aufgaben wiederholen Teil 1. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Vorhersagen]
Drei Module teilen sich die Nummern der Reservationen. Was gibt `node numbers-main.mjs` aus?

::code{file="examples/01-javascript/review/{lang}/numbers.mjs" run="false"}

::code{file="examples/01-javascript/review/{lang}/numbers-desk.mjs" run="false"}

::code{file="examples/01-javascript/review/{lang}/numbers-main.mjs" run="false"}

:::solution[Lösung]
Die Ausgabe ist `Theke R-1` und danach `Übersicht R-2`. Bevor JavaScript den Code von `numbers-main.mjs` ausführt, führt es die importierten Module aus. Zuerst läuft `numbers-desk.mjs` und gibt seine Zeile mit R-1 aus. `numbers.mjs` läuft dabei nur ein einziges Mal, beide Importe teilen sich also dieselbe Variable `count`. Darum bekommt die Übersicht danach R-2.
:::
::::

::::exercise[Vorhersagen]
In `package.json` stehen drei Bereiche, `"a": "~1.4.2"`, `"b": "^1.4.2"` und `"c": "^0.4.2"`. Von `a` und `b` gibt es die Versionen 1.4.2, 1.4.9, 1.5.0, 1.9.3 und 2.0.0, von `c` die Versionen 0.4.2, 0.4.7, 0.5.0 und 1.0.0. Welche Version installiert `npm install` jeweils, solange es noch keine Lock-Datei gibt?

:::solution[Lösung]
In diesem Fall installiert npm jeweils die höchste Version, die der Bereich erlaubt. Für `a` mit `~1.4.2` sind nur Fehlerkorrekturen erlaubt, also `1.4.x` ab `1.4.2`. Damit installiert npm 1.4.9. Bei `b` mit `^1.4.2` kommen neue Funktionen bis vor `2.0.0` dazu, das ergibt 1.9.3. Für `c` mit `^0.4.2` gilt vor Version 1.0.0 dieselbe Grenze wie bei `~`, also Versionen bis vor `0.5.0`. Hier installiert npm 0.4.7.
:::
::::

::::exercise[Vorhersagen]
Ein Zelt wird einmal mit Spread und einmal mit `structuredClone` kopiert. Was gibt das Programm aus?

::code{file="examples/01-javascript/review/{lang}/copies.mjs" run="false"}

:::solution[Lösung]
Die Ausgabe ist `2 3 true Zelt`. Spread kopiert flach, darum teilen sich `copy` und `tent` dasselbe Array `parts`. Die Plane landet auch beim Original. Aus demselben Grund ist `copy.parts === tent.parts` wahr. `structuredClone` kopiert das Zelt mit seinen inzwischen zwei Teilen in ein eigenes Array, das Gestänge kommt nur dort dazu. Den Namen hat `copy` mit einem eigenen Feld überschrieben, das Original heisst weiter `Zelt`.
:::
::::

::::exercise[Fehler finden]
Das Programm soll die Namen aller Dinge und das Pfand der ausgeliehenen Dinge ausgeben, also `[ 'Bohrmaschine', 'Zelt' ] 50`. Finde die zwei Fehler und korrigiere sie.

::code{file="examples/01-javascript/review/{lang}/names-and-deposits.mjs" run="false"}

:::solution[Lösung]
Das Programm gibt `[ undefined, undefined ]` und das ganze Objekt des Zelts aus. Die Pfeilfunktion in `map` hat geschweifte Klammern, aber kein `return`, darum liefert sie `undefined`. Richtig ist `items.map((item) => item.name)`. `reduce` fehlt der Startwert. Bei einer Liste mit einem einzigen Element gibt es dieses Element zurück, ohne den Callback aufzurufen. Bei einer leeren Liste wirft es einen `TypeError`. Mit dem Startwert, `reduce((sum, item) => sum + item.deposit, 0)`, ergibt sich 50.
:::
::::

::::exercise[Ergänzen]
Die Kette soll die Namen des Werkzeugs liefern, das da ist, alphabetisch sortiert und auch mit Namen, die mit einem Umlaut beginnen, am richtigen Platz. Ergänze die beiden Lücken.

```js
const toolsIn = items
  .filter((item) => ___)
  .map((item) => item.name)
  .toSorted((a, b) => ___)
```

:::solution[Lösung]
In die erste Lücke gehört `item.category === 'Werkzeug' && item.availableFrom === null`, denn ein Ding ist da, solange `availableFrom` `null` ist. In die zweite gehört `a.localeCompare(b, 'de-CH')`. `localeCompare` vergleicht nach den Regeln der Sprache und setzt so die Ölkanne vor die Zange. Ohne Vergleichsfunktion sortiert `toSorted` sie hinter die Zange, weil das Ö einen höheren Code hat als das Z.
:::
::::

::::exercise[Vorhersagen]
In welcher Reihenfolge erscheinen die sechs Zahlen?

::code{file="examples/01-javascript/review/{lang}/order.mjs" run="false"}

:::solution[Lösung]
Die Reihenfolge ist 1, 4, 6, 3, 5, 2. Zuerst läuft der gewöhnliche Code. Er gibt 1 aus und ruft `load` auf, das bis zum `await` läuft und 4 ausgibt, danach folgt 6. Dann holt die Ereignisschleife die Microtasks in der Reihenfolge, in der sie entstanden sind, zuerst den Callback von `then` mit 3, dann die Fortsetzung nach dem `await` mit 5. Der Timer ist ein Task und kommt erst danach an die Reihe, auch mit 0 Millisekunden.
:::
::::

::::exercise[Fehler finden]
`countItems` soll die Zahl der Dinge im Katalog liefern, hier 2. Das Programm gibt aber `undefined` aus. Finde den Fehler, der zu dieser Ausgabe führt. Finde auch einen zweiten, der sich erst zeigt, wenn der Server einen Fehler meldet.

::code{file="examples/01-javascript/review/{lang}/count-items.mjs" run="false"}

:::solution[Lösung]
`response.json()` liefert ein Promise und ohne `await` ist `items` dieses Promise statt des Arrays. Ein Promise hat kein Feld `length`, darum kommt `undefined` heraus. Mit `const items = await response.json()` gibt das Programm 2 aus. Der zweite Fehler ist die fehlende Prüfung von `response.ok`. `fetch` erfüllt sein Promise auch bei Status 404 oder 503. `response.json()` scheitert dann an einer Fehlerseite. Vor dem Lesen gehört deshalb eine Prüfung mit `if (!response.ok)` hin, die bei einem Fehler des Servers selbst einen Fehler wirft.
:::
::::

::::exercise[Begründen]
In der Übersicht fängt `loadItems` den `TypeError` von `fetch` ab und wirft stattdessen einen `LoadError` mit der Meldung «Der Server ist nicht erreichbar.» und dem ursprünglichen Fehler in `cause`. Begründe, warum die Funktion den `TypeError` nicht einfach weiterreicht.

:::solution[Lösung]
Die Meldung des `TypeError` stammt von der Laufzeitumgebung und sagt Mitgliedern nichts. In Node lautet sie etwa `fetch failed`. Der `LoadError` trägt eine Meldung, die die Übersicht direkt zeigen kann. An seiner Klasse erkennt der aufrufende Code ausserdem, dass das Laden gescheitert ist und kein Programmierfehler vorliegt. Mit `cause` geht der ursprüngliche Fehler trotzdem nicht verloren, er bleibt für die Fehlersuche erhalten.
:::
::::

## Die App nach Teil 1

Was die Aufträge von Martina Hostettler in diesem Teil ergeben haben, steht im Kursrepo im Ordner `case/01-javascript/de`. Es gibt noch keine Oberfläche, nur die Hilfsfunktionen für den Katalog, die Übersicht für die Theke und den kleinen Server. Die Tests im Ordner `tests` prüfen die Wünsche aus allen vier Kapiteln.

```bash
npm install
npm test
```

Hast du in Teil 1 nicht alles geschafft, startest du Teil 2 mit diesem Stand.
