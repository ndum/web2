---
title: Vue Router
description: Routen mit Vue Router festlegen, Seiten mit RouterView zeigen und mit RouterLink verlinken, benannte Routen, aktive Links, die Arten der History und die Rückfalladresse auf dem Server und auf GitHub Pages.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler möchte, dass die App mehr als den Katalog zeigt.

> Als Mitglied möchte ich die Favoriten und die Angaben zum Verein auf eigenen Seiten finden, damit ich sie direkt öffnen und einem anderen Mitglied schicken kann.

Der Freiwillige ergänzt, dass die Routen von Hand aus Teil 2 mit jeder Seite umständlicher werden. Die Akzeptanzkriterien lauten:

1. Der Katalog, die Favoriten und der Verein haben je eine eigene Adresse ohne Raute, etwa `/favorites`.
2. Eine Navigation im Kopf führt zu allen drei Seiten und zeigt, auf welcher Seite man gerade ist.
3. Eine Adresse, die jemand direkt öffnet oder neu lädt, zeigt die richtige Seite.
:::

:::goals
Nach diesem Kapitel kannst du:

- Eine App mit Vue Router und einer Liste von Routen einrichten
- Seiten mit `RouterView` zeigen und mit `RouterLink` verlinken
- Routen benennen und mit ihrem Namen verlinken
- Aktive Links mit Klassen und `aria-current` gestalten
- Den History-Modus vom Hash-Modus unterscheiden
- Erklären, warum der Server im History-Modus für jede Adresse `index.html` liefern muss
:::

## Den Router einrichten

In Teil 2 hast du das Routing von Hand gebaut. Die App hörte auf `hashchange`, zerlegte die Adresse mit `parseRoute` und entschied in einer Bedingung pro Seite, was erscheint. [Vue Router](https://router.vuejs.org/) übernimmt diese Arbeit. Du beschreibst jede Route mit einem Pfad und einer Komponente. Der Router zeigt die passende Komponente an der Stelle von `RouterView`. `RouterLink` erzeugt einen gewöhnlichen Link, dessen Klick der Router abfängt, damit der Browser die Seite nicht neu lädt.

::playground{dir="examples/06-routing/router-start"}

`createRouter` bekommt die Routen und eine History, die festlegt, wie der Router die Adresse liest und schreibt. Im Playground ist das `createMemoryHistory`, denn die Vorschau hat keine Adresszeile, darum zeigt das Beispiel die Adresse im Absatz an. `main.js` meldet den Router mit `use` bei der App an, erst danach kennen alle Komponenten `RouterView`, `RouterLink` und `useRoute`.

Ein Projekt von create-vue mit der Option Router hat diese Teile schon. Der Router steht in `src/router/index.js`, die Seiten liegen in `src/views`.

```js
import { createRouter, createWebHistory } from 'vue-router'

import CatalogView from '@/views/CatalogView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/', component: CatalogView }],
})

export default router
```

## Links und aktive Links

`RouterLink` rendert ein Element `a` mit einem echten `href`. Ein Klick wechselt die Seite ohne neues Laden. Ein Klick mit gedrückter Taste für einen neuen Tab funktioniert trotzdem, weil der Link eine richtige Adresse hat. Der Link zur aktuellen Route bekommt die Klassen `router-link-active` und `router-link-exact-active`. Der genau passende Link bekommt ausserdem `aria-current="page"` und ein Screenreader liest ihn als aktuelle Seite vor.

::playground{dir="examples/06-routing/active-links"}

Ein Link ist [aktiv](https://router.vuejs.org/guide/essentials/active-links.html), wenn er auf denselben Eintrag der Routen zeigt wie die aktuelle Adresse und dieselben Parameter hat. Die Query zählt dabei nicht. Für die Gestaltung eignet sich der Selektor `[aria-current='page']`, denn er beschreibt dieselbe Information, die auch ein Screenreader bekommt. Den Unterschied zwischen aktiv und genau aktiv zeigt das Kapitel [Verschachtelte Routen und Layouts](../nested-routes/).

## Benannte Routen

Eine Route kann einen Namen haben. Ein Link mit `:to="{ name: 'favorites' }"` sucht die Route über diesen Namen und baut die Adresse selbst. Ändert sich später ein Pfad, bleiben alle Links, wie sie sind.

::playground{dir="examples/06-routing/named-routes"}

Im [nächsten Kapitel](../params-and-query/) tragen Routen Parameter wie die Nummer eines Dings. Dann übernimmt der Router mit Namen und Parametern auch das Zusammensetzen der Adresse. Kein Link enthält mehr einen zusammengeklebten Text wie `'/items/' + id`.

## History und Hash

Vue Router kennt [drei Arten von History](https://router.vuejs.org/guide/essentials/history-mode.html) und jede führt die Adresse anders.

| Funktion | Adresse | Server | Einsatz |
|---|---|---|---|
| `createWebHistory` | `/favorites` über die History API des Browsers | muss für jede unbekannte Adresse `index.html` liefern | der empfohlene Modus für Apps im Browser |
| `createWebHashHistory` | `/#/favorites`, wie die Routen aus Teil 2 | braucht keine Einstellung, denn der Teil hinter der Raute erreicht ihn nie | wenn sich der Server nicht einstellen lässt, schlechter für Suchmaschinen |
| `createMemoryHistory` | nur im Speicher, die Adresszeile bleibt unverändert | ist nicht beteiligt | Tests und der Playground |

Im History-Modus geht eine Adresse, die jemand direkt öffnet oder neu lädt, an den Server. Eine Datei `favorites` gibt es dort nicht und ohne Hilfe antwortet der Server mit 404. Der Server braucht darum eine Rückfallregel, die für jede unbekannte Adresse `index.html` ausliefert. Dann startet die App und der Router zeigt die Seite zur Adresse. Der Entwicklungsserver von Vite tut das von selbst, denn seine [Option `appType`](https://vite.dev/config/shared-options.html#apptype) steht auf `spa`.

GitHub Pages kennt keine solche Regel. Es zeigt aber für Seiten, die es nicht gibt, die Datei `404.html`, wenn ein Projekt eine hat ([GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)). Eine Kopie von `index.html` unter diesem Namen startet also auch dort die App. Wie das beim Build und beim Veröffentlichen geschieht, zeigt [Kapitel 8.6](../../architecture/build-and-deployment/).

`createWebHistory(import.meta.env.BASE_URL)` übernimmt den Basispfad aus der Einstellung `base` von Vite. Der Basispfad sagt, in welchem Ordner des Servers die App liegt. Läuft sie direkt unter einer Domain, ist er `/`. Eine Projektseite auf GitHub Pages liegt dagegen in einem Unterordner mit dem Namen des Repos, etwa unter `https://name.github.io/lorraine-commons/`. Sie braucht [den Basispfad `/lorraine-commons/`](https://vite.dev/guide/static-deploy.html#github-pages).

Der relative Pfad `./` aus Teil 2 funktioniert im History-Modus nicht mehr. Unter `/items/6` würde der Browser die Dateien der App unter `/items/` suchen. Die Fallbeispiel-App baut darum ab diesem Teil mit dem absoluten Pfad `/`. Den Pfad für einen Unterordner setzt [Kapitel 8.6](../../architecture/build-and-deployment/) beim Veröffentlichen.

:::deepdive[Dateibasiertes Routing]
Seit Version 5 kann Vue Router die Routen aus den Dateien eines Ordners erzeugen. Das Plugin `VueRouter` aus `vue-router/vite` steht in `vite.config.js` vor `vue()`, die Seiten liegen in `src/pages` und die fertigen Routen kommen aus `vue-router/auto-routes`.

```js
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'

const router = createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes })
```

Die Namen der Dateien bestimmen die Pfade. `index.vue` steht für den leeren Pfad, `[id].vue` für einen Parameter und `[...path].vue` für alle übrigen Adressen. Eine Datei `_parent.vue` im Ordner wird zur Elternroute der Seiten darin ([Dokumentation](https://router.vuejs.org/file-based-routing/file-based-routing.html)). Der Kurs schreibt die Routen von Hand. So stehen alle Routen in einer Datei und du siehst, was der Router aus jeder macht.
:::

## Im Code

Die erste Frage baut am Router selbst, die übrigen schauen auf die Links, die er erzeugt.

1. Ergänze im ersten Beispiel eine dritte Seite für die Favoriten. Welche Dateien änderst oder ergänzt du?
2. Schau dir im Beispiel mit den aktiven Links die Klassen und Attribute der Links in den Entwicklertools an, während du die Seite wechselst. Welcher Link trägt was?
3. Ergänze im selben Beispiel einen Link auf `/favorites?sort=deposit`. Ist er aktiv, wenn die Favoriten offen sind?
4. Ändere im Beispiel mit den benannten Routen den Pfad der Favoriten auf `/saved`. Was zeigt die Adresse und musst du einen Link anpassen?

:::solution[Antworten]
1. Eine neue Datei `FavoritesView.vue`, in `router.js` den Import und die Route `{ path: '/favorites', component: FavoritesView }` und in `App.vue` einen dritten `RouterLink`. `main.js` bleibt, wie es ist.
2. Nur der Link zur offenen Seite trägt `router-link-active`, `router-link-exact-active` und `aria-current="page"`, die anderen Links haben weder Klasse noch Attribut. Der Link zum Katalog verliert beides, sobald du die Favoriten öffnest, denn `/` und `/favorites` sind zwei getrennte Routen.
3. Ja, er bekommt dieselben Klassen und `aria-current="page"` wie der Link «Favoriten». Für aktive Links zählen Route und Parameter, die Query nicht.
4. Die Adresse zeigt nach dem Klick auf «Favoriten» `/saved`. Kein Link muss sich ändern, denn alle verlinken mit dem Namen `favorites`.
:::

## Aufgaben

In den Aufgaben baust du die drei Seiten aus dem Auftrag mit ihrer Navigation. Du findest das Projekt im Kursrepo im Ordner `exercises/06-routing/router/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Lege `src/router/index.js` an. Der Router verwendet `createWebHistory(import.meta.env.BASE_URL)` und die Routen `/` für `CatalogView` und `/association` für `AssociationView`. Melde ihn in `src/main.js` mit `app.use(router)` an und ersetze in `App.vue` die Komponente `CatalogView` durch `RouterView`.

:::solution[Lösung]
::code{file="exercises/06-routing/router/solution/{lang}/src/router/index.js" lines="1-9"}

Danach folgt `routes` mit zwei Einträgen, `{ path: '/', component: CatalogView }` und `{ path: '/association', component: AssociationView }`. Am Ende der Datei steht `export default router`. Den Import von `FavoritesView` brauchst du erst in der Vertiefung. `src/main.js` sieht danach aus wie in einem Projekt von create-vue.

::code{file="exercises/06-routing/router/solution/{lang}/src/main.js"}
:::
::::

::::exercise[Vertiefung]
Ergänze die Route `/favorites` für `FavoritesView` und in `App.vue` eine Navigation `<nav>` mit `RouterLink` zu Katalog, Favoriten und Verein, in dieser Reihenfolge. Der Link zur aktuellen Seite fällt durch fette Schrift auf.

:::solution[Lösung]
::code{file="exercises/06-routing/router/solution/{lang}/src/App.vue" lines="42-46"}

In `routes` kommt `{ path: '/favorites', component: FavoritesView }` dazu. In `App.vue` steht im Kopf nach dem Namen des Vereins eine `<nav>` mit drei Links, etwa `<RouterLink to="/favorites">Favoriten</RouterLink>`. Der Selektor prüft `aria-current`, das `RouterLink` beim Link zur aktuellen Seite selbst setzt.
:::
::::

::::exercise[Knobelei]
Gib den Routen die Namen `catalog`, `favorites` und `association` und verlinke in `App.vue` nur noch mit Namen. Ergänze in `AssociationView` einen Link «Zum Katalog», ebenfalls mit dem Namen der Route.

:::solution[Lösung]
::code{file="exercises/06-routing/router/solution/{lang}/src/router/index.js" lines="10-14"}

::code{file="exercises/06-routing/router/solution/{lang}/src/App.vue" lines="8-12"}

::code{file="exercises/06-routing/router/solution/{lang}/src/views/AssociationView.vue"}

Der Router baut aus dem Namen dieselbe Adresse `/`, die vorher im Link stand. Ein Pfad in einer Route ändert sich damit nur noch an einer Stelle.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Die Konsole meldet `injection "Symbol(router)" not found` oder `injection "Symbol(route location)" not found`. | In `main.js` fehlt `app.use(router)`. |
| Eine Seite bleibt leer und die Konsole meldet `No match found for location` mit dem Code `VUE_ROUTER_R0004`. | Für die Adresse gibt es keine Route. Den Pfad in der Liste prüfen, eine Route für alle unbekannten Adressen kommt in [Kapitel 6.5](../lazy-loading-and-404/). |
| Ein Link mit `<a href="/favorites">` lädt die ganze Seite neu. | `RouterLink` verwenden. Es fängt den Klick ab und wechselt die Seite ohne neues Laden. |
| Nach dem Neuladen einer Seite meldet der Server 404. | Der Server muss für unbekannte Pfade `index.html` liefern, auf GitHub Pages hilft eine Kopie als `404.html`. |
| Unter einer Adresse wie `/items/6` fehlen Styles und Script der App. | Der Basispfad ist relativ. Im History-Modus `base` absolut setzen. |
| Ein KI-Assistent schreibt `new VueRouter({ mode: 'history' })` oder `<router-link tag="li">`. | Das ist Vue Router 3 für Vue 2. Seit Version 4 entsteht der Router mit `createRouter` und `history: createWebHistory()`. Das Attribut `tag` gibt es nicht mehr. |

## Selbstcheck

::::selfcheck
1. Was tun `RouterView` und `RouterLink`?
2. Warum verlinkt die App besser mit Namen als mit Pfaden?
3. Woran erkennt ein Screenreader den Link zur aktuellen Seite?
4. Warum braucht der History-Modus Hilfe vom Server, der Hash-Modus aber nicht?

:::solution[Antworten]
1. `RouterView` zeigt die Komponente der aktuellen Route. `RouterLink` erzeugt einen Link, bei dem der Router die Seite ohne neues Laden wechselt.
2. Ein Pfad steht dann nur in der Liste der Routen. Ändert er sich, bleiben alle Links gültig.
3. Am Attribut `aria-current="page"`, das `RouterLink` beim genau passenden Link setzt.
4. Im History-Modus geht die ganze Adresse an den Server, der dafür `index.html` liefern muss. Der Teil hinter der Raute erreicht den Server nie.
:::
::::

:::assignment
Beim Ausprobieren der neuen Seiten fragt Martina Hostettler, ob sie einem Mitglied einen Link auf die Bohrmaschine oder auf alle Sägen im Werkzeug schicken kann. Dafür bekommt die Adresse im [nächsten Kapitel](../params-and-query/) Parameter und eine Query.
:::
