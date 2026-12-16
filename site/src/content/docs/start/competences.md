---
title: Kompetenzraster für Teil 0
description: Was du nach Teil 0 kannst und wie du es selbst prüfst, dazu Repetitionsaufgaben zu den Grundlagen von JavaScript und zum Einrichten.
sidebar:
  label: Kompetenzraster
  order: 4
---

Mit diesem Raster schätzt du ein, ob du für Teil 1 bereit bist. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Fällt sie dir leicht, hast du das Ziel erreicht. Wenn nicht, führt dich der Link in der letzten Spalte zur passenden Stelle.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| erklären, wie ein Kapitel aufgebaut ist und wo ich Aufgaben, Tests und Lösungen finde | Zähle die Teile eines Kapitels in der richtigen Reihenfolge auf. | [Kursüberblick](../overview/#so-arbeitest-du) |
| beschreiben, was die App für die Mitglieder von Lorraine Commons leisten soll | Formuliere eine User Story nach dem Muster «Als Mitglied möchte ich …, damit …». | [Kursüberblick](../overview/#lorraine-commons) |
| KI-Werkzeuge so einsetzen, dass ich dabei lerne | Schreib eine Anfrage, die einen Hinweis statt einer Lösung verlangt. Erkläre ausserdem, wie du im Screencast deines Projekts zeigst, dass du deinen Code verstehst. | [Kursüberblick](../overview/#lernen-mit-ki) |
| Node.js, npm, Git und einen Editor für Vue einrichten | Gib im Terminal die Versionen von Node.js, npm und Git aus. | [Einrichten](../setup/) |
| ein Übungsprojekt installieren, testen und starten | Führe im Setup-Projekt `npm install`, `npm test` und `npm run dev` aus und öffne die App im Browser. | [Einrichten](../setup/#das-setup-projekt) |
| die Meldung eines fehlgeschlagenen Tests lesen | Ändere im Setup-Projekt den Namen in `App.vue` und erkläre, was die Meldung des Tests sagt. | [Einrichten](../setup/#aufgaben-und-tests) |
| in der Konsole der DevTools JavaScript ausführen und Fehlermeldungen lesen | Öffne die Konsole auf dieser Seite und gib `typeof null` ein. | [Einrichten](../setup/#die-devtools-des-browsers) |
| die Ausgabe von kurzem JavaScript-Code vorhersagen | Löse den Einstiegstest und arbeite die Einheiten durch, die er dir nennt. | [Einstiegstest](../entry-test/) |
| Werte, Funktionen, Objekte und Arrays in JavaScript sicher einsetzen | Löse die Aufgabe «Knobelei» der Einheit [J3 Funktionen und Gültigkeitsbereich](../../js/functions/) ohne Hilfe. | [JS-Werkstatt](../../js/) |

Für Teil 1 brauchst du vor allem die Grundlagen aus dem Einstiegstest und eine Einrichtung, die läuft. Was dir in der JS-Werkstatt noch fehlt, kannst du auch unterwegs auffrischen, die Kapitel verweisen auf die passenden Einheiten.

## Repetitionsaufgaben

Diese Aufgaben wiederholen die Grundlagen von JavaScript aus der JS-Werkstatt und das Einrichten. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Vorhersagen]
Der Theken-Helfer soll für zwei Tage die Öffnungszeiten ausgeben. Was gibt das Programm aus?

::code{file="examples/js/review/{lang}/fall-through.mjs" run="false"}

:::solution[Lösung]
Das Programm gibt drei Zeilen aus, `Mittwoch 17 bis 19 Uhr`, `Mittwoch 10 bis 13 Uhr` und `Freitag geschlossen`. Im Fall `'Mittwoch'` fehlt das `break`, darum läuft der Code in den Fall `'Samstag'` hinein und erst dort bis zum `break`. Für den Freitag passt kein Fall und `default` greift. Mit einem `break` nach der ersten Ausgabe nennt der Mittwoch nur seine eigenen Öffnungszeiten.
:::
::::

::::exercise[Vorhersagen]
`makeShelf` gibt ein Objekt mit zwei Funktionen zurück, die sich ein Array teilen. Was gibt das Programm aus?

::code{file="examples/js/review/{lang}/shelf.mjs" run="false"}

:::solution[Lösung]
Die Ausgabe ist `3 Zelt, Leiter, Beamer` und danach `1`. `add` und `list` sind Closures, die sich das Array `names` aus ihrem Aufruf von `makeShelf` merken. `list` gibt einen Verweis auf dieses Array zurück und keine Kopie, darum landet die Leiter über `list.push` im selben Array. Der dritte Aufruf von `add` zählt deshalb drei Namen. `other` entsteht in einem zweiten Aufruf von `makeShelf` und hat ein eigenes, leeres Array.
:::
::::

::::exercise[Vorhersagen]
Eine Reservationsanfrage geht als JSON an den Server. Was gibt das Programm aus?

::code{file="examples/js/review/{lang}/json.mjs" run="false"}

:::solution[Lösung]
Die erste Zeile ist `{"itemId":6,"from":"2026-11-07T00:00:00.000Z","days":null}`, die zweite `3 string`. `JSON.stringify` schreibt das Datum als Text im Format ISO 8601, denn JSON hat keinen Typ für Datumswerte. Das Feld `note` lässt es weg, weil JSON `undefined` nicht kennt. Aus `NaN` macht es `null`. Nach `JSON.parse` hat das Objekt darum drei Schlüssel. `from` ist ein String.
:::
::::

::::exercise[Fehler finden]
Das Programm soll die Tage aus zwei Formularfeldern zusammenzählen und 6 ausgeben. Es gibt aber `001` aus. Finde die zwei Fehler und korrigiere sie.

::code{file="examples/js/review/{lang}/form-fields.mjs" run="false"}

:::solution[Lösung]
`for...in` liefert bei einem Array die Stellen als Text, also `'0'` und `'1'`. Die Werte liefert es nicht. Für Arrays gehört `for...of` hin. Der zweite Fehler steckt in `+=`. Formularfelder liefern Strings und `+` hängt einen String an, statt zu rechnen. Aus `0 + '0' + '1'` wird so `'001'`. Mit `for (const field of fields)` und `total += Number(field)` gibt das Programm 6 aus.
:::
::::

::::exercise[Fehler finden]
Nach `desk.lend()` sollen noch 5 Dinge da sein. Das Programm gibt aber `TypeError` aus. Finde den Fehler und korrigiere ihn.

::code{file="examples/js/review/{lang}/arrow-method.mjs" run="false"}

:::solution[Lösung]
`lend` ist als Pfeilfunktion geschrieben. Pfeilfunktionen haben kein eigenes `this`, sie nehmen das `this` der Umgebung, in der sie stehen. Ausserhalb jeder Funktion ist `this` in einem Modul `undefined` und `this.inStock` wirft deshalb einen `TypeError`. In der Kurzform `lend() { this.inStock -= 1 }` zeigt `this` beim Aufruf `desk.lend()` auf `desk` und das Programm gibt 5 aus.
:::
::::

::::exercise[Ergänzen]
Ein einziger Listener auf der Liste soll alle Knöpfe «Reservieren» bedienen. Jeder Knopf trägt die `id` seines Dings im Attribut `data-id`. Ergänze die beiden Lücken.

```js
list.addEventListener('click', (event) => {
  const button = event.target.___('button')
  if (button === null) return
  const id = ___(button.dataset.id)
  const item = items.find((item) => item.id === id)
  console.log('Reserviert:', item.name)
})
```

:::solution[Lösung]
In die erste Lücke gehört `closest`. Es sucht vom angeklickten Element aus nach oben den nächsten Knopf und liefert `null`, wenn jemand in der Liste neben einen Knopf klickt. In die zweite Lücke gehört `Number`, denn Werte aus `dataset` sind Text und `===` hält den Text `'6'` nie für gleich wie die Zahl 6.
:::
::::

::::exercise[Begründen]
`checkRequest` aus der Einheit [J7 Fehler behandeln](../../js/errors/) wirft bei einer verletzten Regel einen Fehler mit dem Grund. Begründe, warum das besser ist, als `false` zurückzugeben.

:::solution[Lösung]
Ein Fehler trägt den Grund in `message` mit, etwa dass die Ausleihe zu lange dauert. Mit `false` erfährt die aufrufende Stelle nur, dass etwas nicht stimmt, aber nicht, was. `throw` beendet ausserdem die Prüfung sofort, die übrigen Regeln laufen nicht mehr. Vor allem kann niemand einen Fehler übersehen, denn fängt ihn kein `catch` ab, bricht das Programm ab. Ein vergessenes `false` läuft dagegen still weiter.
:::
::::

::::exercise[Begründen]
Ein Kollege schlägt vor, die Aufgaben direkt im Ordner `exercises/01-javascript/modules/de` des Kursrepos zu lösen, das spare das Kopieren. Begründe, warum du stattdessen eine Kopie neben dem Kursrepo anlegst.

:::solution[Lösung]
In der Kopie bleibt das Kursrepo unverändert. `git pull` holt dann Korrekturen des Kurses, ohne mit deinen Änderungen in Konflikt zu geraten. Das Original bleibt für einen neuen Anfang erhalten. Arbeitest du im Kursrepo selbst, zählt Git deine Lösungen als Änderungen. Ein `git pull` bricht dann ab, sobald eine Korrektur des Kurses eine Datei betrifft, die du geändert hast.
:::
::::
