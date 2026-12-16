---
title: Persistenz
description: localStorage und sessionStorage, Werte als JSON, Favoriten in mehreren Tabs mit dem Event storage, ein Entwurf pro Tab, was nie in den Speicher des Browsers gehört, und die Anmeldung, die eine Sitzung lang hält.
sidebar:
  order: 4
---

:::assignment
Drei Rückmeldungen erreichen Martina Hostettler.

> Als Mitglied möchte ich meine Favoriten in jedem Tab sehen, damit ich nicht nachdenken muss, wo ich sie markiert habe.

> Als Freiwillige oder Freiwilliger an der Theke möchte ich nach dem Neuladen angemeldet bleiben, aber nicht über Nacht, damit am nächsten Tag niemand mit meiner Anmeldung arbeitet.

> Als Mitglied möchte ich eine angefangene Anfrage wiederfinden, wenn ich kurz im Katalog nachschaue, damit ich nicht alles noch einmal eingeben muss.

Die Akzeptanzkriterien lauten:

1. Favoriten überstehen ein Neuladen und sind in allen Tabs dieselben.
2. Die Anmeldung übersteht ein Neuladen und endet, wenn der Browser schliesst.
3. Eine angefangene Anfrage bleibt in ihrem Tab erhalten, auch nach dem Neuladen.
:::

:::goals
Nach diesem Kapitel kannst du

- `localStorage` und `sessionStorage` unterscheiden und Werte als JSON speichern,
- einen Store mit dem Speicher des Browsers verbinden,
- mehrere Tabs mit dem Event `storage` abgleichen,
- begründen, was nie in den Speicher des Browsers gehört,
- eine Anmeldung nach dem Neuladen beim Server erfragen.
:::

## Speicher im Browser

Ein Store lebt im Speicher der Seite und ist nach dem Neuladen leer. Für Werte, die länger halten sollen, hat der Browser die [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API) mit zwei Speichern, die sich in Reichweite und Lebensdauer unterscheiden.

| Speicher | Gilt für | Lebt bis |
|---|---|---|
| `localStorage` | alle Tabs einer Origin | jemand ihn löscht, er übersteht auch das Schliessen des Browsers |
| `sessionStorage` | einen einzelnen Tab | der Tab schliesst, ein Neuladen übersteht er |

Beide speichern nur Text, darum gehen Listen und Objekte mit `JSON.stringify` hinein und mit `JSON.parse` wieder heraus.

[Kapitel 5.2](../../reactivity/watchers/) hat den Suchtext im `localStorage` gespeichert und [Kapitel 5.4](../../reactivity/composables/) dafür das Composable `useLocalStorage` gebaut. Seit Teil 6 steht der Filter in der Adresse, im Speicher des Browsers bleiben die Favoriten.

## Favoriten im localStorage

Ein Setup Store liest beim Anlegen, was im Speicher steht, und schreibt jede Änderung zurück. Weil ein Eintrag beschädigt sein oder von einer anderen Version der App stammen kann, prüft er, ob eine Liste herauskommt.

::playground{dir="examples/07-state/local-storage"}

Die Fallbeispiel-App verwendet im Store das Composable `useLocalStorage` aus [Kapitel 5.4](../../reactivity/composables/). In diesem Teil folgt es auch Änderungen aus anderen Tabs. Ein Setup Store [kann fast jedes Composable nutzen](https://pinia.vuejs.org/cookbook/composables.html).

::code{file="case/07-state/{lang}/src/stores/favorites.js"}

## Mehrere Tabs

Ändert ein Tab einen Eintrag im `localStorage`, löst der Browser in den anderen Tabs derselben Origin das Event `storage` aus. Der Tab, der die Änderung macht, [bekommt es nicht](https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event). Das Event nennt den Schlüssel und den neuen Wert, und der Store liest ihn neu.

::playground{dir="examples/07-state/storage-event"}

Beide Beispiele dieser Seite laufen in derselben Origin und teilen sich darum den Speicher. Markierst du im ersten Beispiel einen Favoriten, folgt das zweite, denn es hört auf das Event. Das erste Beispiel folgt dem zweiten erst nach einem Neustart.

Das Composable `useLocalStorage` der Fallbeispiel-App hört ebenfalls auf `storage` und meldet seinen Listener mit `onScopeDispose` wieder ab. Vue ruft die Funktion, die `onScopeDispose` registriert, auf, wenn der Bereich endet, in dem das Composable läuft. In einer Komponente ist das ihr Ende, in einem Store dessen Abbau mit `$dispose()`. `onUnmounted` gehört dagegen nur zu Komponenten, in einem Store warnt Vue, dass es keine aktive Komponente findet.

## Ein Entwurf pro Tab

Ein angefangenes Formular gehört in den `sessionStorage`. Es übersteht das Neuladen, bleibt aber im Tab, in dem jemand es angefangen hat, und verschwindet, wenn der Tab schliesst.

::playground{dir="examples/07-state/session-draft"}

Ein leeres Formular löscht den Entwurf, und nach dem Senden ist das Formular leer. In der Fallbeispiel-App ersetzt der Entwurf die Rückfrage beim Verlassen aus [Kapitel 6.4](../../routing/navigation-guards/), denn wer die Seite verlässt, findet die Eingaben bei der Rückkehr wieder.

## Nichts Geheimes im Speicher

Was im Speicher des Browsers steht, kann jedes Skript der Seite lesen. Das [HTML5 Security Cheat Sheet von OWASP](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html) warnt, dass ein Angreifer über eine einzige XSS-Lücke alle Daten dieser Speicher auslesen kann, und rät, keine sensiblen Daten darin abzulegen. Passwörter, API-Schlüssel und Session-IDs gehören darum nie hinein, auch nicht in den `sessionStorage`.

Die Kurs-API hält die Anmeldung deshalb in einem Cookie mit `HttpOnly`. JavaScript kann ein solches Cookie [nicht lesen](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie), `fetch` schickt es aber mit. Ohne Ablaufdatum ist es ein Session-Cookie, das endet, wenn der Browser schliesst. Viele Browser stellen Tabs beim nächsten Start wieder her und Session-Cookies mit ihnen. Eine echte Anmeldung läuft darum zusätzlich auf dem Server nach einigen Stunden ab, die Kurs-API verzichtet darauf.

Das Attribut `SameSite=Strict` schickt das Cookie nur bei HTTP-Anfragen mit, die von derselben Website ausgehen. Eine fremde Seite kann so keine Anfrage an die Kurs-API auslösen, die mit der Anmeldung eines Mitglieds läuft, etwa eine Reservationsanfrage in seinem Namen. Diesen Angriff nennt man Cross-Site Request Forgery, kurz CSRF.

![Wie lange Daten im Browser bleiben. Vier Balken über einem Zeitstrahl mit sechs nummerierten Ereignissen, Seite laden, neu laden, zweiter Tab, Tab schliessen, Browser schliessen und Browser öffnen. Ein Store im Speicher reicht bis zum Neuladen. sessionStorage bleibt beim Neuladen, gehört nur zu diesem Tab und endet, wenn er sich schliesst. Ein Cookie ohne Ablauf gilt für alle Tabs und endet, wenn der Browser schliesst. localStorage gilt für alle Tabs und ist nach dem nächsten Öffnen noch da.](../../../assets/figures/de/p7c4-storage-lifetime.svg)

## Die Anmeldung nach dem Neuladen

Nach dem Neuladen ist der Store der Anmeldung leer, das Cookie aber noch da. Die App fragt darum beim Start die Kurs-API mit `GET /session`, wer angemeldet ist. Die Action merkt sich ihr Promise, so fragt sie nur einmal, auch wenn App und Guard sie beide aufrufen.

::code{file="case/07-state/{lang}/src/stores/auth.js" lines="12-19"}

Der Guard für den Bereich des Teams wartet auf diese Antwort. Sonst würde er ein angemeldetes Teammitglied nach dem Neuladen von `/team` auf die Anmeldung schicken, weil der Store die Antwort noch nicht kennt.

::code{file="case/07-state/{lang}/src/router/index.js" lines="48-56"}

## Im Code

Für diese Fragen brauchst du neben dem Playground die Entwicklertools und einen zweiten Tab. Überleg dir zu jeder, welcher Speicher beteiligt ist.

1. Markiere im ersten Beispiel zwei Favoriten und ändere danach etwas im Code, damit die Vorschau neu startet. Was bleibt?
2. Öffne diese Seite in einem zweiten Tab und markiere dort einen Favoriten. Was zeigen die Beispiele im ersten Tab?
3. Tipp im Beispiel mit dem Entwurf eine Notiz, starte die Vorschau neu und öffne die Seite danach in einem neuen Tab. Wo steht die Notiz?
4. Schreib im ersten Beispiel in den Entwicklertools unter «Application» den Wert `{` in den Eintrag `lorraine-commons-favorites` und starte die Vorschau neu. Was zeigt die Seite?

:::solution[Antworten]
1. Beide Favoriten bleiben markiert, und die Zahl steht auf 2. Der Store liest beim Anlegen den `localStorage`, in den der Watcher jede Änderung geschrieben hat.
2. Das zweite Beispiel zeigt den neuen Favoriten sofort, denn es hört auf das Event `storage`. Das erste bleibt beim alten Stand, bis seine Vorschau neu startet.
3. Nach dem Neustart steht die Notiz wieder im Formular, denn der `sessionStorage` übersteht das Neuladen. Im neuen Tab ist das Formular leer, der Entwurf gehört zum ersten Tab.
4. `Favoriten: 0` und kein markierter Knopf. `JSON.parse` scheitert an `{`, und `read` nimmt dann die leere Liste.
:::

## Aufgaben

In den Aufgaben erfüllst du die Wünsche zu den Favoriten und zum Formular, die Anmeldung nach dem Neuladen zeigt die Fallbeispiel-App. Du findest das Projekt im Kursrepo im Ordner `exercises/07-state/persistence/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Der Store `favorites` vergisst die Favoriten beim Neuladen. Lies sie beim Anlegen aus dem `localStorage` unter dem Schlüssel `lorraine-commons-favorites` und schreib jede Änderung als JSON zurück. Ein beschädigter Eintrag zählt wie keiner.

:::solution[Lösung]
::code{file="exercises/07-state/persistence/solution/{lang}/src/stores/favorites.js" lines="4-21"}

`JSON.parse(null)` ergibt `null`, und `Array.isArray` lässt dann wie bei einem beschädigten Eintrag die leere Liste gelten. `deep: true` braucht es, falls jemand die Liste mit `push` ändert.
:::
::::

::::exercise[Vertiefung]
Ein zweiter Tab ändert die Favoriten, und der erste merkt es nicht. Lass den Store auf das Event `storage` hören und die Favoriten neu lesen, wenn sich sein Schlüssel ändert.

:::solution[Lösung]
::code{file="exercises/07-state/persistence/solution/{lang}/src/stores/favorites.js" lines="23-26"}

Ein Store lebt, solange die App läuft, darum muss er den Listener nicht wieder entfernen. Ein Composable, das auch in Komponenten läuft, entfernt ihn mit `onScopeDispose`, wie das Composable der Fallbeispiel-App.
:::
::::

::::exercise[Knobelei]
Die Seite eines Dings hält einen Entwurf des Formulars im `sessionStorage` unter `lorraine-commons-draft-` und der Nummer des Dings. Nach dem Neuladen steht er wieder im Formular, und nach dem Senden ist er weg.

:::solution[Lösung]
::code{file="exercises/07-state/persistence/solution/{lang}/src/views/ItemView.vue" lines="12-37"}

Der Router behält die Seite, wenn nur die Nummer wechselt, wie in [Kapitel 6.2](../../routing/params-and-query/). Der Watcher auf `key` holt dann den Entwurf des neuen Dings.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Aus dem Speicher kommt `[object Object]`. | Der Speicher nimmt nur Text. Werte mit `JSON.stringify` speichern und mit `JSON.parse` lesen. |
| Ein beschädigter Eintrag lässt die App beim Start abstürzen. | `JSON.parse` in `try` und `catch` setzen und die Form des Werts prüfen. |
| Ein Tab merkt nichts von den Änderungen eines anderen. | Auf das Event `storage` hören. Der Tab, der schreibt, bekommt es nicht. |
| Ein Passwort oder eine Session-ID steht im `localStorage`. | Nie. Eine Anmeldung gehört in ein Cookie mit `HttpOnly`, das der Server setzt. |
| Ein KI-Assistent speichert das ganze Mitglied im `localStorage`, damit es nach dem Neuladen angemeldet bleibt. | Ob jemand angemeldet ist, weiss der Server. Die App fragt ihn nach dem Neuladen. |

## Selbstcheck

::::selfcheck
1. Worin unterscheiden sich `localStorage` und `sessionStorage`?
2. Wann löst der Browser das Event `storage` aus, und wann nicht?
3. Warum gehört eine Session-ID nicht in den Speicher des Browsers?
4. Warum wartet der Guard nach dem Neuladen auf die Kurs-API?

:::solution[Antworten]
1. `localStorage` teilen alle Tabs einer Origin, und er übersteht das Schliessen des Browsers. `sessionStorage` gehört zu einem Tab und endet mit ihm.
2. In den anderen Tabs derselben Origin, wenn ein Tab einen Eintrag ändert. Der Tab, der schreibt, bekommt es nicht.
3. Jedes Skript der Seite kann den Speicher lesen, und eine einzige XSS-Lücke reicht, um sie zu stehlen. Ein Cookie mit `HttpOnly` bleibt für Skripte unsichtbar.
4. Nach dem Neuladen ist der Store leer, und erst die Antwort auf `GET /session` sagt, wer angemeldet ist. Ohne Warten käme ein angemeldetes Teammitglied auf die Anmeldung.
:::
::::

:::assignment
Martina Hostettler will die App im Verein zeigen, sobald sie öffentlich läuft, und dorthin führt der freiwillige Teil 8. Mit Teil 7 ist der Stoff der Prüfung komplett, und mit dem [Kompetenzraster](../competences/) prüfst du, wo du stehst. Wer wissen will, wie Bibliotheken Daten vom Server zwischenspeichern, liest den [Exkurs zu Server-State-Bibliotheken](../server-state/).
:::
