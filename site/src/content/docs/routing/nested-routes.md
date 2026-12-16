---
title: Verschachtelte Routen und Layouts
description: Kindrouten mit children, ein Layout mit eigener RouterView, die leere Kindroute als Startseite eines Bereichs, aktive und genau aktive Links und benannte Views.
sidebar:
  order: 3
---

:::assignment
Das Team an der Theke braucht einen eigenen Bereich in der App.

> Als Freiwillige oder Freiwilliger an der Theke möchte ich die Ausleihen und die Rückgaben unter einer gemeinsamen Adresse finden, damit ich schnell zwischen den beiden wechseln kann.

Die Akzeptanzkriterien lauten:

1. Unter `/team` stehen die Dinge, die ausgeliehen sind, die nächste Rückgabe zuerst.
2. Unter `/team/returns` erfasst das Team eine Rückgabe. Der Katalog zeigt das Ding danach als verfügbar.
3. Beide Seiten teilen eine Überschrift und eine Navigation, die zeigt, wo man ist.
:::

:::goals
Nach diesem Kapitel kannst du

- Kindrouten mit `children` festlegen,
- ein Layout mit einer eigenen `RouterView` bauen,
- eine Kindroute mit leerem Pfad als Startseite eines Bereichs einsetzen,
- aktive und genau aktive Links unterscheiden,
- mit benannten Views mehrere Komponenten auf eine Route verteilen.
:::

## Kindrouten

Eine Route kann Kindrouten haben. Sie stehen in `children` und ihre Pfade hängen am Pfad der Elternroute, `returns` unter `/team` ergibt `/team/returns`. Die Komponente der Elternroute erscheint in der `RouterView` von `App`. Die Komponente der Kindroute erscheint in einer zweiten `RouterView` in der Elternkomponente.

::playground{dir="examples/06-routing/nested-routes"}

Die Kindroute mit dem leeren Pfad `''` gehört zur Adresse `/team` selbst und ist die Startseite des Bereichs. Ohne sie würde `/team` nur die Überschrift und eine leere Stelle zeigen. Ein Kindpfad mit `/` am Anfang [gilt ab der Wurzel](https://router.vuejs.org/guide/essentials/nested-routes.html), darum stehen Kindpfade ohne Schrägstrich.

## Layouts

Die Elternkomponente eines Bereichs ist sein Layout. `TeamLayout` hat die Überschrift und die Navigation, die alle Seiten des Teams teilen. Dazu kommt eine `RouterView` für die Seite, die gerade offen ist. Wechselt jemand von den Ausleihen zu den Rückgaben, bleibt das Layout stehen und nur der Inhalt darin wechselt.

![Die Routen der Fallbeispiel-App. Ein Baum mit App und ihrer RouterView oben. Darunter hängen die Routen / mit CatalogView, /items/\:id mit ItemView, /favorites mit FavoritesView, /association mit AssociationView, /login mit LoginView, die Catch-all-Route mit NotFoundView und /team mit TeamLayout. TeamLayout hat eine eigene RouterView mit den Kindrouten für die Ausleihen und die Rückgaben. Die Karte von /team trägt den Hinweis «nur Team», die drei Karten des Teams sind gestrichelt, weil sie erst bei Bedarf laden. Neben der Catch-all-Route steht, dass sie alle anderen Adressen fängt.](../../../assets/figures/de/p6c3-route-tree.svg)

Die Abbildung zeigt alle Routen der Fallbeispiel-App nach diesem Teil. Die gestrichelten Karten laden erst bei Bedarf und für den Bereich des Teams braucht es eine Anmeldung. Beides kommt in [Kapitel 6.4](../navigation-guards/) und [6.5](../lazy-loading-and-404/).

## Aktive und genau aktive Links

Vue Router unterscheidet zwei Stufen, mit denen ein Link zur aktuellen Route passt.

| Klasse oder Attribut | Der Link bekommt sie, wenn … | Im Beispiel auf den Rückgaben |
|---|---|---|
| `router-link-active` | die aktuelle Route seine Route ist oder unter ihr liegt | «Team» im Kopf, «Ausleihen» und «Rückgaben» |
| `router-link-exact-active` | die aktuelle Route genau seine Route ist | nur «Rückgaben» |
| `aria-current="page"` | er genau aktiv ist | nur «Rückgaben» |

«Ausleihen» zeigt auf die leere Kindroute und gilt darum auf allen Seiten des Bereichs als aktiv. Die Navigation im Kopf gestaltet `router-link-active`, damit «Team» im ganzen Bereich hervorgehoben bleibt. Die Navigation im Bereich gestaltet dagegen `router-link-exact-active`, sonst wäre «Ausleihen» auch auf den Rückgaben hervorgehoben.

## Benannte Views

Eine Seite kann mehr als eine Stelle für Komponenten haben, etwa eine Spalte neben dem Inhalt. Eine `RouterView` mit einem Namen ist eine solche zweite Stelle. Eine Route füllt sie mit `components` statt `component`, einem Objekt mit einer Komponente für jeden Namen und `default` für die `RouterView` ohne Namen.

::playground{dir="examples/06-routing/named-views"}

Im Katalog bleibt die Spalte leer, denn seine Route hat nichts für sie. Benannte Views lohnen sich, wenn mehrere Routen dieselbe Seite mit verschiedenen Teilen füllen. Die Fallbeispiel-App braucht keine, die Knobelei zeigt sie trotzdem einmal im Einsatz.

## Daten für die Seiten des Routers

Bis Teil 5 gab `App` den Seiten ihre Daten als Props. Jetzt rendert `RouterView` die Seiten und `App` reicht ihnen keine Props mehr weiter. In der Fallbeispiel-App stellt `App` darum den Katalog, die Favoriten und das angemeldete Mitglied mit `provide` bereit, wie das Mitglied in [Kapitel 4.5](../../components/provide-and-inject/).

::code{file="case/06-routing/{lang}/src/App.vue" lines="34-43"}

Jede Seite holt sich mit `inject`, was sie braucht. Die Seite für Rückgaben liest etwa mit `const { items, markReturned } = inject(catalogKey)` den Katalog und die Funktion, mit der sie ein Ding als verfügbar markiert. Weil `App` die Liste mit `readonly` herausgibt, ändert keine Seite den Katalog an `markReturned` vorbei. Bis Teil 7 gilt eine Rückgabe nur im eigenen Browser. Dann geht sie an den Server des Vereins, den gemeinsamen Zustand hält Pinia.

## Im Code

Drei Fragen spielen mit dem Beispiel der Kindrouten, die vierte mit den benannten Views. Achte jeweils darauf, welche `RouterView` was zeigt.

1. Öffne im Beispiel mit den Kindrouten die Rückgaben. Welche Links sind fett, welche unterstrichen und warum?
2. Nimm `RouterView` aus `TeamLayout`. Was zeigt `/team` jetzt?
3. Schreib den Pfad der Rückgaben als `/returns` und pass den Link im Layout an. Unter welcher Adresse erscheinen die Rückgaben und erscheint das Layout noch?
4. Öffne im Beispiel mit den benannten Views abwechselnd den Katalog und das Team. Was geschieht mit der Spalte?

:::solution[Antworten]
1. Fett ist «Team» im Kopf, denn die Rückgaben liegen unter `/team` und der Kopf gestaltet `router-link-active`. Unterstrichen ist nur «Rückgaben», der genau aktive Link. «Ausleihen» trägt zwar auch `router-link-active`, das Layout gestaltet aber nur `router-link-exact-active`.
2. Nur die Überschrift und die Navigation des Bereichs, die Liste der Ausleihen fehlt. Die Kindroute passt weiterhin, aber ihre Komponente hat keinen Platz mehr.
3. Unter `/returns`. Das Layout erscheint weiterhin darüber, denn die Route bleibt ein Kind von `/team`. Die Adresse `/team/returns` findet dagegen keine Route mehr und die Konsole meldet `No match found for location`.
4. Beim Team erscheinen die Hinweise in der Spalte, beim Katalog verschwinden sie wieder, denn nur die Route `/team` hat eine Komponente für `aside`.
:::

## Aufgaben

In den Aufgaben baust du den Bereich des Teams mit seinem Layout, zwei Kindseiten und einer Spalte für Hinweise. Du findest das Projekt im Kursrepo im Ordner `exercises/06-routing/nested-routes/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Mach aus der flachen Seite `TeamView` das Layout `TeamLayout` mit der Überschrift «Team an der Theke» und einer `RouterView`. Verschieb die Liste der Ausleihen mit ihrer Überschrift in `TeamLoansView`. In `src/router/index.js` bekommt `/team` das Layout als Komponente und eine Kindroute mit leerem Pfad und dem Namen `team-loans`.

:::solution[Lösung]
::code{file="exercises/06-routing/nested-routes/solution/{lang}/src/views/TeamLoansView.vue"}

In `src/router/index.js` bekommt die Route `/team` die Komponente `TeamLayout` und `children: [{ path: '', name: 'team-loans', component: TeamLoansView }]`. `TeamLayout` besteht aus der Überschrift und `<RouterView />` darunter, an dieser Stelle zeigt es `TeamLoansView`.
:::
::::

::::exercise[Vertiefung]
Ergänze die Kindroute `returns` mit dem Namen `team-returns` für `TeamReturnsView` und im Layout eine Navigation `<nav class="team-nav">` mit Links zu «Ausleihen» und «Rückgaben». Der Link zur aktuellen Seite des Bereichs ist fett.

:::solution[Lösung]
::code{file="exercises/06-routing/nested-routes/solution/{lang}/src/views/TeamLayout.vue"}

In `children` kommt `{ path: 'returns', name: 'team-returns', component: TeamReturnsView }` dazu. Der Selektor prüft `aria-current`, das nur der genau aktive Link hat. Mit `router-link-active` wäre der Link zu den Ausleihen auch auf den Rückgaben fett, weil er auf die leere Kindroute zeigt.
:::
::::

::::exercise[Knobelei]
Neben allen Seiten des Teams soll `TeamHints` in einer eigenen Spalte stehen, im Katalog aber nicht. Ergänze in `App.vue` eine `RouterView` mit dem Namen `aside` und gib der Route `/team` die Hinweise als zweite Komponente.

:::solution[Lösung]
::code{file="exercises/06-routing/nested-routes/solution/{lang}/src/App.vue" lines="13-19"}

In der Route ersetzt `components: { default: TeamLayout, aside: TeamHints }` die einzelne Komponente. Die Kindrouten erben die Spalte, weil sie zur Elternroute gehört. Die Route des Katalogs hat keine Komponente für `aside` und die benannte `RouterView` bleibt dort leer.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Auf einer Kindroute erscheint nur das Layout. | Im Layout fehlt `<RouterView />`. |
| Unter `/team` bleibt der Platz für die Seite leer. | Eine Kindroute mit leerem Pfad `''` zeigt die Startseite des Bereichs. |
| Eine Kindseite liegt unter `/returns` statt unter `/team/returns`. | Den Kindpfad ohne `/` am Anfang schreiben, sonst gilt er ab der Wurzel. |
| Der Link zur Startseite des Bereichs bleibt auf allen Seiten hervorgehoben. | In der Navigation des Bereichs `router-link-exact-active` oder `aria-current` gestalten. |
| Ein KI-Assistent schaltet die Seiten des Bereichs mit `v-if` und einer Variablen um. | Mit Kindrouten hat jede Seite eine eigene Adresse, die man teilen und neu laden kann. |

## Selbstcheck

::::selfcheck
1. Wo erscheint die Komponente einer Kindroute?
2. Wozu dient eine Kindroute mit leerem Pfad?
3. Worin unterscheiden sich `router-link-active` und `router-link-exact-active`?
4. Woher bekommen die Seiten des Routers in der Fallbeispiel-App ihre Daten?

:::solution[Antworten]
1. In der `RouterView` der Elternkomponente, also im Layout des Bereichs.
2. Sie zeigt die Startseite des Bereichs unter der Adresse der Elternroute selbst.
3. Aktiv ist ein Link auch, wenn die aktuelle Route unter seiner liegt. Genau aktiv ist nur der Link zur aktuellen Seite und nur er bekommt `aria-current="page"`.
4. `App` stellt Katalog, Favoriten und Mitglied mit `provide` bereit und jede Seite holt sie sich mit `inject`.
:::
::::

:::assignment
Martina Hostettler meldet zwei Probleme. Den neuen Bereich kann jedes Mitglied öffnen. Ein Mitglied hat ein halb ausgefülltes Formular verloren, weil es auf einen Link geklickt hat.
:::
