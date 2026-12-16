---
title: Lazy Loading und 404
description: Eine Route für unbekannte Adressen, Parameter mit regulären Ausdrücken, Routen bei Bedarf laden, die Scrollposition und Titel und Fokus nach jeder Navigation.
sidebar:
  order: 5
---

:::assignment
Der Freiwillige hat beim ersten Laden zwei Punkte gefunden. Beim Testen mit der Tastatur fällt ihm ein dritter auf. Der Titel des Tabs ist auf jeder Seite gleich, und nach einem Klick auf einen Link bleibt der Fokus im Kopf stehen, sodass ein Screenreader den Wechsel der Seite nicht ansagt. Martina Hostettler macht aus den drei Punkten einen Auftrag.

> Als Mitglied möchte ich bei einer falschen Adresse einen Hinweis und einen Weg zurück finden, damit ich nicht vor einer leeren Seite stehe.

Die Akzeptanzkriterien lauten:

1. Eine Adresse ohne Seite zeigt «Seite nicht gefunden» mit einem Link zum Katalog.
2. Der Code für den Bereich des Teams lädt erst, wenn jemand den Bereich öffnet.
3. Nach jedem Wechsel der Seite stimmt der Titel des Tabs, und der Fokus steht auf der Überschrift der neuen Seite.
:::

:::goals
Nach diesem Kapitel kannst du

- eine Route für alle unbekannten Adressen festlegen,
- einen Parameter mit einem regulären Ausdruck einschränken,
- Routen bei Bedarf laden und das Ergebnis im Build erkennen,
- die Scrollposition mit `scrollBehavior` steuern,
- nach einer Navigation Titel und Fokus setzen.
:::

## Eine Seite für unbekannte Adressen

Passt keine Route auf eine Adresse, zeigt `RouterView` nichts, und Vue Router meldet in der Konsole `No match found for location` mit dem Code `VUE_ROUTER_R0004`. Solche Adressen fängt eine Route, deren Parameter einen [eigenen regulären Ausdruck](https://router.vuejs.org/guide/essentials/dynamic-matching.html#catch-all-404-not-found-route) hat. Üblich ist der Pfad `/:pathMatch(.*)*`.

::playground{dir="examples/06-routing/not-found"}

`(.*)` passt auf jeden Text, auch über mehrere Abschnitte der Adresse. Das Sternchen danach macht den Parameter optional und wiederholbar, und `route.params.pathMatch` enthält die Abschnitte als Array, für `/vereinsabend/2026` also `["vereinsabend", "2026"]`. Die Route darf irgendwo in der Liste stehen, denn die [Reihenfolge der Routen spielt keine Rolle](https://router.vuejs.org/guide/essentials/route-matching-syntax.html).

Derselbe Mechanismus schränkt einen Parameter ein. `/items/:id(\\d+)` passt nur auf Ziffern, `/items/abc` landet auf der Seite für unbekannte Adressen. Die doppelten Backslashes braucht es, weil der Pfad in einem String von JavaScript steht. Eine Nummer, zu der es kein Ding gibt, erkennt dagegen erst die Seite selbst, denn die Liste der Dinge kennt der Router nicht.

## Routen bei Bedarf laden

Ein `import` am Anfang einer Datei lädt eine Komponente beim Start der App. Schreibt eine Route stattdessen eine Funktion mit `import()`, lädt der Router die Komponente erst beim ersten Besuch und behält sie danach. Vue Router [empfiehlt das für alle Routen](https://router.vuejs.org/guide/advanced/lazy-loading.html).

```js
{
  path: '/team',
  // The code of the team area loads only when someone opens it
  component: () => import('@/views/TeamView.vue'),
},
```

Vite legt jede so geladene Komponente beim Build in eine eigene Datei. Im Übungsprojekt zeigt `npm run build` danach eine zusätzliche Zeile für den Bereich des Teams, gekürzt etwa so.

```text
dist/index.html                    0.40 kB
dist/assets/index-tJDboEPA.css     1.02 kB
dist/assets/TeamView-toIM6wF9.js   0.27 kB
dist/assets/index-Di6fJri9.js     95.09 kB
```

Die Zeichen nach dem Bindestrich und die Grössen sehen bei dir anders aus. Im Tab «Network» der Entwicklertools erscheint die Datei erst, wenn du den Bereich öffnest. Der Playground lädt dagegen alle Dateien eines Beispiels auf einmal, dort ist der Unterschied nicht zu sehen. Die Fallbeispiel-App lädt den Bereich des Teams bei Bedarf. Die übrigen Seiten sind klein und gehören fast alle zum ersten Besuch.

## Die Scrollposition

Beim Wechsel der Seite bleibt die Scrollposition, wo sie war, denn der Browser lädt keine neue Seite. Die Option `scrollBehavior` des Routers legt fest, wohin es nach einer Navigation geht.

::playground{dir="examples/06-routing/scroll-behavior"}

Im Beispiel beginnt die Seite eines Dings oben, auch wenn du weit unten in der Liste geklickt hast. `savedPosition` gibt es [nur bei Zurück und Vorwärts](https://router.vuejs.org/guide/advanced/scroll-behavior.html) in der History des Browsers. Dann kehrt eine Seite an die alte Stelle zurück, jede andere beginnt oben. Die History im Speicher des Playgrounds merkt sich keine Positionen, den Zurück-Knopf mit der gespeicherten Position probierst du darum in der Fallbeispiel-App aus.

## Titel und Fokus nach der Navigation

`router.afterEach` läuft nach jeder Navigation und kann sie nicht mehr aufhalten. Damit setzt die App den Titel des Tabs aus einem Feld `title` in `meta`. Das dritte Argument `failure` meldet eine Navigation, die abgebrochen wurde oder zur aktuellen Seite führte, und dann ändert die App nichts.

::playground{dir="examples/06-routing/title-and-focus"}

Bei einer SPA lädt der Browser keine neue Seite, und ein Screenreader bemerkt den Wechsel nicht von selbst. In einer [Nutzerstudie von Gatsby](https://v2.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing) mit Menschen mit Behinderungen schnitt der Fokus auf der Überschrift der neuen Seite am besten ab. Die Überschrift bekommt dafür `tabindex="-1"`, damit sie den Fokus annehmen kann, ohne in der Reihenfolge der Tabulatortaste zu erscheinen. Gesetzt wird der Fokus nach `await nextTick()`, denn `afterEach` läuft, bevor Vue die neue Seite rendert. Beim ersten Laden steht `from` auf `START_LOCATION`, dann bleibt der Fokus, wo der Browser ihn hat.

Die Fallbeispiel-App fragt vorher, ob die neue Seite den Fokus schon selbst in `main` gesetzt hat. Der Katalog tut das mit seinem Suchfeld aus [Kapitel 5.3](../../reactivity/lifecycle/) und behält es. Die Seite eines Dings setzt ihren Titel selbst, denn den Namen des Dings kennt erst sie. [Kapitel 8.5](../../architecture/accessibility/) kommt auf weitere Techniken zurück, etwa den Link zum Überspringen der Navigation und den Fokus auf der Karte nach dem Zurück-Knopf.

## Im Code

Jede Frage entfernt aus einem Beispiel etwas, das dieses Kapitel eingeführt hat, von der Route für unbekannte Adressen bis zu `nextTick`. Überleg dir zuerst, was ohne dieses Stück geschieht.

1. Nimm im ersten Beispiel die Route für unbekannte Adressen weg und klick auf «Ein alter Link». Was meldet die Konsole, und was zeigt die Seite?
2. Ändere im selben Beispiel den Link auf `/vereinsabend`. Was enthält `pathMatch` jetzt?
3. Scroll im Beispiel mit der langen Liste nach unten und öffne ein Ding. Nimm danach `scrollBehavior` weg und wiederhole es. Wo beginnt die Seite des Dings?
4. Nimm im Beispiel zu Titel und Fokus die Zeile mit `await nextTick()` weg. Wo steht der Fokus nach einem Wechsel der Seite?

:::solution[Antworten]
1. Die Konsole meldet `No match found for location` mit dem Code `VUE_ROUTER_R0004`, und unter der Adresse bleibt die Seite leer, denn keine Route passt.
2. Das Array `["vereinsabend"]` mit einem einzigen Abschnitt.
3. Mit `scrollBehavior` beginnt sie oben. Ohne bleibt die Scrollposition der Liste, und die Seite beginnt weiter unten, weil der Browser beim Wechsel nicht neu lädt.
4. Auf keinem Element der Seite, `document.activeElement` ist danach `body`. Ohne `nextTick` findet der Code noch die Überschrift der alten Seite, und die verschwindet gleich darauf mitsamt dem Fokus. Der Titel stimmt trotzdem, denn er braucht das DOM nicht.
:::

## Aufgaben

In den Aufgaben setzt du die drei Punkte aus dem Auftrag um, von der Seite für unbekannte Adressen bis zum Fokus. Du findest das Projekt im Kursrepo im Ordner `exercises/06-routing/lazy-404/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Ergänze eine Route für alle unbekannten Adressen mit dem Namen `not-found`. Sie zeigt `NotFoundView` und hat im Feld `meta` den Titel «Seite nicht gefunden». Auch `/items/abc` landet danach dort.

:::solution[Lösung]
::code{file="exercises/06-routing/lazy-404/solution/{lang}/src/router/index.js" lines="26-27"}

Die Route für ein Ding hat schon `(\\d+)` und passt nur auf Ziffern. Für `/items/abc` bleibt darum nur die Route für unbekannte Adressen.
:::
::::

::::exercise[Vertiefung]
Lade `TeamView` erst, wenn jemand den Bereich öffnet. Prüf danach mit `npm run build`, ob eine eigene Datei für den Bereich entsteht.

:::solution[Lösung]
::code{file="exercises/06-routing/lazy-404/solution/{lang}/src/router/index.js" lines="19-25"}

Der `import` von `TeamView` am Anfang der Datei fällt weg, sonst würde die Komponente trotz der Funktion im ersten Paket landen. Nach dem ersten Besuch ersetzt der Router die Funktion durch die geladene Komponente.
:::
::::

::::exercise[Knobelei]
Setz nach jeder Navigation den Titel des Tabs auf den Titel aus `meta` mit dem Zusatz ` · Lorraine Commons` dahinter. Setz ausserdem den Fokus auf die Überschrift `h1` der neuen Seite, nicht aber beim ersten Laden. Die Überschriften brauchen dafür `tabindex="-1"`.

:::solution[Lösung]
::code{file="exercises/06-routing/lazy-404/solution/{lang}/src/router/index.js" lines="31-41"}

`START_LOCATION` kommt aus `vue-router`, `nextTick` aus `vue`. In allen Seiten steht die Überschrift jetzt als `<h1 tabindex="-1">`.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Eine Route lädt ihre Komponente mit `defineAsyncComponent`. | In eine Route gehört eine einfache Funktion mit `import()`, keine asynchrone Komponente. |
| Der Fokus landet nach einem Wechsel nirgends. | Die Überschrift braucht `tabindex="-1"`, und der Fokus wartet mit `nextTick` auf die neue Seite. |
| Nach dem Zurück-Knopf steht die Liste oben statt an der alten Stelle. | `scrollBehavior` gibt `savedPosition` zurück, wenn es sie gibt. |
| Die Seite eines Dings beginnt weit unten, an der Stelle, an der die Liste stand. | `scrollBehavior` gibt für neue Seiten `{ top: 0 }` zurück. |
| Trotz `() => import(...)` entsteht beim Build keine eigene Datei für den Bereich des Teams. | Ein `import` derselben Komponente am Anfang der Datei holt sie ins erste Paket. Diesen Import entfernen. |
| Ein KI-Assistent schreibt für unbekannte Adressen `path: '*'` aus Vue Router 3, und Vue Router meldet `Catch all routes ("*") must now be defined using a param with a custom regexp.` | Seit Vue Router 4 heisst die Route für alle unbekannten Adressen `/:pathMatch(.*)*`. |

## Selbstcheck

::::selfcheck
1. Was enthält `route.params.pathMatch` für die Adresse `/vereinsabend/2026`?
2. Was ändert sich im Build, wenn eine Route ihre Komponente mit `import()` lädt?
3. Wann bekommt `scrollBehavior` eine gespeicherte Position?
4. Warum setzt die App den Fokus nach einer Navigation, aber nicht beim ersten Laden?

:::solution[Antworten]
1. Das Array `["vereinsabend", "2026"]`, ein Eintrag für jeden Abschnitt der Adresse.
2. Vite legt die Komponente in eine eigene Datei, die der Browser erst beim ersten Besuch der Route lädt.
3. Nur bei Zurück und Vorwärts im Browser.
4. Beim ersten Laden beginnt der Browser oben auf der neuen Seite, wie bei jeder Website. Bei einem Wechsel in der SPA lädt keine Seite neu, und ohne Fokus bemerkt ein Screenreader den Wechsel nicht.
:::
::::

:::assignment
Die Daten der App leben noch im Browser. Eine Rückgabe an der Theke sieht nur, wer im selben Browser arbeitet, und nur bis zum Neuladen, darum holt Teil 7 die Daten vom Server des Vereins. Vorher prüfst du mit dem [Kompetenzraster](../competences/), ob du für Teil 7 bereit bist.
:::
