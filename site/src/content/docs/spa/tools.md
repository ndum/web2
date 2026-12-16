---
title: Werkzeuge
description: Vite als Server für die Entwicklung und als Bundler, Hot Module Replacement, ein Proxy für die Daten, Umgebungsvariablen, Build, dist und preview, der Basispfad und das Netzwerk-Panel.
sidebar:
  order: 3
---

:::assignment
Aus den beiden Fragen des Freiwilligen hat Martina Hostettler einen Auftrag gemacht.

> Als Freiwilliger, der die App weiterentwickelt, möchte ich Änderungen sofort im Browser sehen und die App mit einem Befehl für die Veröffentlichung bauen, damit die Arbeit an der App schneller geht.

Die Akzeptanzkriterien lauten:

1. `npm run dev` startet die App. Änderungen erscheinen, ohne dass jemand den Browser neu lädt.
2. Der Katalog kommt weiterhin vom Server des Vereins und seine Adresse steht nicht fest im Code.
3. `npm run build` erzeugt einen Ordner `dist`, den `npm run preview` ausliefert.
4. Die gebaute App funktioniert auch in einem Unterordner, wie ihn GitHub Pages verwendet.
:::

:::goals
Nach diesem Kapitel kannst du

- eine SPA in ein Projekt mit Vite verschieben und mit `npm run dev` starten,
- erklären, was der Entwicklungsserver und Hot Module Replacement tun,
- Anfragen mit einem Proxy weiterleiten und Adressen in Umgebungsvariablen auslagern,
- eine App bauen, den Ordner `dist` mit `npm run preview` prüfen und den Basispfad für einen Unterordner setzen,
- Anfragen im Netzwerk-Panel der Entwicklertools des Browsers untersuchen.
:::

## Vite einrichten

Vite ist ein Werkzeug für Webprojekte. Während der Entwicklung liefert es die App als Server aus, für die Veröffentlichung fasst es sie zu wenigen Dateien zusammen. Ein neues Projekt legst du mit `npm create vite@latest` an und wählst die Vorlage für JavaScript ohne Framework. Die SPA aus dem [letzten Kapitel](../spa-by-hand/) lässt sich auch von Hand umziehen, so ist das Übungsprojekt entstanden.

::code{file="exercises/02-spa/vite/{lang}/index.html"}

Die Seite `index.html` liegt jetzt im Hauptordner des Projekts und Vite liest sie als Einstieg. Sie lädt `/src/main.js` als Modul und dieses Modul importiert auch das CSS. Der Code der App ist derselbe wie im [letzten Kapitel](../spa-by-hand/), er liegt nur im Ordner `src`. In `package.json` stehen die Befehle für Vite.

::code{file="exercises/02-spa/vite/{lang}/package.json"}

`npm run dev` startet den Entwicklungsserver, `npm run build` baut die App und `npm run preview` liefert das Ergebnis zum Prüfen aus. Der Befehl `server` startet wie bisher den kleinen Server des Vereins.

## Der Entwicklungsserver

`npm run dev` startet Vite unter `http://localhost:5173/`. Der Server liefert die Module der App einzeln aus, so wie sie im Ordner `src` stehen. Wo der Browser sie sonst nicht verstehen würde, wandelt er sie dabei um. Ein Import wie `import './style.css'` wird so zu CSS auf der Seite. Ein Import eines Pakets wie `import { ref } from 'vue'` findet das Paket in `node_modules`.

Speicherst du eine Datei, merkt Vite das sofort. Bei CSS tauscht es nur die Regeln aus, die Seite bleibt, wie sie ist, mit dem Text im Suchfeld und der Scrollposition. Das heisst Hot Module Replacement, kurz HMR. Bei einem Modul mit JavaScript ohne Framework lädt Vite die Seite von selbst neu, weil es nicht weiss, wie es das Modul im laufenden Betrieb austauschen soll. Eine geänderte Vue-Komponente tauscht Vite dagegen aus, ohne die ganze Seite neu zu laden.

## Der Proxy

Die App fragt den Katalog unter `/items` an. Unter dieser Adresse antwortet jetzt aber Vite und nicht der kleine Server auf Port 3000. Vite kann solche Anfragen als Proxy weiterleiten. Ein Proxy nimmt eine Anfrage entgegen, schickt sie an einen anderen Server und gibt dessen Antwort zurück. In `vite.config.js` steht dafür unter `server` die Regel `proxy: { '/items': 'http://localhost:3000' }`. Mit dem Objekt `Proxy` von JavaScript aus dem [Exkurs in Teil 1](../../javascript/proxies/) hat dieser Proxy nur den Namen gemeinsam.

Für den Browser kommen die App und der Katalog so von derselben Origin und die App muss nichts davon wissen. `npm run preview` verwendet dieselben Regeln, solange es keine eigenen bekommt. Der Proxy läuft nur während der Entwicklung und der Vorschau. Für die Veröffentlichung braucht der Katalog eine Adresse, die überall erreichbar ist. Teil 7 verbindet die App mit der API des Kurses, die eine eigene Adresse hat.

## Umgebungsvariablen

Adressen und ähnliche Einstellungen gehören nicht fest in den Code, weil sie sich je nach Umgebung unterscheiden. Vite liest dafür Umgebungsvariablen aus Dateien, die mit `.env` beginnen. Im Code stellt es sie unter `import.meta.env` bereit.

1. `.env` gilt immer, `.env.development` nur für `npm run dev` und `.env.production` nur für den Build.
2. Dateien mit der Endung `.local`, etwa `.env.local`, gelten nur auf dem eigenen Rechner und gehören nie ins Repo.
3. Nur Variablen, deren Name mit `VITE_` beginnt, kommen im Code im Browser an.
4. Vite setzt die Werte beim Build in den Code ein. Was in einer Variablen mit `VITE_` steht, kann darum jede Person lesen, die die App öffnet.

Ein Geheimnis wie ein Passwort oder ein API-Schlüssel hat deshalb in einer solchen Variablen nichts verloren. Welche Variablen ein Projekt kennt, beschreibt die Datei `.env.example`. Sie gehört ins Repo. Wer das Projekt übernimmt, kopiert sie nach `.env.local` und passt die Werte an.

::code{file="exercises/02-spa/vite/solution/{lang}/.env.example"}

Im Code steht der Wert unter `import.meta.env.VITE_CATALOG_URL`. Fehlt die Variable, ist er `undefined`. Daneben stellt Vite eigene Werte bereit. `import.meta.env.MODE` nennt den Modus, `development` bei `npm run dev` und `production` beim Build. `import.meta.env.DEV` ist während der Entwicklung `true` und `import.meta.env.BASE_URL` enthält den Basispfad aus dem Abschnitt weiter unten.

## Build und dist

`npm run build` baut die App für die Veröffentlichung. Vite fasst die Module zu wenigen Dateien zusammen, entfernt Leerzeichen und Kommentare und schreibt alles in den Ordner `dist`.

```bash
npm run build
npm run preview
```

In `dist` liegen danach `index.html` und im Ordner `assets` je eine Datei für JavaScript und CSS. Ihre Namen enthalten eine kurze Prüfsumme des Inhalts, einen Hash wie `0oR7C33Z` in `index-0oR7C33Z.js`. Mit dem Hash der Adresse aus dem [letzten Kapitel](../spa-by-hand/) teilt er nur den Namen. Ändert sich der Inhalt, ändert sich die Prüfsumme und mit ihr der Dateiname. Browser dürfen solche Dateien darum lange zwischenspeichern und laden nach einer Änderung trotzdem sofort die neue Version, weil `index.html` dann auf einen neuen Namen zeigt.

`npm run preview` liefert `dist` unter `http://localhost:4173/` aus, damit du den Build vor der Veröffentlichung prüfen kannst. Für den Betrieb ist dieser Server nicht gedacht. Veröffentlicht wird der Ordner `dist`, wie Teil 8 zeigt.

## Der Basispfad

Vite geht davon aus, dass die App direkt unter einer Domain liegt. Darum schreibt es Pfade wie `/assets/index-0oR7C33Z.js` in `index.html`. Auf GitHub Pages liegt ein Projekt aber in einem Unterordner, etwa unter `https://name.github.io/lorraine-commons/`. Der Browser sucht `/assets/...` dann am falschen Ort und die Seite bleibt leer.

Die Option `base` in `vite.config.js` legt den Basispfad fest. Mit `base: '/lorraine-commons/'` beginnen alle Pfade mit dem Namen des Unterordners. Mit `base: './'` schreibt Vite relative Pfade, die in jedem Ordner funktionieren. Für eine SPA mit Routen auf dem Hash genügt das. Der Router aus Teil 6 braucht dagegen den absoluten Pfad. Er zeigt Adressen wie `/lorraine-commons/items/6`. Lädt jemand eine solche Adresse neu, würde der Browser `./assets/...` relativ dazu unter `/lorraine-commons/items/` suchen.

## Das Netzwerk-Panel

Im Netzwerk-Panel der Entwicklertools des Browsers siehst du jede Anfrage der Seite mit Adresse, Status, Typ, Grösse und Dauer. Lade die App einmal mit `npm run dev` und einmal mit `npm run preview` und vergleiche. Während der Entwicklung erscheinen viele einzelne Module, im Build nur wenige Dateien. In beiden Fällen geht die Anfrage an `/items` an Vite, das sie weiterleitet.

Beim Prüfen helfen drei Einstellungen des Panels.

| Einstellung | Wirkung |
|---|---|
| «Cache deaktivieren» | Der Browser lädt alles neu, wie beim ersten Besuch. |
| Drosselung | Der Browser simuliert eine langsame mobile Verbindung. Die Lademeldung bleibt dadurch lange genug stehen, um sie zu prüfen. |
| Filter für Anfragen mit `fetch`, in Chrome «Fetch/XHR» | Das Panel zeigt nur noch die Anfragen, die der Code stellt, etwa die an `/items`. |

## Aufgaben

In den Aufgaben ziehst du die SPA aus dem [letzten Kapitel](../spa-by-hand/) im Projekt `exercises/02-spa/vite/de` des Kursrepos zu Vite um. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

Für die App selbst brauchst du zwei Terminals, eines mit `npm run server` und eines mit `npm run dev`. Bevor der Proxy steht, erscheint statt des Katalogs eine Fehlermeldung. Vite beantwortet die Anfrage an `/items` dann selbst mit der Seite `index.html`. Beim Lesen als JSON scheitert die App am ersten Zeichen `<`.

::::exercise[Einstieg]
Ergänze in `vite.config.js` den Proxy, sodass Anfragen an `/items` beim kleinen Server auf Port 3000 landen. Starte danach beide Server und prüfe im Netzwerk-Panel, dass die Anfrage an `/items` mit Status 200 zurückkommt.

:::solution[Lösung]
Unter `server` steht die Regel für den Proxy.

::code{file="exercises/02-spa/vite/solution/{lang}/vite.config.js" lines="8-14"}

Die Regel leitet jede Anfrage, deren Pfad mit `/items` beginnt, an den kleinen Server weiter. Im Netzwerk-Panel steht als Adresse trotzdem `localhost:5173`, der Browser merkt von der Weiterleitung nichts.
:::
::::

::::exercise[Vertiefung]
Ändere `src/app.js` so, dass die App die Adresse des Katalogs aus `import.meta.env.VITE_CATALOG_URL` liest und `/items` nimmt, wenn die Variable fehlt. Beschreibe die Variable in einer Datei `.env.example` mit dem Wert `/items`. Probiere sie mit einer Datei `.env.local` und `?delay=3000` aus.

:::solution[Lösung]
::code{file="exercises/02-spa/vite/solution/{lang}/src/app.js" lines="47-56"}

`??` greift, wenn die Variable fehlt, so läuft die App auch ohne Datei `.env.local`. Die Datei `.env.example` steht oben im Kapitel. Legst du eine Datei wie `.env.local` an oder änderst du sie, startet Vite den Server von selbst neu, denn es liest die Werte nur beim Start.
:::
::::

::::exercise[Knobelei]
Der Router aus Teil 6 braucht auf GitHub Pages den absoluten Basispfad `/lorraine-commons/`, wie unter `https://name.github.io/lorraine-commons/`. Er soll nur für den Build und `npm run preview` gelten, `npm run dev` läuft weiter unter `http://localhost:5173/`. Setze ihn in `vite.config.js`. Prüfe nach `npm run build` die Pfade in `dist/index.html` und öffne die App mit `npm run preview`. `defineConfig` nimmt statt eines Objekts auch eine Funktion, die den Modus als `mode` bekommt, `development` für `npm run dev` und `production` für Build und Vorschau.

:::solution[Lösung]
::code{file="exercises/02-spa/vite/solution/{lang}/vite.config.js"}

Vite ruft die Funktion mit dem Modus auf, in den Tests mit `test`. Nur im Modus `production` beginnen die Pfade in `dist/index.html` darum mit `/lorraine-commons/assets/`. `npm run preview` liefert die App unter `http://localhost:4173/lorraine-commons/` aus. Ein Test baut die App wirklich und prüft den Pfad des Skripts. Den Pfad kannst du auch in eine Datei `.env.production` schreiben und in `vite.config.js` mit `loadEnv` aus Vite lesen. Für einen anderen Ort der Veröffentlichung änderst du dann nur diese Datei.
:::
::::

## Im Code

Mit dem Projekt aus den Aufgaben, mit Proxy und Umgebungsvariable, sagst du voraus, wie Vite auf Änderungen an Dateien, Variablen und Servern reagiert. Danach prüfst du es.

1. Ändere in `src/style.css` eine Farbe, während die App mit `npm run dev` läuft und im Suchfeld Text steht. Was geschieht mit dem Text? Ändere danach etwas in `src/render.js`.
2. Lege eine Datei `.env.local` mit `VITE_CATALOG_URL=/items?delay=3000` an und beobachte das Terminal. Was zeigt die App drei Sekunden lang? Und mit `?status=503`?
3. Beende den kleinen Server. Was zeigt die App und was meldet Vite im Terminal?
4. Baue die App einmal ohne `base` und einmal mit `base: './'` und vergleiche die Pfade in `dist/index.html`.

:::solution[Antworten]
1. Die Farbe wechselt, ohne dass die Seite neu lädt. Der Text bleibt im Suchfeld, denn Vite tauscht nur die Regeln des CSS aus. Nach der Änderung an `render.js` lädt die ganze Seite neu und das Suchfeld ist leer, weil Vite ein Modul ohne Framework nicht im laufenden Betrieb austauschen kann.
2. Im Terminal meldet Vite `.env.local changed, restarting server...`, denn es liest die Variablen nur beim Start. Danach zeigt die App drei Sekunden lang «Der Katalog wird geladen …» und dann den Katalog. Mit `?status=503` erscheint «Der Server antwortet mit dem Status 503.».
3. Die App zeigt «Der Server antwortet mit dem Status 502.». Der Proxy erreicht den kleinen Server nicht, antwortet selbst mit dem Status 502 und meldet im Terminal `http proxy error: /items` mit dem Grund `ECONNREFUSED`.
4. Ohne `base` beginnen die Pfade mit `/assets/`, mit `base: './'` mit `./assets/`. Die relativen Pfade findet der Browser in jedem Ordner, die absoluten nur, wenn die App direkt unter der Domain liegt.
:::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| `index.html` aus dem Ordner direkt im Browser geöffnet, die Seite bleibt leer. | Die App mit `npm run dev` oder `npm run preview` öffnen. |
| Im Code steht `process.env.VITE_CATALOG_URL` und im Browser ist `process` nicht definiert. | In Vite heisst es `import.meta.env`. |
| Eine Variable ohne `VITE_` am Anfang ist im Code `undefined`. | Den Namen mit `VITE_` beginnen. Nur solche Variablen gelangen in den Code. |
| Ein API-Schlüssel steht in einer Variablen mit `VITE_`. | Geheimnisse nie in den Code im Browser geben, sie gehören auf einen Server. |
| Die App fragt `/items` an und Vite meldet im Terminal einen Fehler des Proxys. | Der kleine Server läuft nicht. Ihn mit `npm run server` starten. |
| Auf GitHub Pages findet die gebaute App ihre Dateien nicht. | `base` setzen und neu bauen. |
| Ein KI-Assistent schlägt Create React App oder die Vue CLI für ein neues Projekt vor. | Create React App ist eingestellt und die Vue CLI wird nur noch gewartet. Neue Vue-Projekte entstehen mit create-vue, das auf Vite aufbaut. |

## Selbstcheck

::::selfcheck
1. Was macht Vite während der Entwicklung und was beim Build?
2. Warum erscheint eine Änderung am CSS ohne Neuladen, eine Änderung an `render.js` aber mit?
3. Welche Umgebungsvariablen kommen im Browser an und was darf nie in einer stehen?
4. Wozu dient die Option `base`?

:::solution[Antworten]
1. Während der Entwicklung liefert Vite die Module einzeln aus, wandelt sie wo nötig um und lädt Änderungen sofort. Beim Build fasst es alles zu wenigen Dateien in `dist` zusammen, mit einer Prüfsumme des Inhalts im Namen.
2. CSS kann Vite im laufenden Betrieb austauschen. Bei einem Modul mit JavaScript ohne Framework weiss es nicht, wie. Deshalb lädt es die Seite neu.
3. Nur Variablen, deren Name mit `VITE_` beginnt. Ihre Werte stehen im Code, den alle lesen können, darum gehören keine Geheimnisse hinein.
4. Sie legt fest, unter welchem Pfad die App liegt, damit der Build seine Dateien auch in einem Unterordner wie auf GitHub Pages findet.
:::
::::

:::assignment
Der Freiwillige warnt, dass es mit Filtern, Reservationen und Favoriten immer schwieriger wird, die Seite von Hand im Takt mit den Daten zu halten. In Teil 3 zieht der Katalog deshalb zu einem Framework um. Vorher prüfst du mit dem [Kompetenzraster](../competences/), ob du dafür bereit bist.
:::
