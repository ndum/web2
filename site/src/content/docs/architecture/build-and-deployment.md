---
title: Build und Deployment
description: Der Build einer SPA, der Basispfad und eine Rückfallseite für GitHub Pages, Umgebungsvariablen und Modi von Vite, eine Attrappe der API für eine Demo und ein Workflow von GitHub Actions, der testet, baut und veröffentlicht.
sidebar:
  order: 6
---

:::assignment
Martina Hostettler will die App an der Mitgliederversammlung zeigen, und die Mitglieder sollen sie danach selbst ausprobieren können.

> Als Vorstand möchte ich die App unter einer festen Adresse öffentlich zeigen, damit die Mitglieder sie an der Versammlung und danach ausprobieren können.

Einen Server hat der Verein noch nicht. Der Freiwillige will ausserdem, dass keine Änderung online geht, deren Tests scheitern. Die Akzeptanzkriterien lauten:

1. Die App ist unter einer festen Adresse öffentlich erreichbar.
2. Sie läuft ohne Kurs-API, mit Daten zum Ausprobieren.
3. Jede Änderung auf `main` geht nach bestandenen Tests von selbst online.
:::

:::goals
Nach diesem Kapitel kannst du

- den Build einer SPA und seine Ausgabe erklären,
- den Basispfad und eine Rückfallseite für GitHub Pages einrichten,
- Umgebungsvariablen und Modi von Vite einsetzen,
- eine Attrappe der API für eine Demo verwenden,
- einen Workflow von GitHub Actions schreiben, der testet, baut und veröffentlicht.
:::

## Der Build

`npm run build` macht aus den Quellen den Ordner `dist` mit `index.html` und den Dateien in `assets`, deren Namen einen Hash tragen, wie in [Kapitel 2.3](../../spa/tools/). In der Fallbeispiel-App liegt der Bereich des Teams in eigenen Dateien, die erst laden, wenn jemand ihn öffnet. `npm run preview` zeigt den Build lokal. Der Befehl ist [nur zum Prüfen gedacht](https://vite.dev/guide/static-deploy.html) und kein Server für den Betrieb. Ausgeliefert wird `dist` von einem Host für statische Seiten.

## Der Basispfad

Eine Projektseite auf GitHub Pages liegt unter `https://name.github.io/repo/`, also in einem Unterordner. Ohne Basispfad sucht der Browser die Dateien der App ab der Wurzel der Domain, unter `/assets/`, wo es sie nicht gibt. Darum setzt du in `vite.config.js` die Option [`base`](https://vite.dev/guide/static-deploy.html#github-pages) auf `/repo/`, und der Router übernimmt den Pfad aus `import.meta.env.BASE_URL`, wie [Kapitel 6.1](../../routing/vue-router/) gezeigt hat. Statt in `vite.config.js` lässt sich der Pfad auch beim Bauen mit `vite build --base /repo/` angeben.

## Eine Rückfallseite für GitHub Pages

GitHub Pages kennt nur die Dateien in `dist`. Ruft jemand `/repo/items/6` direkt auf, gibt es keine solche Datei. Pages zeigt dann die Datei [`404.html`](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site), wenn ein Projekt eine hat, und schickt sie mit dem Status 404. Ist sie eine Kopie von `index.html`, startet dort die App, und der Router zeigt die Seite der Adresse. Der Browser zeigt die Seite trotz des Status an, nur die Entwicklertools führen die Anfrage als Fehler 404.

Die Kopie legt ein kleines Plugin für Vite bei jedem Build an. Ein Plugin ist ein Objekt mit einem Namen und Funktionen, die Vite zu bestimmten Zeitpunkten aufruft, den [Hooks](https://vite.dev/guide/api-plugin.html). Den Hook `closeBundle` ruft Vite nach dem Build auf, wenn alle Dateien im Ausgabeordner liegen. In diesem Hook kopiert das Plugin `index.html`. Mit [`apply: 'build'`](https://vite.dev/guide/api-plugin.html#conditional-application) läuft es nur beim Build. Sonst würde Vite `closeBundle` auch beim Beenden des Entwicklungsservers aufrufen, und dort gibt es keinen gebauten Ordner.

Andere Anbieter wie Netlify oder Vercel leiten mit eigenen Regeln jede Adresse auf `index.html`, ihre Dokumentation beschreibt sie.

## Umgebungsvariablen und Modi

Ein Modus ist ein Name, unter dem Vite startet. `npm run dev` läuft im Modus `development`, `npm run build` im Modus `production`, und `--mode demo` wählt einen eigenen. Vite [liest Variablen](https://vite.dev/guide/env-and-mode.html) aus `.env` und `.env.local` und dazu aus den Dateien des Modus, etwa `.env.demo` und `.env.demo.local`. Die Dateien des Modus gehen den allgemeinen vor, und Variablen, die beim Start schon in der Shell stehen, gehen allen Dateien vor.

In den Code im Browser gelangen nur Variablen, die mit `VITE_` beginnen, und sie stehen danach lesbar in den gebauten Dateien. Ein API-Schlüssel oder ein Passwort gehört darum nie in eine solche Variable.

## Eine Attrappe der API für die Demo

Die Demo der Fallbeispiel-App läuft im Modus `demo`. Seine Datei stellt zwei Variablen ein.

::code{file="case/08-architecture/{lang}/.env.demo"}

`VITE_API=memory` gibt den Stores die Attrappe der API aus [Kapitel 8.2](../design-patterns/), die Katalog, Anmeldung und Reservationsanfragen im Speicher des Browsers hält. `VITE_HISTORY=hash` lässt den Router den Pfad hinter `#` führen.

::code{file="case/08-architecture/{lang}/src/router/index.js" lines="13-18"}

Den Hash-Modus braucht die Demo wegen ihres Orts. Sie liegt in einem Ordner der Kursseite, und eine Site auf GitHub Pages hat nur eine `404.html`, die hier dem Kurs gehört. Den Teil nach `#` schickt der Browser nie an den Server, er fragt nur nach dem Ordner der Demo. So funktioniert jede Adresse der Demo auch beim Neuladen.

Unabhängig vom Modus teilt sich die Demo die Origin mit der Kursseite und damit den Speicher des Browsers. Favoriten aus den Beispielen von [Kapitel 7.4](../../state/persistence/) erscheinen darum auch in der Demo. Dasselbe gilt für alle Projektseiten eines Kontos auf GitHub Pages, denn sie liegen unter derselben Adresse `name.github.io`. Schlüssel im `localStorage` brauchen deshalb einen Namen, der zur App gehört.

Eine andere Art von Attrappe fängt Anfragen an den Server im Netz ab statt im Code. [Mock Service Worker](https://mswjs.io/) installiert dafür einen Service Worker, und die App ruft weiter `fetch` auf. Die Fallbeispiel-App braucht das nicht, weil ihre Stores die API schon über einen Adapter bekommen.

## Ein Workflow von GitHub Actions

Ein Workflow beschreibt in einer Datei unter `.github/workflows`, was GitHub nach einem Ereignis wie einem Push tun soll. Das Beispiel der Vite-Dokumentation und die [GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) verwenden dafür die Aktionen `configure-pages`, `upload-pages-artifact` und `deploy-pages`.

![Veröffentlichen mit GitHub Actions und Pages. Ein Ablauf von oben nach unten in zwei Bereichen, GitHub Actions und GitHub Pages. Ein Push auf main startet einen Workflow, der die Pakete mit npm ci installiert, die Tests mit npm test ausführt und mit npm run build baut. Schlägt ein Test fehl, endet der Workflow, und nichts geht online. Der Ordner dist geht als Artefakt an GitHub Pages, das die App unter name.github.io/lorraine-commons/ ausliefert. Rechts zweigt eine Adresse ab, die GitHub Pages nicht kennt, etwa /lorraine-commons/items/6. Dafür liefert Pages die Datei 404.html, eine Kopie von index.html, und der Router zeigt die Seite des Beamers.](../../../assets/figures/de/p8c6-deploy-flow.svg)

Im Übungsprojekt dieses Kapitels liegt der folgende Workflow in `.github/workflows/deploy.yml`.

::code{file="exercises/08-architecture/deployment/{lang}/.github/workflows/deploy.yml"}

Der Job `build` testet und baut, der Job `deploy` veröffentlicht erst danach. Scheitert ein Test, endet `build`, und `deploy` startet nicht, denn er wartet mit `needs` auf `build`. Damit der Workflow veröffentlichen darf, braucht er die Rechte `pages: write` und `id-token: write`, und unter «Settings» und «Pages» steht als Quelle «GitHub Actions». Die Aktionen sind hier wie im Kursrepo auf einen Commit festgelegt, der Kommentar nennt die Version. Ein Tag wie `v6` lässt sich [verschieben oder löschen](https://docs.github.com/en/actions/reference/security/secure-use#using-third-party-actions), etwa von jemandem, der in das Repository der Aktion eingedrungen ist. Ein Commit lässt sich nicht verschieben, darum läuft immer genau der Code, der beim Festlegen dort stand.

Mit GitHub Free [muss das Repository öffentlich sein](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site), damit Pages es veröffentlicht. Erlaubt ein anderer Plan ein privates Repository, ist die Seite auf Pages trotzdem öffentlich.

## Die Demo des Kurses

Die Kursseite veröffentlicht die Demo selbst. Das Skript `scripts/build_demo.mjs` im Kursrepo baut die Fallbeispiel-App im Modus `demo` in beiden Sprachen in den Ordner der Kursseite, und der Workflow des Kurses veröffentlicht sie zusammen mit den Seiten. Die [Demo der Fallbeispiel-App](../../demo/de/) läuft ohne Server. Anmeldung und Reservationsanfragen bleiben bis zum Schliessen des Tabs erhalten.

## In deinem Projekt

Dein Projekt muss nicht öffentlich laufen. Ein Workflow, der testet und baut, ist aber ein Beispiel für die Stufe 3 bei der Lauffähigkeit. Willst du die App veröffentlichen, setz den Basispfad, leg `404.html` an, wenn deine App den History-Modus verwendet, und schreib den Workflow, sobald die erste Seite steht, nicht erst vor der Abgabe. Leg für jede Umgebungsvariable eine Zeile in `.env.example` an, ohne Geheimnisse.

## Im Code

Die Fragen gehen von der Fallbeispiel-App im Kursrepo aus, im Ordner `case/08-architecture/de`. Schreib auf, was du erwartest, bevor du etwas ausführst.

1. Bau die App mit `npm run build` und öffne `dist/index.html` im Editor. Mit welchem Pfad beginnen die Verweise auf die Dateien?
2. Bau sie noch einmal mit `npx vite build --base /lorraine-commons/`. Was ändert sich in `dist/index.html`?
3. Starte die Demo mit `npm run demo` und öffne ein Ding. Wie sieht die Adresse aus, und warum?
4. Schreib `VITE_API=memory` in eine Datei `.env.local` und starte `npm run dev`. Was ändert sich, was bleibt gleich? Lösch die Datei danach wieder.

:::solution[Antworten]
1. Mit `/assets/`, denn `base` steht in `vite.config.js` auf `/`. Die Namen der Dateien tragen einen Hash, etwa `index-` und acht Zeichen.
2. Die Verweise beginnen jetzt mit `/lorraine-commons/assets/`. Auch der Name der JavaScript-Datei ändert sich, denn der Router liest den Basispfad aus `import.meta.env.BASE_URL`, und dieser Wert steht im gebauten Code.
3. Die Adresse sieht etwa so aus, `http://localhost:5173/#/items/6`. `npm run demo` startet Vite im Modus `demo`, `.env.demo` setzt `VITE_HISTORY=hash`, und der Router führt den Pfad darum hinter dem `#`.
4. Die App läuft ohne Kurs-API und zeigt den Katalog aus dem Speicher des Browsers, denn `createApi` gibt den Stores jetzt die Attrappe. Die Adressen bleiben ohne `#`, weil `VITE_HISTORY` nicht gesetzt ist. `.env.local` gilt in jedem Modus, darum löschst du die Datei wieder.
:::

## Aufgaben

In den Aufgaben machst du eine kleine App mit Router bereit für GitHub Pages. Du findest das Projekt im Kursrepo im Ordner `exercises/08-architecture/deployment/de`. Die Tests der ersten beiden Stufen bauen das Projekt in einen temporären Ordner, das dauert ein paar Sekunden.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Die App soll unter `https://name.github.io/lorraine-commons/` laufen. Setz in `vite.config.js` den Basispfad und prüf nach `npm run build` die Pfade in `dist/index.html`.

:::solution[Lösung]
::code{file="exercises/08-architecture/deployment/solution/{lang}/vite.config.js" lines="25-28"}

Der Router liest den Pfad mit `import.meta.env.BASE_URL` und braucht keine eigene Änderung.
:::
::::

::::exercise[Vertiefung]
Ein direkter Link auf `/lorraine-commons/items/6` landet auf der Fehlerseite von GitHub Pages. Schreib in `vite.config.js` ein Plugin, das nach jedem Build `index.html` im Ausgabeordner nach `404.html` kopiert. Die Tests bauen in einen anderen Ordner als `dist`, das Plugin liest den Ausgabeordner darum aus der Konfiguration.

:::solution[Lösung]
::code{file="exercises/08-architecture/deployment/solution/{lang}/vite.config.js" lines="9-23"}

In `configResolved` merkt sich das Plugin den Ausgabeordner, auch wenn jemand ihn mit `--outDir` ändert, und in `closeBundle` kopiert es die Datei. Wegen `apply: 'build'` läuft es nur beim Build.
:::
::::

::::exercise[Knobelei]
Der Freiwillige möchte scheiternde Tests sehen, bevor eine Änderung auf `main` kommt. Erweitere den Workflow im Übungsprojekt, sodass er auch bei jedem Pull Request auf `main` installiert, testet und baut. Veröffentlichen darf er nur nach einem Push, nie für einen Pull Request. Ein Job läuft nur, wenn seine Bedingung `if` zutrifft, und `github.event_name` nennt das Ereignis, das den Workflow gestartet hat.

:::solution[Lösung]
::code{file="exercises/08-architecture/deployment/solution/{lang}/.github/workflows/deploy.yml"}

Der Job `deploy` läuft nur, wenn das Ereignis kein Pull Request ist, also nach einem Push oder einem Start von Hand. Die Gruppe `concurrency` steht jetzt beim Job `deploy`. Auf der Ebene des Workflows würde ein neuer Lauf für einen Pull Request sonst einen Lauf ersetzen, der in der Gruppe auf das Veröffentlichen wartet. Auch dieser Workflow läuft erst, wenn das Projekt in einem eigenen Repository auf GitHub liegt und unter «Settings» und «Pages» die Quelle «GitHub Actions» gewählt ist.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Die veröffentlichte App zeigt eine leere Seite. | `base` fehlt oder passt nicht zum Namen des Repositorys. |
| Ein direkter Link auf eine Seite zeigt die Fehlerseite von GitHub Pages. | `404.html` als Kopie von `index.html` mitliefern. |
| Ein API-Schlüssel steht in einer Variable mit `VITE_`. | Alles mit `VITE_` landet lesbar im Code des Browsers. Geheimnisse gehören auf einen Server. |
| Der Workflow veröffentlicht, obwohl Tests scheitern. | `npm test` vor dem Build und das Veröffentlichen in einem Job, der auf den Build wartet. |
| Der Workflow scheitert, weil Rechte fehlen. | `pages: write` und `id-token: write` setzen und als Quelle von Pages «GitHub Actions» wählen. |
| Ein KI-Assistent schlägt Vue CLI oder `vite preview` als Server für die Veröffentlichung vor. | [Vue CLI](https://cli.vuejs.org/) ist im Wartungsmodus, und `vite preview` ist kein Server für den Betrieb. Gebaut wird mit `vite build`, ausgeliefert von einem Host für statische Seiten. |

## Selbstcheck

::::selfcheck
1. Warum braucht eine Projektseite auf GitHub Pages einen Basispfad?
2. Wozu dient `404.html`, und warum genügt eine Kopie von `index.html`?
3. Welche Datei liest `vite build --mode demo`, und welche Variablen gelangen in den Browser?
4. Warum veröffentlicht der Workflow nichts, wenn ein Test scheitert?

:::solution[Antworten]
1. Sie liegt in einem Unterordner. Ohne Basispfad sucht der Browser die Dateien der App ab der Wurzel der Domain.
2. Pages zeigt sie für jede unbekannte Adresse. Als Kopie von `index.html` startet dort die App, und der Router zeigt die Seite der Adresse.
3. `.env.demo` und `.env.demo.local`, dazu `.env` und `.env.local`. In den Browser gelangen nur Variablen, die mit `VITE_` beginnen.
4. Die Tests laufen im Job `build`. Scheitert einer, endet der Job mit einem Fehler, und GitHub überspringt den Job `deploy`, der mit `needs` auf `build` wartet.
:::
::::

:::assignment
Während die Mitglieder die Demo zu Hause ausprobieren, lässt sich die neue Freiwillige von einem KI-Assistenten Code für das Team schreiben.
:::
