---
title: Eine SPA von Hand
description: Eine SPA ohne Framework mit einem Zustand, einer Render-Funktion, Events und einem Router auf dem Hash bauen und sehen, wo die Handarbeit an Grenzen stösst.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler möchte verstehen, wie eine SPA funktioniert, bevor die Freiwilligen ein Werkzeug wählen.

> Als Mitglied möchte ich den Katalog im Browser durchsehen und für jedes Ding eine eigene Seite öffnen, damit ich einer Freundin einen Link auf genau dieses Ding schicken kann.

Die Akzeptanzkriterien lauten:

1. Der Katalog zeigt alle Dinge mit Name, Kategorie und Verfügbarkeit.
2. Ein Klick auf ein Ding öffnet seine Seite mit dem Pfand und dem Datum, ab dem es wieder da ist. Die Adresse ändert sich und ein Link auf diese Adresse öffnet direkt diese Seite.
3. Der Knopf «Zurück» des Browsers führt zurück zum Katalog.
4. Während des Ladens und bei einem Fehler des Servers erscheint eine verständliche Meldung.
:::

:::goals
Nach diesem Kapitel kannst du

- eine Oberfläche aus einem Zustand und einer Render-Funktion aufbauen,
- Events so behandeln, dass sie den Zustand ändern und neu zeichnen,
- Text sicher in HTML einsetzen,
- mit dem Hash der Adresse einen Router bauen, der Links und den Knopf «Zurück» unterstützt,
- erklären, wo das Aktualisieren der Seite von Hand an Grenzen stösst.

Du brauchst dafür DOM und Events aus der [JS-Werkstatt](../../js/dom-and-events/) und das Laden mit `fetch` aus dem Kapitel [Asynchrones JavaScript](../../javascript/async/).
:::

## Ein Zustand für die ganze App

Alles, was die Seite zeigt, steht in einem Objekt, dem Zustand. Eine Funktion `render` liest den Zustand und baut daraus die Seite. Passiert etwas, etwa ein Klick, eine Eingabe oder eine Antwort des Servers, ändert der Code nur den Zustand und ruft `render` wieder auf. Nach demselben Muster arbeitet Vue, nur ruft dort das Framework `render` selbst auf.

::code{file="examples/02-spa/spa-by-hand/{lang}/state.html"}

Der Klick auf den Knopf ändert nur `state.reservations`, danach zeichnet `render` die Seite neu. Den Listener hängt der Code an den Container `#app` und nicht an den Knopf. `render` ersetzt den Knopf bei jedem Zeichnen durch einen neuen. Ein Listener am alten Knopf wäre damit verloren. Ein Klick steigt im DOM bis zum Container hoch und dort sagt das Attribut `data-action`, was zu tun ist. Dieses Muster heisst Event-Delegation, die Einheit [J8 DOM und Events](../../js/dom-and-events/) zeigt es genauer.

![Der Kreislauf einer SPA ohne Framework. Vier Karten bilden einen Kreislauf. Der Zustand ist ein Objekt mit status, items und route. Die Funktion render liest den Zustand und schreibt daraus die Seite. Auf der Seite lösen Klicks, Eingaben und hashchange Events aus. Die Handler der Events ändern den Zustand und der Kreislauf beginnt von vorn. Die Handler ändern die Seite nie direkt.](../../../assets/figures/de/p2c2-render-loop.svg)

Was die Seite zeigt, hängt nur vom Zustand ab. Willst du wissen, warum etwas auf der Seite steht, schaust du deshalb in den Zustand und musst nicht nachverfolgen, welcher Handler wann welches Element geändert hat.

## Die Render-Funktion

Die Render-Funktion baut HTML als Text mit Template Literals und setzt ihn mit `innerHTML` ein. Für eine Liste wandelt `map` jedes Ding in einen Eintrag um und `join('')` fügt die Einträge zusammen.

::code{file="examples/02-spa/spa-by-hand/{lang}/render.html"}

Das dritte Ding hat einen Namen, der wie HTML aussieht. `innerHTML` würde daraus ein Bild machen, das nicht lädt. Dadurch würde der Code im Attribut `onerror` laufen. Kommt ein solcher Name in böser Absicht in die Daten, läuft der eingeschleuste Code im Browser aller Mitglieder, die den Katalog öffnen. Diesen Angriff nennt man Cross-Site Scripting, kurz XSS.

Darum geht jeder Text, der aus Daten stammt, durch `escapeHtml`. Die Funktion ersetzt die Zeichen, die in HTML eine Bedeutung haben, durch Entitäten, die der Browser nur als Zeichen anzeigt. So wird `<` zu `&lt;`, `>` zu `&gt;`, `"` zu `&quot;` und `&` zu `&amp;`. Das `&` ersetzt sie zuerst, sonst würde sie das eben eingesetzte `&lt;` in `&amp;lt;` verwandeln. Die Ausgabe zeigt, dass kein Bild entstanden ist, denn aus `<img` wurde `&lt;img` und der Browser zeigt die spitze Klammer als Zeichen an, statt ein Element zu beginnen. Feste Texte wie «Verfügbar» schreibt der Code selbst, sie brauchen das nicht.

## Ein Router mit dem Hash

Eine SPA zeigt verschiedene Ansichten unter verschiedenen Adressen. Der Router ordnet jeder Adresse ihre Ansicht zu. Am einfachsten geht das mit dem Hash, dem Teil der Adresse nach dem Zeichen `#`. Ein Router, der mit dem Hash arbeitet, läuft im Hash-Modus. Ändert sich nur der Hash, lädt der Browser keine neue Seite. Er trägt die neue Adresse in den Verlauf ein und löst das Event `hashchange` aus.

::code{file="examples/02-spa/spa-by-hand/{lang}/router.html"}

Die Funktion `parseRoute` übersetzt den Hash in eine Route, ein Objekt mit einem Namen und, wenn nötig, der Nummer des Dings. So muss `render` keine Adressen zerlegen und wählt die Ansicht nur nach `route.name`. Der reguläre Ausdruck erkennt Adressen wie `#/items/6` und liefert die Nummer als Text. Sie geht durch `Number`, weil die ids im Katalog Zahlen sind und `===` die Zahl 6 und den Text «6» für verschieden hält. Die Links sind gewöhnliche Links auf einen Hash, `<a href="#/items/6">`, deshalb funktioniert der Knopf «Zurück» ohne eigenen Code. Ein Klick ändert die Adresse und `hashchange` ruft `render` auf.

Den Hash schickt der Browser nie an den Server. Für den Server gibt es nur eine Seite, egal welches Ding gerade angezeigt wird. Darum funktioniert ein Link wie `http://localhost:3000/#/items/6` auch als erste Adresse, die jemand öffnet. Schönere Adressen ohne `#` sind mit der History API möglich, die Teil 6 mit Vue Router verwendet.

## Die SPA mit Daten

Im Übungsprojekt kommen die Teile zusammen. Die Funktion `start` legt den Zustand an, zeichnet eine Lademeldung, lädt den Katalog mit `loadItems` aus Teil 1 und zeichnet danach den Katalog oder eine Fehlermeldung.

::code{file="exercises/02-spa/spa-by-hand/{lang}/app/app.js"}

Der Zustand hält neben den Dingen auch `status` und `error` aus dem Kapitel [Asynchrones JavaScript](../../javascript/async/) und die aktuelle Route. `render` entscheidet nur anhand dieses Objekts, was erscheint. Die Funktionen, die das HTML bauen, stehen im Modul `render.js` und kennen weder den Zustand noch das DOM. Sie bekommen Daten und liefern Text, das macht sie leicht zu testen.

## Die SPA im Browser

Die SPA besteht aus ES-Modulen. Der Browser lädt Module nur über HTTP. Darum liefert der kleine Server aus Teil 1 jetzt auch die Dateien der App aus. Unter `http://localhost:3000/` kommt die Seite aus dem Ordner `app`, unter `/items` wie bisher der Katalog. Seite und Daten kommen damit von derselben Origin, denn Protokoll, Host und Port stimmen überein. Das erspart die Hürden mit CORS, die Teil 7 erklärt.

```bash
npm run server
```

Öffne danach `http://localhost:3000/` und in den Entwicklertools des Browsers den Bereich «Netzwerk». Beim Laden erscheinen die Seite, die Module und die Anfrage an `/items`. Ein Klick auf ein Ding löst keine einzige Anfrage aus, wie in der Abbildung aus dem Kapitel [Webseiten und Webapps](../web-pages-and-web-apps/).

## Die Grenzen der Handarbeit

Der Kreislauf aus Zustand und `render` ist einfach, solange `render` alles neu zeichnen darf. Bei Eingabefeldern geht das schief.

::code{file="examples/02-spa/spa-by-hand/{lang}/focus.html"}

Nach dem ersten Buchstaben zeichnet `render` alles neu, auch das Suchfeld. Das Feld, in das jemand tippt, verschwindet und wird durch ein neues ersetzt, das den Fokus nicht hat. Wer weitertippt, tippt ins Leere. Wächst die App, musst du von Hand vier Dinge im Blick behalten:

1. Jedes Feld, das seinen Fokus, seine Markierung oder seine Scrollposition behalten soll, darf `render` nicht ersetzen. Die Render-Funktion muss wissen, welche Teile sie neu zeichnen darf.
2. Jeder Text aus Daten muss durch `escapeHtml`, auch im Wert von Attributen wie `value`. Ein vergessener Aufruf ist eine Lücke für XSS.
3. Bei vielen Einträgen kostet es Zeit, alles bei jeder Änderung neu aufzubauen.
4. Mit jeder Funktion wächst der Code, der festhält, welche Teile der Seite von welchen Teilen des Zustands abhängen.

Ein Framework wie Vue nimmt dir diese Arbeit ab. Wie es dabei vorgeht, zeigt Teil 3.

## Im Code

Lies das Beispiel zum Router noch einmal und sag voraus, was die Seite bei den Adressen in den Fragen zeigt, bevor du es ausprobierst.

::code{file="examples/02-spa/spa-by-hand/{lang}/router.html"}

1. Was erscheint, wenn du am Schluss statt des Klicks `location.hash = '#/items/99'` schreibst? Und bei `'#/items/beamer'`?
2. Ergänze im Katalog einen Link auf `#/about` und fang die Route in `parseRoute` ab, sodass eine kurze Seite über den Verein erscheint.
3. Was passiert, wenn du in `parseRoute` das `Number(...)` weglässt? Warum?
4. Klick in der Seite unter dem Code auf «Zum Katalog» und danach auf «Bohrmaschine». Welche Zeilen kommen in der Ausgabe dazu?

:::solution[Antworten]
1. Bei `'#/items/99'` meldet die Ausgabe `item Dieses Ding gibt es nicht.`, denn die Adresse passt zum regulären Ausdruck, aber kein Ding hat die Nummer 99. Bei `'#/items/beamer'` steht `notFound Diese Seite gibt es nicht.` da, weil der Ausdruck nach `#/items/` nur Ziffern annimmt.
2. `parseRoute` bekommt vor dem letzten `return` die Zeile `if (hash === '#/about') return { name: 'about' }`. `render` bekommt einen Zweig `else if (route.name === 'about')`, der Überschrift und Text setzt. Den Link hängst du im Katalog an die Liste an, etwa mit `+ ' <a href="#/about">Über den Verein</a>'`.
3. Dann ist `route.id` der Text `'6'`. Für kein Ding ist `entry.id === route.id` wahr, weil `===` auch den Typ vergleicht. Nach dem Klick erscheint darum `item Dieses Ding gibt es nicht.`
4. Zuerst `catalog Bohrmaschine` und danach `item Bohrmaschine`. Jeder Klick ändert den Hash, `hashchange` ruft `render` auf und `render` gibt den Namen der Route und den Text des ersten Elements der Ansicht aus.
:::

## Aufgaben

In den Aufgaben baust du die SPA aus dem Auftrag im Projekt `exercises/02-spa/spa-by-hand/de` des Kursrepos. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

Mit `npm run server` und der Adresse `http://localhost:3000/` siehst du die App im Browser. Die Tests prüfen die Funktionen und die App ohne Server, mit einem nachgebauten `fetch`.

::::exercise[Einstieg]
Schreib in `app/render.js` die Funktion `renderList(items)`. Sie liefert eine Liste `<ul class="catalog">` mit einem Eintrag pro Ding. Jeder Eintrag enthält einen Link mit dem Namen des Dings, der auf seine Seite zeigt, etwa `#/items/6`, dazu die Kategorie und «Verfügbar» oder «Ausgeliehen». Namen und Kategorien gehen durch `escapeHtml` aus `app/html.js`.

:::solution[Lösung]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/render.js" lines="1-19"}

`map` macht aus jedem Ding einen Eintrag. `join('')` fügt die Einträge ohne Trennzeichen zusammen, denn ein Array in einem Template Literal würde mit Kommas dazwischen erscheinen. Die Verfügbarkeit steckt in einer eigenen kleinen Funktion, weil die Seite eines Dings sie im nächsten Schritt auch braucht. Ohne `escapeHtml` schlägt der letzte Test fehl, der Name mit `<b>` würde fett statt als Text erscheinen.
:::
::::

::::exercise[Vertiefung]
Schreib in `app/router.js` die Funktion `parseRoute(hash)`. Sie liefert `{ name: 'catalog' }` für eine leere Adresse und für `#/`, `{ name: 'item', id: 6 }` für `#/items/6` und `{ name: 'notFound' }` für alles andere. Schreib danach `renderDetail(item)` für die Seite eines Dings. Sie zeigt den Namen als Überschrift, die Kategorie, das Pfand, die Verfügbarkeit oder das Datum, ab dem es wieder da ist. Dazu kommt ein Link zurück zum Katalog.

:::solution[Lösung]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/router.js"}

::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/render.js" lines="21-31"}

Der reguläre Ausdruck verlangt nach `#/items/` nur Ziffern, `#/items/sechs` landet deshalb bei `notFound`. Für Pfand und Datum verwendet `renderDetail` die Funktionen aus `app/format.js`, das Datum in UTC wie in der Einheit [J10 Zahlen und Daten formatieren](../../js/formatting/). Die App selbst musst du nicht ändern, `render` in `app.js` ruft die Funktionen schon auf. Der letzte Test öffnet die App direkt mit der Adresse des Beamers.
:::
::::

::::exercise[Knobelei]
Ergänze über dem Katalog ein Suchfeld mit der id `search`. Beim Tippen zeigt die Liste nur Dinge, deren Name den Suchtext enthält, ohne Rücksicht auf Gross- und Kleinschreibung. Das Suchfeld soll dabei seinen Fokus und seinen Text behalten.

:::solution[Lösung]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/app.js" lines="10-40"}

Beim Tippen zeichnet die App nur die Liste neu. Für den Katalog setzt `render` das Suchfeld und einen leeren Container `#results` in die Seite. Der Listener für `input` ruft danach nur `renderResults` auf, das allein den Container füllt. Das Suchfeld bleibt so dasselbe Element und behält Fokus und Text. Der Suchtext steht trotzdem im Zustand, damit er nach einem Besuch auf der Seite eines Dings wieder im Feld steht. Welche Teile neu entstehen dürfen, entscheidet ab Teil 3 Vue für dich.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Ein Listener hängt an einem Knopf, den `render` später ersetzt. Danach reagiert der Listener nicht mehr. | Mit Event-Delegation arbeiten und den Listener an einen Container hängen, den `render` nicht ersetzt. |
| Ein Handler ändert die Seite direkt und beim nächsten `render` ist die Änderung weg. | Im Handler nur den Zustand ändern und danach `render` aufrufen. |
| Text aus Daten landet ohne `escapeHtml` in `innerHTML`. | Jeden Text aus Daten durch `escapeHtml` schicken, auch in Attributen. |
| `route.id === item.id` ist nie wahr, weil die Nummer aus der Adresse ein Text ist. | Die Nummer mit `Number(...)` umwandeln. |
| Ein Link ohne `#` lädt die ganze Seite neu. | Für Ansichten der SPA Links auf einen Hash schreiben, `href="#/items/6"`. |
| Die Seite bleibt leer, weil sie direkt als Datei geöffnet wurde. | Die App über den Server öffnen, `http://localhost:3000/`. |
| Ein KI-Assistent schreibt `onclick="reserve()"` in das HTML der Render-Funktion. | Die Funktion ist in einem Modul nicht global und wird nicht gefunden. Event-Delegation verwenden. |

## Selbstcheck

::::selfcheck
1. Was macht ein Event-Handler in einer SPA nach dem Muster dieses Kapitels und was nicht?
2. Warum hängt der Listener für die Knöpfe am Container und nicht an den Knöpfen?
3. Was passiert beim Klick auf `<a href="#/items/6">` und warum lädt der Browser keine neue Seite?
4. Warum verliert das Suchfeld im Beispiel den Fokus und was hilft?

:::solution[Antworten]
1. Er ändert den Zustand und ruft `render` auf. Die Seite ändert er nicht direkt.
2. `render` ersetzt die Knöpfe bei jedem Zeichnen. Ein Listener an einem alten Knopf würde an einem Element hängen, das nicht mehr auf der Seite ist. Der Container bleibt und der Klick steigt zu ihm hoch.
3. Der Hash der Adresse ändert sich, der Browser trägt die Adresse in den Verlauf ein und löst `hashchange` aus. Eine Änderung nur am Hash lädt keine neue Seite. Den Hash schickt der Browser nicht an den Server.
4. `render` ersetzt das ganze HTML, also auch das Suchfeld. Das neue Feld hat den Fokus nicht. Hilfe bringt, nur die Liste neu zu zeichnen und das Feld stehen zu lassen.
:::
::::

:::assignment
Martina Hostettler zeigt die erste Version einem Freiwilligen, der als Informatiker arbeitet. Er fragt, wie die vielen einzelnen Dateien veröffentlicht werden sollen und ob du den Browser bei jeder Änderung von Hand neu lädst.
:::
