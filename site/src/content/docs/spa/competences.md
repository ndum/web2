---
title: Kompetenzraster für Teil 2
description: Was du nach Teil 2 kannst und wie du es selbst prüfst, dazu der Stand der App nach Teil 2.
sidebar:
  label: Kompetenzraster
  order: 4
---

Mit diesem Raster schätzt du ein, ob du für Teil 3 bereit bist. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Fällt sie dir leicht, hast du das Ziel erreicht. Wenn nicht, führt dich der Link in der letzten Spalte zur passenden Stelle.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| erklären, wie eine mehrseitige Website und eine SPA Seiten laden | Zeichne die Anfragen beider Bauweisen für drei Klicks auf. | [Webseiten und Webapps](../web-pages-and-web-apps/) |
| serverseitiges Rendern und statisch erzeugte Seiten einordnen | Erkläre, wann die Seiten dieser Kurs-Site entstehen. | [Webseiten und Webapps](../web-pages-and-web-apps/#seiten-auf-dem-server-und-im-voraus) |
| die Kosten einer SPA nennen und eine Entscheidung begründen | Begründe in drei Sätzen, ob die Seite eines Sportvereins eine SPA sein soll. | [Webseiten und Webapps](../web-pages-and-web-apps/#die-kosten-einer-spa) |
| eine Oberfläche aus Zustand und Render-Funktion aufbauen | Baue einen Zähler, dessen Knopf nur den Zustand ändert. | [Eine SPA von Hand](../spa-by-hand/) |
| Text sicher in HTML einsetzen | Erkläre, was ohne `escapeHtml` mit einem Namen wie `<b>Zelt</b>` passiert. | [Eine SPA von Hand](../spa-by-hand/#die-render-funktion) |
| einen Router mit dem Hash bauen | Ergänze eine Route `#/about` mit einer eigenen Ansicht. | [Eine SPA von Hand](../spa-by-hand/#ein-router-mit-dem-hash) |
| erklären, wo das Aktualisieren von Hand an Grenzen stösst | Erkläre, warum das Suchfeld im Beispiel den Fokus verliert. | [Eine SPA von Hand](../spa-by-hand/#die-grenzen-der-handarbeit) |
| ein Projekt mit Vite starten, bauen und prüfen | Baue die App, nenne die Dateien in `dist` und starte die Vorschau. | [Werkzeuge](../tools/#build-und-dist) |
| Anfragen mit einem Proxy weiterleiten und Adressen in Umgebungsvariablen auslagern | Ändere die Adresse des Katalogs mit einer Datei `.env.local`, ohne den Code zu ändern. | [Werkzeuge](../tools/#umgebungsvariablen) |
| den Basispfad für einen Unterordner setzen | Erkläre, warum die gebaute App auf GitHub Pages ohne `base` leer bleibt. | [Werkzeuge](../tools/#der-basispfad) |
| Anfragen im Netzwerk-Panel untersuchen | Zeig mit der Drosselung die Lademeldung des Katalogs. | [Werkzeuge](../tools/#das-netzwerk-panel) |

Für Teil 3 brauchst du vor allem den Gedanken von Zustand und Render-Funktion und ein Projekt mit Vite, das läuft.

## Repetitionsaufgaben

Diese Aufgaben wiederholen Teil 2. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Vorhersagen]
Was gibt das Programm aus? Schreib die fünf Zeilen auf.

::code{file="examples/02-spa/review/{lang}/routes.mjs" run="false"}

:::solution[Lösung]
```text
"" {"name":"catalog"}
"#/items/6" {"name":"item","id":6}
"#/items/06" {"name":"item","id":6}
"#/items/6/" {"name":"notFound"}
"#/about" {"name":"notFound"}
```

Der reguläre Ausdruck verlangt nach `#/items/` bis zum Ende nur Ziffern. Darum passt `#/items/06` und `Number('06')` ergibt 6. Beim Schrägstrich am Ende scheitert das `$`. Die Adresse `#/about` kennt der Router nicht.
:::
::::

::::exercise[Vorhersagen]
Was gibt das Programm aus? Und was zeigt der Browser, wenn die erste Ausgabe mit `innerHTML` in einen Absatz kommt?

::code{file="examples/02-spa/review/{lang}/escape.mjs" run="false"}

:::solution[Lösung]
```text
&lt;b&gt;Zelt&lt;/b&gt; &amp; Heringe
<li title="Pfand &quot;50&quot;">
```

Im Absatz steht danach `<b>Zelt</b> & Heringe` als gewöhnlicher Text und nichts ist fett. Der Browser zeigt jede Entität als ihr Zeichen an, statt daraus ein Element zu machen. In der zweiten Zeile schützt `&quot;` das Attribut, denn ein gewöhnliches `"` würde den Wert von `title` vorzeitig beenden.
:::
::::

::::exercise[Ergänzen]
Die Freiwilligen an der Theke zählen zurückgebrachte Dinge. Ergänze den Listener, sodass «Zurückgebracht» die Zahl um eins erhöht und «Zurücksetzen» sie auf 0 setzt. Der Listener ändert die Seite nicht direkt.

```js
const state = { returned: 0 }

function render() {
  document.querySelector('#app').innerHTML = `
    <p>${state.returned} Dinge zurückgebracht</p>
    <button type="button" data-action="add">Zurückgebracht</button>
    <button type="button" data-action="reset">Zurücksetzen</button>`
}

document.querySelector('#app').addEventListener('click', (event) => {
  // ___
})

render()
```

:::solution[Lösung]
::code{file="examples/02-spa/review/{lang}/returns.html" run="false"}

Der Listener liest aus `data-action`, welcher Knopf geklickt wurde, ändert nur `state.returned` und zeichnet danach die Seite neu. Er hängt am Container `#app`, weil `render` die Knöpfe bei jedem Zeichnen ersetzt. Nach zwei Klicks auf «Zurückgebracht» steht «2 Dinge zurückgebracht» da, nach «Zurücksetzen» wieder «0 Dinge zurückgebracht».
:::
::::

::::exercise[Fehler finden]
Nach drei Klicks auf «Favorit» zeigt die Seite «Favoriten 2». Finde die beiden Fehler und korrigiere sie.

::code{file="examples/02-spa/review/{lang}/favorites-bug.html" run="false"}

:::solution[Lösung]
1. Der Listener hängt am Knopf. Das zweite `render` ersetzt den Knopf durch einen neuen ohne Listener, darum zählt der dritte Klick nicht mehr. Der Listener gehört an den Container `#app`, den `render` nie ersetzt.
2. Der Handler ändert den Absatz direkt. Hängt später ein zweiter Teil der Seite von `favorites` ab, etwa eine Zahl im Kopf, bleibt dieser Teil stehen. Der Handler ändert darum nur den Zustand und ruft `render` auf, dann zeigt jede Stelle denselben Stand.

::code{file="examples/02-spa/review/{lang}/favorites-fixed.html" run="false"}

Mit beiden Korrekturen zeigt die Seite nach drei Klicks «Favoriten 3».
:::
::::

::::exercise[Fehler finden]
Die App soll die Adresse des Katalogs aus einer Umgebungsvariable lesen, doch im Browser erscheint statt des Katalogs eine Fehlermeldung. In `.env.local` steht:

```text
CATALOG_URL=/items?delay=3000
```

In `src/app.js` steht:

```js
state.items = await loadItems(process.env.CATALOG_URL ?? '/items')
```

Finde die zwei Fehler.

:::solution[Lösung]
1. Im Browser gibt es kein `process`. Der Zugriff scheitert mit einem `ReferenceError` und die App zeigt dessen Meldung. Vite stellt die Variablen unter `import.meta.env` bereit.
2. Nur Variablen, deren Name mit `VITE_` beginnt, kommen im Code im Browser an. Die Variable heisst darum in `.env.local` und im Code `VITE_CATALOG_URL`.

```js
state.items = await loadItems(import.meta.env.VITE_CATALOG_URL ?? '/items')
```
:::
::::

::::exercise[Ergänzen]
Ergänze `vite.config.js` so, dass Anfragen an `/items` beim kleinen Server auf Port 3000 landen und der Build den Basispfad `/lorraine-commons/` bekommt, während `npm run dev` unter `/` läuft.

```js
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  base: ___,
  server: {
    ___: {
      '/items': ___,
    },
  },
}))
```

:::solution[Lösung]
::code{file="exercises/02-spa/vite/solution/{lang}/vite.config.js"}

`base` hängt vom Modus ab und `production` gilt für den Build und für `npm run preview`. Die Regel unter `server.proxy` leitet `/items` an den kleinen Server weiter, so kommen App und Katalog für den Browser von derselben Origin.
:::
::::

::::exercise[Begründen]
Ein Freiwilliger schlägt vor, die SPA aus diesem Teil mit Adressen ohne `#` wie `/items/6` zu bauen und die Dateien auf einen einfachen Webserver zu legen, der nur Dateien ausliefert. Begründe, warum die Adressen mit `#` dort funktionieren und was bei `/items/6` passieren würde.

:::solution[Lösung]
Zum Beispiel so.

> Den Hash schickt der Browser nie an den Server. Bei einer Adresse wie `/#/items/6` fragt er nur nach der Seite `/`, der Server liefert `index.html` aus und das JavaScript zeigt danach den Beamer. Bei `/items/6` fragt der Browser beim Öffnen oder Neuladen den Server nach `/items/6`. Diese Datei gibt es nicht und ein Server, der nur Dateien ausliefert, antwortet mit dem Status 404. Adressen ohne `#` brauchen darum einen Server, der für jede Adresse der App `index.html` schickt.
:::
::::

::::exercise[Begründen]
Der Quartierverein möchte seine Website mit Anlässen, Öffnungszeiten und Kontakt neu bauen und fragt, ob eine SPA wie der Katalog von Lorraine Commons passt. Begründe deine Empfehlung in drei Sätzen.

:::solution[Lösung]
Zum Beispiel so.

> Für eure Website passt eine statisch erzeugte Website besser als eine SPA. Wer sie besucht, liest vor allem und arbeitet nicht mit Daten wie im Katalog von Lorraine Commons. Fertige HTML-Seiten laden schneller und funktionieren ohne JavaScript, Suchmaschinen finden die Anlässe darin zuverlässig.
:::
::::

## Die App nach Teil 2

Was die Aufträge von Martina Hostettler in diesem Teil ergeben haben, steht im Kursrepo im Ordner `case/02-spa/de`. Die App zeigt den Katalog mit einer Suche und für jedes Ding eine eigene Seite, gebaut mit Vite und ohne Framework. Die Tests im Ordner `tests` prüfen die Wünsche aus den Kapiteln [«Eine SPA von Hand»](../spa-by-hand/) und [«Werkzeuge»](../tools/).

```bash
npm install
npm test
```

Hast du in Teil 2 nicht alles geschafft, startest du Teil 3 mit diesem Stand.
