---
title: Prüfung
description: Aufbau, Kompetenzen, Themengebiete und Lernziele der Prüfung nach Teil 8.
---

Nach Teil 8 schreibst du eine Prüfung von 90 Minuten. Als Unterlage darfst du nur eine Zusammenfassung mitnehmen, die du selbst geschrieben hast, höchstens zwei Seiten A4. Eine Übungsprüfung gibt es nicht. Wie die Prüfung und das [Projekt](../project/assignment/) in die Modulnote eingehen, steht unter [Leistungsbeurteilung](../assessment/). Diese Seite beschreibt, wie die Prüfung aufgebaut ist, welche Kompetenzen sie abdeckt und welche Themen und Lernziele dazugehören. Wie die Prüfung abläuft, sagt dir deine Lehrperson.

## Aufbau der Prüfung

Die Prüfung hat zwei Teile.

1. In den Wissensfragen erklärst du Begriffe und Zusammenhänge, sagst voraus, was ein kurzes Stück Code ausgibt oder anzeigt, und begründest Entscheide, etwa ob ein Wert in eine Komponente, in ein Composable oder in einen Store gehört.
2. In den praktischen Aufgaben liest, ergänzt und korrigierst du Code, zum Beispiel eine Komponente mit Props und Events, eine Route mit Parameter, einen Watcher oder einen Store.

Ausser deiner Zusammenfassung sind keine Unterlagen erlaubt, auch kein Internet und keine KI-Werkzeuge. Die gängigen Funktionen solltest du darum auch ohne Nachschlagen schreiben können, etwa `defineProps`, `defineEmits`, `v-model`, `computed`, `watch`, `useRoute` und `defineStore`.

## Kompetenzen

Der Kurs beschreibt neun Kompetenzen, die du in den Teilen 0 bis 8 aufbaust, und die Prüfung deckt alle ab. Nach Teil 8 kannst du

1. die Sprachmittel von JavaScript gezielt einsetzen, die SPA-Frameworks voraussetzen, etwa Module, Destrukturierung, Array-Methoden sowie `async` und `await`,
2. Aufbau und Funktionsweise einer SPA erklären und sie von Webseiten abgrenzen, die der Server rendert,
3. eine Oberfläche in Komponenten zerlegen und diese über Props, Events und Slots verbinden,
4. die Reaktivität von Vue gezielt nutzen und wiederverwendbare Logik in Composables auslagern,
5. clientseitiges Routing mit Parametern, verschachtelten Routen und Guards umsetzen,
6. Zustand bewusst platzieren (lokal, global, auf dem Server oder in der Adresse) und gemeinsamen Zustand mit Pinia verwalten,
7. Daten über eine HTTP-API laden und speichern und dabei Lade-, Fehler- und Leerzustände behandeln,
8. eine eigene SPA strukturieren, ihre Entscheide festhalten, sie testen, barrierefrei machen und veröffentlichen,
9. KI-Werkzeuge verantwortungsvoll einsetzen und generierten Code prüfen.

Die Kompetenzen 8 und 9 prüft die Prüfung mit Wissensfragen und an Code. Ganz zeigst du sie in deinem Projekt, das auf den Kompetenzen 3 bis 9 aufbaut.

## Themengebiete und Lernziele

Die Abschnitte folgen den Teilen des Kurses. Jeder nennt die Kompetenzen, zu denen der Teil gehört, und fasst die Lernziele seiner Kapitel zusammen. Vollständig stehen die Lernziele jeweils am Anfang eines Kapitels.

### Teil 0, Start

Teil 0 richtet deine Arbeitsumgebung ein. Nach dem Kapitel [Einrichten](../start/setup/) kannst du ein Projekt installieren, starten und seine Tests ausführen und Fehler in der Konsole der DevTools lesen. Das brauchst du bei jeder praktischen Aufgabe. Die Grundlagen von JavaScript, die der [Einstiegstest](../start/entry-test/) abfragt, setzt die Prüfung voraus.

### Teil 1, JavaScript für SPAs

Teil 1 gehört zu Kompetenz 1. Das Laden mit `fetch` gehört auch zu Kompetenz 7.

| Kapitel | Du kannst … |
|---|---|
| [Module und Pakete](../javascript/modules/) | Code mit `export` und `import` aufteilen, ein Projekt mit `package.json` beschreiben, Pakete installieren, Skripte starten und erklären, wozu die Lock-Datei dient |
| [Werte und Referenzen](../javascript/values-and-references/) | primitive Werte und Objekte beim Zuweisen unterscheiden, Objekte und Arrays flach und tief kopieren und Daten ändern, ohne das Original zu verändern |
| [Funktionen und Arrays](../javascript/functions-and-arrays/) | Callbacks lesen, Listen mit `map`, `filter`, `find`, `some`, `every` und `reduce` auswerten, sortieren, ohne das Original zu ändern, und Funktionen schreiben, die Funktionen bauen |
| [Asynchrones JavaScript](../javascript/async/) | die Reihenfolge von Timern und Promises vorhersagen, mit `async` und `await` arbeiten, Daten mit `fetch` laden, Fehler des Servers und des Netzes unterscheiden, Lade- und Fehlerzustände zeigen und Anfragen abbrechen |

### Teil 2, SPA-Grundlagen

Teil 2 gehört zu Kompetenz 2.

| Kapitel | Du kannst … |
|---|---|
| [Webseiten und Webapps](../spa/web-pages-and-web-apps/) | erklären, wie eine mehrseitige Website und eine SPA Seiten laden, serverseitiges Rendern und statisch erzeugte Seiten einordnen, die Kosten einer SPA nennen und begründen, ob sich eine SPA lohnt |
| [Eine SPA von Hand](../spa/spa-by-hand/) | eine Oberfläche aus Zustand und Render-Funktion aufbauen, mit Events den Zustand ändern, Text sicher in HTML einsetzen und mit dem Hash der Adresse einen Router bauen |
| [Werkzeuge](../spa/tools/) | eine SPA mit Vite entwickeln und bauen, Entwicklungsserver und Hot Module Replacement erklären, Anfragen über einen Proxy leiten, Umgebungsvariablen und Basispfad setzen und Anfragen in den DevTools untersuchen |

### Teil 3, Einstieg in Vue

Teil 3 legt die Grundlage für die Kompetenzen 3 und 4.

| Kapitel | Du kannst … |
|---|---|
| [Frameworks im Vergleich](../vue/frameworks/) | erklären, was ein Framework einer SPA abnimmt, Vue, React und Angular vergleichen, Zahlen aus Umfragen mit ihren Grenzen lesen und die Begriffe der Frameworks einander zuordnen |
| [Das erste Projekt](../vue/first-project/) | ein Projekt mit create-vue anlegen, seine Dateien erklären, eine Single File Component schreiben, `createApp` und `mount` erklären und die Vue DevTools einsetzen |
| [Template-Syntax](../vue/template-syntax/) | Werte, Attribute, Klassen und Stile binden, mit `v-if` und `v-show` bedingt anzeigen, Listen mit `v-for` und `key` rendern und mit `v-on` auf Events reagieren |
| [Reaktiver Zustand](../vue/reactive-state/) | erklären, warum eine gewöhnliche Variable die Seite nicht aktualisiert, Zustand mit `ref` und `reactive` halten, Werte mit `computed` ableiten und zwischen Funktion und berechnetem Wert wählen |
| [Formulare](../vue/forms/) | Felder mit `v-model` und seinen Modifikatoren binden, ein Formular mit `@submit.prevent` abschicken, Eingaben prüfen und Fehler so zeigen, dass alle sie wahrnehmen |

### Teil 4, Komponenten

Teil 4 gehört zu Kompetenz 3.

| Kapitel | Du kannst … |
|---|---|
| [Oberfläche zerlegen](../components/breaking-down/) | eine Oberfläche in einen Baum von Komponenten mit je einer Aufgabe zerlegen, die Komponenten benennen und ablegen und entscheiden, welche Komponente einen Zustand besitzt |
| [Props](../components/props/) | Props mit `defineProps` und ihrem Typ festlegen, Werte als Text oder als Ausdruck übergeben, Pflicht-Props und Standardwerte einsetzen und erklären, warum Daten nur von der Eltern- zur Kindkomponente fliessen |
| [Events und v-model](../components/events-and-v-model/) | Events mit `defineEmits` deklarieren, auslösen und prüfen, in der Elternkomponente darauf reagieren und `v-model` mit `defineModel` auf eigenen Komponenten umsetzen |
| [Slots](../components/slots/) | Inhalte mit Standard-Slots, Ersatzinhalt, benannten Slots und Scoped Slots übergeben und einen Seitenrahmen und einen zugänglichen Dialog bauen |
| [Provide und Inject](../components/provide-and-inject/) | Werte mit `provide` bereitstellen und mit `inject` holen, Schlüssel in einer eigenen Datei festlegen, die Regeln für den Entwurf von Komponenten anwenden und Inhalte mit `Teleport` verschieben |

### Teil 5, Reaktivität und Composables

Teil 5 gehört zu Kompetenz 4.

| Kapitel | Du kannst … |
|---|---|
| [Reaktivität im Detail](../reactivity/in-detail/) | erklären, wie Vue Abhängigkeiten verfolgt, Fehler mit kopierten Werten und ersetzten Objekten finden, Felder mit `toRef` und `toRefs` verbunden halten, `shallowRef` einsetzen und mit `nextTick` auf die aktualisierte Seite warten |
| [Watcher](../reactivity/watchers/) | mit `watch` und `watchEffect` auf Änderungen reagieren, die Optionen `immediate`, `deep` und `once` einsetzen, mit `onWatcherCleanup` aufräumen und zwischen `computed`, `watch` und `watchEffect` wählen |
| [Lebenszyklus und Template-Refs](../reactivity/lifecycle/) | die Hooks einer Komponente in ihrer Reihenfolge nennen, mit `useTemplateRef` auf Elemente zugreifen, den Fokus setzen und Listener und Timer anlegen und wieder aufräumen |
| [Composables](../reactivity/composables/) | Zustand und Logik in ein Composable auslagern, die Regeln für Namen, Aufruf und Rückgabe anwenden, Argumente mit `toValue` annehmen und einschätzen, wann eine Bibliothek wie VueUse passt |

### Teil 6, Routing

Teil 6 gehört zu Kompetenz 5.

| Kapitel | Du kannst … |
|---|---|
| [Vue Router](../routing/vue-router/) | eine App mit Vue Router einrichten, Seiten mit `RouterView` zeigen und mit `RouterLink` verlinken, Routen benennen, aktive Links gestalten und den History-Modus vom Hash-Modus unterscheiden |
| [Parameter und Query](../routing/params-and-query/) | Routen mit Parametern festlegen und lesen, Parameter als Props übergeben, die Query lesen und schreiben und mit `router.push` und `router.replace` navigieren |
| [Verschachtelte Routen und Layouts](../routing/nested-routes/) | Kindrouten und Layouts mit einer eigenen `RouterView` bauen, eine Startseite für einen Bereich festlegen und aktive von genau aktiven Links unterscheiden |
| [Navigation Guards](../routing/navigation-guards/) | den Ablauf einer Navigation beschreiben, globale Guards und Guards für einzelne Routen schreiben, nach der Anmeldung zum ursprünglichen Ziel zurückführen und erklären, warum ein Guard im Browser keine Daten schützt |
| [Lazy Loading und 404](../routing/lazy-loading-and-404/) | eine Route für unbekannte Adressen festlegen, Routen bei Bedarf laden, das Scrollen mit `scrollBehavior` steuern und nach einer Navigation Titel und Fokus setzen |

### Teil 7, Zustand und Daten

Teil 7 gehört zu den Kompetenzen 6 und 7.

| Kapitel | Du kannst … |
|---|---|
| [Zustand am richtigen Ort](../state/where-state-belongs/) | lokalen, geteilten und globalen Zustand, Daten vom Server und Zustand in der Adresse unterscheiden, Zustand in die Elternkomponente heben oder in ein Modul legen und begründen, wann eine App keinen Store braucht |
| [Pinia](../state/pinia/) | Pinia einrichten, einen Setup Store mit State, Getters und Actions schreiben, ihn mit `storeToRefs` zerlegen, ihn in anderen Stores und in Guards verwenden und Stores testen |
| [Daten von einer API](../state/data-from-an-api/) | Daten in einer Action laden, Lade-, Fehler- und leere Zustände zeigen, Daten als JSON senden, die Antworten der API auswerten, Anfragen abbrechen und erklären, wann CORS nötig ist |
| [Persistenz](../state/persistence/) | Werte als JSON in `localStorage` und `sessionStorage` halten, einen Store mit dem Speicher des Browsers verbinden, Tabs abgleichen, begründen, was nie in diesen Speicher gehört, und eine Anmeldung nach dem Neuladen beim Server erfragen |

### Teil 8, Architektur, Qualität und Betrieb

Teil 8 gehört zu den Kompetenzen 8 und 9.

| Kapitel | Du kannst … |
|---|---|
| [Projektstruktur und Schichten](../architecture/structure-and-layers/) | Ordner nach Art und nach Feature vergleichen, die Schichten einer SPA benennen und ihre Abhängigkeiten in eine Richtung zeigen lassen, gemeinsamen Code von den Features trennen und einem Feature eine Schnittstelle geben |
| [Entwurfsmuster in SPAs](../architecture/design-patterns/) | den Beobachter in der Reaktivität von Vue wiedererkennen, Darstellung und Container trennen, Abhängigkeiten mit `provide` und `inject` übergeben, einen Adapter und Strategien schreiben und einen Store als Fassade einsetzen |
| [Architekturentscheide festhalten](../architecture/architecture-decisions/) | einen Entscheid mit Status, Kontext, Entscheid und Konsequenzen festhalten, Optionen abwägen und einen Entscheid durch einen neuen ersetzen |
| [Testen](../architecture/testing/) | Arten von Tests unterscheiden, Funktionen, Komponenten, Stores und Composables testen, `fetch` dabei ersetzen und entscheiden, was sich zu testen lohnt |
| [Barrierefreiheit](../architecture/accessibility/) | die geltenden Regeln nennen, mit semantischem HTML, Beschriftungen und Namen arbeiten, den Fokus bewusst setzen, Statusmeldungen mit Live-Regionen ausgeben und Kontrast und Tastatur prüfen |
| [Build und Deployment](../architecture/build-and-deployment/) | den Build und seine Ausgabe erklären, Basispfad und Rückfallseite für GitHub Pages einrichten, Umgebungsvariablen und Modi von Vite einsetzen und einen Workflow beschreiben, der testet, baut und veröffentlicht |
| [KI-generierten Code prüfen](../architecture/reviewing-ai-code/) | typische Fehler in vorgeschlagenem Vue-Code erkennen, Muster aus Vue 2 übersetzen, verlorene Reaktivität und geänderte Props beheben und eine Checkliste einsetzen |

## Nicht Teil der Prüfung

Nicht zur Prüfung gehören die fünf Exkurse, die Kapitel [Proxy und Getter](../javascript/proxies/) und [Server-State-Bibliotheken](../state/server-state/) und die Kästen [Props destrukturieren](../components/props/#exkurs-props-destrukturieren), [Dynamische Komponenten und KeepAlive](../components/provide-and-inject/#exkurs-dynamische-komponenten-und-keepalive) und [Dateibasiertes Routing](../routing/vue-router/#exkurs-dateibasiertes-routing). Auch die [Wahlthemen](../optional/overview/) gehören nicht dazu. Die [JS-Werkstatt](../js/) ist kein eigenes Themengebiet, ihre Grundlagen brauchst du aber in jeder Aufgabe.

## Vorbereitung

Am Ende jedes Teils steht ein Kompetenzraster. Löse seine Prüfaufgaben, ohne nachzuschauen, und arbeite die Zeilen nach, bei denen du unsicher bist. Die Raster der Teile 0 bis 8 findest du auf diesen Seiten.

- [Kompetenzraster für Teil 0](../start/competences/)
- [Kompetenzraster für Teil 1](../javascript/competences/)
- [Kompetenzraster für Teil 2](../spa/competences/)
- [Kompetenzraster für Teil 3](../vue/competences/)
- [Kompetenzraster für Teil 4](../components/competences/)
- [Kompetenzraster für Teil 5](../reactivity/competences/)
- [Kompetenzraster für Teil 6](../routing/competences/)
- [Kompetenzraster für Teil 7](../state/competences/)
- [Kompetenzraster für Teil 8](../architecture/competences/)

Im Kursrepo liegt im Ordner `case` der Stand der Fallbeispiel-App nach jedem Teil. Dort siehst du, wie die Aufträge von Martina Hostettler als fertiger Code aussehen. Vor der Prüfung bleibt Zeit für deine Fragen, bring sie aus den Rastern mit.

Weil du ausser deiner Zusammenfassung keine Unterlagen hast, lohnt es sich, die Übungen selbst zu lösen, statt nur die Lösungen zu lesen. Schreib die häufigsten Bausteine aus dem Kopf, etwa eine Komponente mit Props und einem Event, eine Route mit Parameter, einen Watcher und einen Store, und prüf sie mit den Tests der Übungsprojekte. In die Zusammenfassung gehört, was du dir schlecht merken kannst. Schon das Auswählen ist eine gute Repetition.
