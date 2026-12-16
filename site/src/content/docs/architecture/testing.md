---
title: Testen
description: Arten von Tests, Funktionen mit Vitest, Komponenten mit Vue Test Utils, Stores und Composables mit ersetztem fetch, die ganze App im Test, Tests, die sich lohnen, sowie Mutanten, die die Tests selbst prüfen.
sidebar:
  order: 4
---

:::assignment
Martina Hostettler meldet einen alten Fehler. Nach einer Änderung an den Regeln nimmt die App wieder Anfragen an, deren erster Tag schon vorbei ist.

> Als Vorstand möchte ich, dass ein behobener Fehler nicht zurückkommt, damit sich Mitglieder und Team auf die Regeln der App verlassen können.

Der Freiwillige findet in den Tests der App keinen, der einen Tag in der Vergangenheit prüft. Die Akzeptanzkriterien lauten:

1. Die Regeln einer Anfrage haben Tests, die jeden Fehler bemerken, der schon einmal aufgetreten ist.
2. Komponenten haben Tests, die prüfen, was jemand sieht und was die Komponente meldet.
3. Stores haben Tests, die eine Antwort der API vorgeben, ohne Server.
:::

:::goals
Nach diesem Kapitel kannst du

- Arten von Tests und ihren Zweck unterscheiden,
- Funktionen mit Vitest testen,
- Komponenten mit Vue Test Utils über ihr Verhalten testen,
- Stores und Composables testen und `fetch` dabei ersetzen,
- deine Tests mit Mutanten prüfen und entscheiden, was sich zu testen lohnt.
:::

## Arten von Tests

Die [Vue-Dokumentation](https://vuejs.org/guide/scaling-up/testing.html) unterscheidet drei Arten von Tests und empfiehlt für jede ein Werkzeug.

| Art | Prüft | Werkzeug |
|---|---|---|
| Unit-Test | eine Funktion, ein Composable oder einen Store für sich, mit bekannten Eingaben und erwarteten Ergebnissen | Vitest |
| Komponententest | eine Komponente, was sie darstellt und meldet und wie sie auf Eingaben reagiert | Vitest mit Vue Test Utils |
| End-to-End-Test | Abläufe über mehrere Seiten der ganzen App in einem echten Browser | Playwright oder Cypress |

Je weiter unten in der Tabelle, desto mehr prüft ein Test auf einmal und desto langsamer läuft er. Alle Übungsprojekte dieses Kurses haben Tests, die du seit Teil 0 mit `npm test` startest, ab Teil 3 auch Komponententests.

## Eine Funktion testen

Ein Test ruft eine Funktion mit bekannten Werten auf und vergleicht ihr Ergebnis mit `expect`. Mit `describe` fasst du Tests zusammen und `it` beschreibt jeden Test in einem Satz, der in der Meldung erscheint, wenn er scheitert. Die Regeln einer Anfrage haben in der Fallbeispiel-App jetzt einen Test für den Fehler, der zurückgekommen ist.

::code{file="case/08-architecture/{lang}/tests/reservation.test.js" lines="17-33"}

Der Tag steht als Argument im Test, darum gibt der Test morgen dasselbe Ergebnis wie heute. Der zweite Test prüft zehn Tage, eine falsche Grenze von acht oder neun Tagen bemerkt er nicht. Grenzen prüft ein Test darum auf beiden Seiten, gerade noch erlaubt und gerade nicht mehr.

## Eine Komponente testen

Vue Test Utils zeigt eine Komponente mit `mount`, findet Elemente mit `find`, füllt Felder mit `setValue` und löst Events mit `trigger` aus. `setValue` und `trigger` geben ein Promise zurück. Vue sammelt Änderungen und aktualisiert das DOM kurz danach auf einmal, darum steht der neue Stand erst nach `await` im DOM. Was eine Komponente gemeldet hat, steht in `emitted`.

::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-2.test.js" lines="6-25"}

Ein Komponententest prüft die [öffentliche Schnittstelle](https://vuejs.org/guide/scaling-up/testing.html#component-testing), also Props, Slots und Events. Dazu prüft er, was danach im DOM steht. Interne Variablen prüft er nicht, sonst bricht er bei jedem Umbau, auch wenn die Komponente noch tut, was sie soll. Ein Schnappschuss des HTML allein sagt nicht, ob die Komponente richtig arbeitet, denn er hält nur fest, wie sie einmal aussah.

## Einen Store testen und fetch ersetzen

Ein Store braucht für jeden Test ein frisches Pinia, wie in [Kapitel 7.2](../../state/pinia/). `fetch` ersetzt der Test mit `vi.stubGlobal` durch eine Funktion von `vi.fn`, die eine vorbereitete Antwort liefert und jeden Aufruf notiert. So prüft er Adresse, Methode, Kopfzeilen und Inhalt, ohne dass ein Server läuft.

::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-3.test.js" lines="1-27"}

`vi.unstubAllGlobals` stellt nach jedem Test das echte `fetch` wieder her, sonst wirkt die Attrappe in den nächsten Test hinein.

## Composables testen

Ein Composable, das nur `ref`, `computed` und `watch` verwendet, ruft ein Test direkt auf und prüft die zurückgegebenen Refs, wie die Tests zu [Kapitel 5.4](../../reactivity/composables/). Hooks des Lebenszyklus wie `onMounted` und `inject` funktionieren dagegen nur, während Vue eine Komponente aufbaut. Ein Composable, das sie verwendet, braucht im Test eine Komponente als [Wirt](https://vuejs.org/guide/scaling-up/testing.html#testing-composables). Die Fallbeispiel-App hat dafür eine kleine Hilfsfunktion nach dem Vorbild der Vue-Dokumentation.

::code{file="case/08-architecture/{lang}/tests/with-setup.js"}

`withSetup` legt eine App an, deren einzige Komponente das Composable in `setup` aufruft. Die Werte für `inject` stellt die Funktion bereit, bevor sie die App einhängt, denn `inject` liest sie, während `setup` läuft. Sie gibt das Ergebnis und die App zurück, damit der Test die App am Ende mit `unmount` abbauen kann.

::code{file="case/08-architecture/{lang}/tests/composables.test.js" lines="13-41"}

Der erste Test gibt `useApi` eine Attrappe der API und prüft, dass das Composable genau diese bekommt. Der dritte baut die App mit `unmount` ab. `useLocalStorage` meldet mit `onScopeDispose` eine Funktion an, die seinen Listener für andere Tabs entfernt. Vue ruft sie auf, wenn es den Effect Scope der Komponente beendet, den Bereich, der ihre Watcher und Aufräumfunktionen sammelt. Das geschieht beim Abbauen, danach hört das Composable nicht mehr auf andere Tabs.

## Die App im Test

Die Tests der Fallbeispiel-App zeigen die ganze App mit Router, Pinia und der API und ersetzen nur `fetch` durch eine Attrappe der Kurs-API in `tests/fake-api.js`. Eine Hilfsfunktion führt zu einer Adresse, wie nach dem Eintippen im Browser.

::code{file="case/08-architecture/{lang}/tests/visit.js" lines="14-38"}

Am Ende wartet `visit` mit `flushPromises` aus Vue Test Utils. Die Funktion führt alle Promises aus, die schon erfüllt sind, etwa die Antworten der Attrappe. Dann wartet sie, bis Vue das DOM aktualisiert hat. Ein `await` vor `trigger` wartet nur auf eine Aktualisierung des DOM. Kommt eine Antwort der API erst danach, sieht der Test sie ohne `flushPromises` noch nicht.

Solche Tests prüfen das Zusammenspiel von Seiten, Stores und Router und brauchen trotzdem keinen Browser. Sie laufen in happy-dom, einer Nachbildung des Browsers in Node, die nichts zeichnet. Ob ein Knopf sichtbar über einem anderen liegt, prüft erst ein End-to-End-Test.

## Tests, die sich lohnen

Am meisten bringen Tests für Regeln mit Grenzen, für Fehlerzustände und für das, was Mitglieder sehen. Ebenso viel bringt ein Test für jeden Fehler, der schon einmal aufgetreten ist. Ein solcher Test entsteht am besten vor der Korrektur. Er scheitert erst und nach der Korrektur besteht er. Wenig bringen Tests, die Vue selbst oder eine Bibliothek prüfen. Dasselbe gilt für Tests, die jede interne Zeile festschreiben.

## Tests prüfen mit Mutanten

Die Abdeckung zeigt, welche Zeilen ein Test ausgeführt hat. Vitest [misst sie](https://vitest.dev/guide/coverage.html) mit dem Paket `@vitest/coverage-v8` und dem Befehl `vitest run --coverage`. Ob ein Test einen Fehler in diesen Zeilen bemerken würde, zeigt sie nicht. Das prüft ein Mutationstest. Er baut kleine Fehler in den Code ein, sogenannte Mutanten. Danach schaut er, ob die Tests scheitern. Ein Mutant, der alle Tests besteht, zeigt eine Lücke. Werkzeuge wie [StrykerJS](https://stryker-mutator.io/) tun das für ganze Projekte. Das Übungsprojekt dieses Kapitels bringt eine kleine Fassung davon mit.

## In deinem Projekt

Im Raster des Projekts zählen Tests zur Qualität. Tests der wichtigen Abläufe sind ein Beispiel für die Stufe 3. Wähl sie so, dass sie etwas Wichtiges prüfen, etwa eine Regel deiner App, eine Komponente mit Verhalten und einen Store mit ersetztem `fetch`. Schreib einen Test, sobald du einen Fehler behebst, dann kommt er nicht unbemerkt zurück.

## Im Code

Die Fragen gehen von der Fallbeispiel-App im Ordner `case/08-architecture/de` und vom Übungsprojekt dieses Kapitels aus. Schreib auf, was du erwartest, bevor du etwas ausführst.

1. Setz in `src/features/reservations/rules.js` der Fallbeispiel-App die Grenze `MAX_DAYS` auf `9` und starte die Tests. Bemerkt einer den Fehler? Warum nicht?
2. Nimm im zweiten Komponententest oben das `await` vor `trigger('submit')` weg. Was passiert und warum?
3. Starte im Übungsprojekt `npm test`, bevor du Tests schreibst. Was meldet die Prüfung?
4. Ein Test vergleicht nur `wrapper.html()` mit einem gespeicherten Schnappschuss. Welche Fehler findet er und welche nicht?
5. Ruf in einem Test der Fallbeispiel-App `useLocalStorage('test', [])` ohne `withSetup` auf. Was meldet Vue in der Konsole und was fehlt dem Composable dadurch?

:::solution[Antworten]
1. Kein Test bemerkt den Fehler. Der Test der Regeln prüft drei und zehn Tage. Beides bleibt auch mit `MAX_DAYS = 9` richtig. Erst ein Test mit acht Tagen, gerade nicht mehr erlaubt, würde scheitern.
2. Der Test scheitert mit «Cannot call text on an empty DOMWrapper.». Ohne `await` prüft er, bevor Vue die Meldung ins DOM geschrieben hat. `find('.error')` findet darum noch nichts.
3. Für jede Stufe meldet die Prüfung, dass deine Tests gegen den richtigen Code nicht durchlaufen oder dass es noch keine gibt. In den Dateien stehen nur Tests mit `it.todo`. Sie zählen nicht als bestanden.
4. Er findet jede Änderung am HTML, auch eine gewollte. Danach muss er neu aufgenommen werden. Ob die Komponente richtig arbeitet, findet er nicht. Ein Fehler, der beim Aufnehmen schon im HTML stand, gilt für ihn als richtig. Ein Event, das fehlt, sieht er gar nicht.
5. Vue warnt, dass `onScopeDispose()` ohne aktiven Effect Scope aufgerufen wird. Ohne Komponente gibt es keinen Effect Scope, den Vue beim Abbauen beendet, darum räumt das Composable nie auf. Sein Listener für andere Tabs bleibt, solange die Seite offen ist.
:::

## Aufgaben

In diesem Projekt schreibst du die Tests selbst. Du findest es im Kursrepo im Ordner `exercises/08-architecture/testing/de`, mit Regeln für Anfragen in `src/rules.js`, einem Formular und einem Store. `npm test` lässt deine Tests zuerst gegen den richtigen Code laufen, dort müssen sie bestehen. Danach laufen die Tests jeder Stufe gegen Mutanten und `npm test` meldet, wie viele Fehler deine Tests finden. Mit `npm run test:watch` laufen nur deine Tests, bei jeder Änderung neu.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Schreib in `tests/level-1.test.js` Tests für `validateRequest`. Eine Anfrage, deren letzter Tag sieben Tage nach dem ersten liegt, ist gültig, eine mit acht Tagen nicht. Ungültig sind auch ein erster Tag in der Vergangenheit und ein letzter Tag vor dem ersten. Wähl den heutigen Tag im Test selbst. Deine Tests finden alle drei Mutanten dieser Stufe.

:::solution[Lösung]
::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-1.test.js"}
:::
::::

::::exercise[Vertiefung]
Schreib in `tests/level-2.test.js` Tests für `RequestForm.vue`. Eine gültige Anfrage meldet das Formular als Event `send`, eine Anfrage mit Fehlern nicht. Meldungen erscheinen erst nach dem ersten Senden. Deine Tests finden alle drei Mutanten dieser Stufe.

:::solution[Lösung]
::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-2.test.js"}
:::
::::

::::exercise[Knobelei]
Schreib in `tests/level-3.test.js` Tests für den Store `useRequestsStore`, mit einem frischen Pinia und einem ersetzten `fetch`. Prüf Adresse, Methode, Kopf und Inhalt der Anfrage an den Server, eine angenommene Reservationsanfrage in der Liste und eine Ablehnung der API mit ihrer Meldung. Deine Tests finden alle drei Mutanten dieser Stufe.

:::solution[Lösung]
::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-3.test.js"}
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Ein Test besteht immer, auch wenn der Code falsch ist. | Den Test einmal mit absichtlich falschem Code laufen lassen, er muss scheitern. |
| Ein Komponententest prüft interne Variablen und bricht bei jedem Umbau. | Prüfen, was die Komponente zeigt und meldet. |
| Nach `setValue` oder `trigger` sieht der Test noch den alten Stand. | `await` davor setzen und nach Anfragen an den Server `flushPromises` aufrufen. |
| Ein Test ruft den echten Server auf und scheitert, wenn er nicht läuft. | `fetch` mit `vi.stubGlobal` ersetzen und nach dem Test mit `vi.unstubAllGlobals` zurücksetzen. |
| Tests beeinflussen sich über einen Store. | Vor jedem Test ein frisches Pinia mit `setActivePinia(createPinia())`. |
| Ein KI-Assistent schreibt Tests, die nur nachbilden, was der Code gerade tut. | Erwartungen aus den Anforderungen ableiten und jeden Test einmal gegen einen Fehler laufen lassen. |

## Selbstcheck

::::selfcheck
1. Welche Arten von Tests unterscheidet die Vue-Dokumentation und womit schreibt man sie?
2. Was prüft ein Komponententest und was nicht?
3. Wie testet ein Test einen Store, der `fetch` aufruft, ohne Server?
4. Was zeigt ein Mutant, was die Abdeckung nicht zeigt?

:::solution[Antworten]
1. Unit-Tests und Komponententests mit Vitest und Vue Test Utils, End-to-End-Tests mit Playwright oder Cypress.
2. Was die Komponente darstellt und meldet, nach Props, Slots und Eingaben. Interne Variablen prüft er nicht.
3. Mit einem frischen Pinia für jeden Test. `vi.stubGlobal` ersetzt `fetch` durch eine Attrappe mit vorbereiteter Antwort. `vi.unstubAllGlobals` stellt danach das echte `fetch` wieder her.
4. Ob ein Test einen Fehler in einer ausgeführten Zeile auch bemerkt.
:::
::::

:::assignment
Wenig später schreibt ein Mitglied an den Verein, das die App mit einem Screenreader bedient.
:::
