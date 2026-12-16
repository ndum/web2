---
title: Glossar
description: Die Fachbegriffe des Kurses in ein bis zwei Sätzen, mit dem Kapitel, das sie einführt.
---

Das Glossar erklärt die Fachbegriffe des Kurses kurz und verweist auf das Kapitel, das sie einführt. Viele Begriffe der Webentwicklung bleiben auch auf den deutschen Seiten englisch, etwa Props, Slots, Store, Router oder Composable. So findest du sie in der Dokumentation, in Fehlermeldungen und im Code wieder.

| Begriff | Bedeutung | Kapitel |
|---|---|---|
| Abdeckung | Der Anteil des Codes, den die Tests ausführen, etwa die Zeilen, die mindestens ein Test erreicht hat. Ob ein Test einen Fehler in diesen Zeilen auch bemerkt, zeigt sie nicht. | [8.4](../architecture/testing/) |
| Action | Eine Funktion in einem Store, die seinen Zustand ändert, oft nach einer Anfrage an den Server. | [7.2](../state/pinia/) |
| Adapter | Ein Entwurfsmuster, das eine fremde Schnittstelle in die übersetzt, die der eigene Code erwartet. In der Fallbeispiel-App versteckt es die Kurs-API hinter Funktionen wie `loadItems()`, damit sich die Umsetzung austauschen lässt. | [8.2](../architecture/design-patterns/) |
| ADR | Eine kurze Datei, die einen Architekturentscheid mit Titel, Status, Kontext, Entscheid und Konsequenzen festhält. ADR steht für Architecture Decision Record. | [8.3](../architecture/architecture-decisions/) |
| Agent | Ein KI-Assistent, der eine Aufgabe in mehreren Schritten selbst erledigt. Er liest und ändert die Dateien eines Projekts und führt Befehle wie `npm test` aus. | [0.3](../start/tools-and-ai/), [8.8](../architecture/building-with-agents/) |
| `AGENTS.md` | Eine Markdown-Datei im Ordner eines Projekts. Darin steht, was ein Agent nicht aus dem Code erfährt, etwa die Befehle zum Prüfen und die Regeln des Projekts. | [0.3](../start/tools-and-ai/), [8.8](../architecture/building-with-agents/) |
| API | Die Schnittstelle, über die eine App Daten von einem Server holt und an ihn schickt. Im Kurs ist das die Kurs-API, die JSON über HTTP liefert. | [7.3](../state/data-from-an-api/) |
| `async` und `await` | Eine Schreibweise, mit der sich asynchroner Code wie gewöhnlicher Code von oben nach unten liest. `await` wartet, bis ein Promise erfüllt ist. | [1.4](../javascript/async/) |
| Attrappe | Ein Ersatz, der nach aussen wie das Original antwortet, etwa eine API, die ihre Daten im Speicher des Browsers hält. Demo und Tests laufen damit ohne Server. | [7.3](../state/data-from-an-api/), [8.2](../architecture/design-patterns/) |
| Barrierefreiheit | Die Eigenschaft einer App, sich auch mit der Tastatur, mit einem Screenreader oder mit starker Vergrösserung bedienen zu lassen. | [8.5](../architecture/accessibility/) |
| Basispfad | Der Unterordner, unter dem eine App veröffentlicht ist, etwa `/lorraine-commons/` auf GitHub Pages. Vite setzt ihn mit der Option `base` an den Anfang aller Pfade im Build. | [2.3](../spa/tools/) |
| Beobachter | Ein Entwurfsmuster, bei dem abhängige Teile automatisch erfahren, dass sich ein Objekt geändert hat. Die Reaktivität von Vue arbeitet nach diesem Muster. | [8.2](../architecture/design-patterns/) |
| Build | Der Schritt, in dem Vite den Code für die Veröffentlichung bündelt und verkleinert. Das Ergebnis liegt im Ordner `dist`. | [2.3](../spa/tools/) |
| Callback | Eine Funktion, die du einer anderen Funktion übergibst, damit diese sie später aufruft, etwa bei `map` oder bei einem Event. | [1.3](../javascript/functions-and-arrays/) |
| Closure | Eine Funktion, die sich die Variablen der Umgebung merkt, in der sie entstanden ist. | [1.3](../javascript/functions-and-arrays/) |
| Composable | Eine Funktion, die Zustand und Logik mit der Composition API bündelt, damit mehrere Komponenten sie verwenden. Ihr Name beginnt mit `use`. | [5.4](../reactivity/composables/) |
| `computed` | Ein Wert, den Vue aus anderen reaktiven Werten berechnet und erst dann neu berechnet, wenn sich einer davon ändert. | [3.4](../vue/reactive-state/) |
| CORS | Ein Verfahren, mit dem der Server einer Origin einer Seite von einer anderen Origin erlaubt, seine Antworten zu lesen. Ohne diese Erlaubnis blockiert der Browser die Antwort. CORS steht für Cross-Origin Resource Sharing. | [7.3](../state/data-from-an-api/) |
| CSRF | Ein Angriff, bei dem eine fremde Seite im Namen einer angemeldeten Person Anfragen an eine andere Site auslöst. Der Browser schickt dabei die Cookies dieser Site mit, ein Cookie mit `SameSite=Strict` lässt er bei solchen Anfragen aber weg. CSRF steht für Cross-Site Request Forgery. | [7.4](../state/persistence/) |
| Dependency Injection | Ein Entwurfsmuster, bei dem ein Teil des Codes seine Abhängigkeiten von aussen bekommt, statt sie selbst zu erzeugen, etwa ein Store die API. In Vue übergeben `provide` und `inject` sie. | [8.2](../architecture/design-patterns/) |
| Deployment | Das Veröffentlichen der gebauten App auf einem Server, im Kurs auf GitHub Pages. | [8.6](../architecture/build-and-deployment/) |
| Diff | Die Liste der Zeilen, die eine Änderung in jeder Datei hinzufügt oder entfernt. | [0.3](../start/tools-and-ai/) |
| Direktive | Ein Attribut im Template wie `v-if`, `v-for` oder `v-on`, das Vue sagt, was es mit einem Element tun soll. | [3.3](../vue/template-syntax/) |
| End-to-End-Test | Ein Test, der die ganze App in einem echten Browser steuert und Abläufe über mehrere Seiten prüft, etwa mit Playwright. | [8.4](../architecture/testing/) |
| Entwurfsmuster | Eine bewährte Lösung für ein Problem, das beim Entwerfen von Software immer wieder auftaucht, etwa ein Adapter oder eine Fassade. Mit dem Namen des Musters lässt sich die Lösung in einem Wort benennen. | [8.2](../architecture/design-patterns/) |
| Ereignisschleife | Der Mechanismus, englisch Event Loop, der wartende Aufgaben wie Timer oder Antworten vom Server ausführt, sobald der Aufrufstapel leer ist. | [1.4](../javascript/async/) |
| Event | Ein Ereignis im Browser wie ein Klick oder eine Eingabe, für das du mit `addEventListener` eine Funktion an ein Element hängst. In Vue auch die Meldung einer Kindkomponente an ihre Elternkomponente, die sie mit `emit` auslöst. | [0.4](../start/entry-test/), [J8](../js/dom-and-events/), [4.3](../components/events-and-v-model/) |
| Fassade | Ein Entwurfsmuster, das einem ganzen Teilsystem einen einfachen Eingang gibt. In der Fallbeispiel-App verbirgt der Store des Katalogs vor den Seiten, wie er lädt und wie die API antwortet. | [8.2](../architecture/design-patterns/) |
| Framework | Ein Grundgerüst, das einer App Aufgaben wie Rendern, Reaktivität und Routing abnimmt, etwa Vue, React oder Angular. | [3.1](../vue/frameworks/) |
| Getter | Ein abgeleiteter Wert in einem Store, wie `computed` in einer Komponente. In JavaScript allgemein eine Funktion, die beim Lesen einer Eigenschaft läuft. | [1.5](../javascript/proxies/), [7.2](../state/pinia/) |
| Hash-Modus | Routing, bei dem der Pfad nach dem Zeichen `#` in der Adresse steht. Diesen Teil schickt der Browser nie an den Server. | [2.2](../spa/spa-by-hand/), [6.1](../routing/vue-router/) |
| History-Modus | Routing mit gewöhnlichen Pfaden wie `/items/6`. Der Server muss dafür bei jeder Adresse die App ausliefern. | [6.1](../routing/vue-router/) |
| Hot Module Replacement | Das Ersetzen geänderter Teile wie CSS oder einer Vue-Komponente im laufenden Browser, ohne die ganze Seite neu zu laden, wie es der Entwicklungsserver von Vite tut. | [2.3](../spa/tools/) |
| Komponente | Ein Baustein der Oberfläche mit eigenem Template, eigener Logik und eigenem Stil. | [4.1](../components/breaking-down/) |
| Komponententest | Ein Test, der eine Komponente zeigt und prüft, was sie darstellt und meldet, im Kurs mit Vitest und Vue Test Utils. | [8.4](../architecture/testing/) |
| Lazy Loading | Das Laden des Codes einer Route erst dann, wenn jemand sie öffnet. | [6.5](../routing/lazy-loading-and-404/) |
| Lebenszyklus | Die Phasen einer Komponente vom Erstellen über das Einhängen bis zum Entfernen. Hooks wie `onMounted` laufen in diesen Phasen. | [5.3](../reactivity/lifecycle/) |
| Linter | Ein Werkzeug wie ESLint, das den Code liest und Fehler und verdächtige Stellen meldet, ohne ihn auszuführen. | [3.2](../vue/first-project/) |
| Live-Region | Ein Bereich der Seite, etwa mit `role="status"`, dessen neuen Inhalt ein Screenreader vorliest, ohne dass der Fokus dorthin wandert. Der Bereich muss auf der Seite stehen, bevor sich sein Inhalt ändert. | [8.5](../architecture/accessibility/) |
| `localStorage` | Ein Speicher des Browsers, der Text pro Origin behält, auch nachdem der Browser geschlossen wurde. | [7.4](../state/persistence/) |
| Lock-Datei | Eine Datei wie `package-lock.json`, die die genauen Versionen aller installierten Pakete festhält. | [1.1](../javascript/modules/) |
| Modul | Eine Datei mit eigenem Gültigkeitsbereich, die Werte mit `export` freigibt und mit `import` aus anderen Modulen holt. | [1.1](../javascript/modules/) |
| Modus | Der Name, unter dem Vite startet, etwa `development`, `production` oder ein eigener wie `demo`. Er bestimmt, welche Dateien Vite zusätzlich liest, etwa `.env.demo`. | [8.6](../architecture/build-and-deployment/) |
| MPA | Eine mehrseitige Website, bei der jeder Klick auf einen Link eine neue HTML-Seite vom Server lädt. | [2.1](../spa/web-pages-and-web-apps/) |
| Mutationstest | Ein Test der Tests, der kleine Fehler, sogenannte Mutanten, in den Code einbaut und prüft, ob die Tests danach scheitern. Ein Mutant, der alle Tests besteht, zeigt eine Lücke in den Tests. | [8.4](../architecture/testing/) |
| Navigation Guard | Eine Funktion, die Vue Router bei einer Navigation aufruft. Ein Guard vor dem Wechsel kann ihn erlauben, umleiten oder abbrechen. | [6.4](../routing/navigation-guards/) |
| npm | Die Paketverwaltung von Node.js. Sie installiert Pakete und startet die Skripte aus `package.json`. | [1.1](../javascript/modules/) |
| Origin | Die Verbindung aus Schema, Host und Port einer Adresse, etwa `http://localhost:5173`. Der Browser trennt Speicher wie `localStorage` nach Origin und gibt einem Skript Antworten einer anderen Origin nur heraus, wenn deren Server es mit CORS erlaubt. | [7.3](../state/data-from-an-api/) |
| Parameter | Ein veränderlicher Teil eines Pfads wie `:id` in `/items/:id`. | [6.2](../routing/params-and-query/) |
| Persistenz | Das Erhalten von Zustand über ein Neuladen der Seite oder einen späteren Besuch hinaus. | [7.4](../state/persistence/) |
| Pinia | Die Bibliothek für Stores, die die Vue-Dokumentation für geteilten Zustand empfiehlt. | [7.2](../state/pinia/) |
| Promise | Ein Objekt für ein Ergebnis, das erst später feststeht. Ein Promise wird erfüllt oder abgelehnt. | [1.4](../javascript/async/) |
| Prompt Injection | Ein Angriff mit Anweisungen, die in einem Text versteckt sind, den ein Sprachmodell liest, etwa in einer Webseite oder in einem Skill. | [8.8](../architecture/building-with-agents/) |
| Props | Werte, die eine Elternkomponente an eine Kindkomponente übergibt. Die Kindkomponente liest sie, ändert sie aber nicht. | [4.2](../components/props/) |
| Provide und Inject | Ein Weg, Werte an Komponenten weiter unten im Baum zu geben, ohne sie als Props durchzureichen. Eine Komponente stellt sie mit `provide` bereit, die anderen holen sie mit `inject`. | [4.5](../components/provide-and-inject/) |
| Proxy | Ein Objekt, das Zugriffe auf ein anderes Objekt abfängt, in JavaScript die Grundlage der Reaktivität von Vue. Bei Vite heisst auch der Teil des Entwicklungsservers Proxy, der Anfragen an einen anderen Server weiterleitet. | [1.5](../javascript/proxies/), [2.3](../spa/tools/) |
| Query | Der Teil der Adresse nach dem Zeichen `?`, etwa `?q=säge`, für Suche und Filter. | [6.2](../routing/params-and-query/) |
| Reaktivität | Die Fähigkeit von Vue, sich die Werte zu merken, die ein Template oder ein `computed` liest. Ändern sich diese Werte, aktualisiert Vue die Oberfläche. | [5.1](../reactivity/in-detail/) |
| `ref` | Ein reaktiver Behälter für einen Wert. Im Script liest und schreibst du ihn über `.value`. | [3.4](../vue/reactive-state/) |
| Render-Funktion | Eine Funktion, die aus dem Zustand HTML erzeugt. Im Kurs baust du sie zuerst von Hand. | [2.2](../spa/spa-by-hand/) |
| Route | Die Zuordnung eines Pfads zu einer Seite der App. | [6.1](../routing/vue-router/) |
| Router | Der Teil der App, der die Adresse liest und die passende Seite zeigt. In Vue ist das Vue Router. | [6.1](../routing/vue-router/) |
| Schicht | Ein Teil einer App mit einer eigenen Aufgabe, etwa die Features, die gemeinsamen Bausteine oder die Schicht für die API. Die Imports zeigen nur von einer Schicht zu den Schichten darunter. | [8.1](../architecture/structure-and-layers/) |
| Scrollposition | Die Stelle, bis zu der jemand eine Seite gescrollt hat. Nach Zurück und Vorwärts stellt Vue Router sie mit `scrollBehavior` und `savedPosition` wieder her. | [6.5](../routing/lazy-loading-and-404/) |
| Server State | Daten, die dem Server gehören und die eine App nur zwischenspeichert, etwa der Katalog. | [7.5](../state/server-state/) |
| Session-Cookie | Ein Cookie ohne Ablaufdatum, das endet, wenn der Browser schliesst. Die Kurs-API hält die Anmeldung in einem solchen Cookie mit `HttpOnly`. | [7.4](../state/persistence/) |
| Session-ID | Eine zufällige Kennung, an der ein Server eine Sitzung wiedererkennt, etwa die Anmeldung einer Person. Sie gehört nie in den Speicher des Browsers. Die Kurs-API schickt sie in einem Session-Cookie. | [7.4](../state/persistence/) |
| `sessionStorage` | Ein Speicher des Browsers, der Text nur behält, bis der Tab geschlossen wird. | [7.4](../state/persistence/) |
| Single File Component | Eine Datei mit der Endung `.vue`, die Template, Script und Stil einer Komponente enthält. | [3.2](../vue/first-project/) |
| Single Page Application | Eine Webapp, die einmal lädt und danach die Seiten im Browser wechselt, ohne neue HTML-Seiten vom Server zu holen. | [2.1](../spa/web-pages-and-web-apps/) |
| Skill | Ein Ordner mit einer Datei `SKILL.md`, die einem Agenten Anweisungen für eine bestimmte Art von Aufgabe gibt. Der Agent lädt sie, wenn ihre Beschreibung zur Aufgabe passt. | [8.8](../architecture/building-with-agents/) |
| Slot | Ein Platzhalter in einer Komponente, den die Elternkomponente mit eigenem Inhalt füllt. | [4.4](../components/slots/) |
| Sprachmodell | Ein Programm, das aus sehr vielen Texten gelernt hat, welche Wörter wahrscheinlich als Nächstes folgen. KI-Assistenten beruhen darauf. | [0.3](../start/tools-and-ai/) |
| SSR | Das Rendern auf dem Server, der das HTML einer Seite erzeugt, bevor der Browser es bekommt. SSR steht für Server-Side Rendering. | [2.1](../spa/web-pages-and-web-apps/) |
| Store | Ein gemeinsamer Zustand mit Actions und Getters, den mehrere Komponenten verwenden. | [7.2](../state/pinia/) |
| Strategie | Ein Entwurfsmuster für austauschbare Verfahren derselben Aufgabe. In der Fallbeispiel-App ist jede Sortierung eine Strategie, eine Funktion, die zwei Dinge vergleicht. | [8.2](../architecture/design-patterns/) |
| Teleport | Eine eingebaute Komponente von Vue, die einen Teil einer Komponente an einer anderen Stelle im DOM zeigt, etwa einen Dialog am Ende der Seite. | [4.5](../components/provide-and-inject/) |
| Template | HTML mit der Syntax von Vue, aus dem Vue die Oberfläche einer Komponente erzeugt. | [3.3](../vue/template-syntax/) |
| Template-Ref | Ein Verweis auf ein Element im Template, etwa um den Fokus zu setzen. In Vue holst du ihn mit `useTemplateRef`. | [5.3](../reactivity/lifecycle/) |
| Test | Code, der prüft, ob anderer Code tut, was er soll. Im Kurs schreibst du Tests mit Vitest und Vue Test Utils. | [8.4](../architecture/testing/) |
| Umgebungsvariable | Ein Wert wie die Adresse der API, den Vite aus Dateien wie `.env.local` liest. Im Code steht er unter `import.meta.env`. | [2.3](../spa/tools/) |
| Unit-Test | Ein Test, der eine Funktion, ein Composable oder einen Store für sich prüft, im Kurs mit Vitest. | [8.4](../architecture/testing/) |
| User Story | Ein Wunsch an die App in einem Satz nach dem Muster «Als … möchte ich …, damit …». Er nennt, wer etwas will, was diese Person will und wozu. | [0.1](../start/overview/) |
| `v-model` | Eine Bindung in beide Richtungen zwischen einem Eingabefeld oder einer Komponente und einem Wert. | [3.5](../vue/forms/), [4.3](../components/events-and-v-model/) |
| Vibe Coding | Software mit einem KI-Assistenten bauen, ohne den Code zu lesen und zu prüfen. | [0.3](../start/tools-and-ai/) |
| Vite | Ein Werkzeug mit Entwicklungsserver und Build für Webprojekte, das auch create-vue einrichtet. | [2.3](../spa/tools/) |
| Watcher | Eine Funktion, die nach der Änderung eines Werts etwas auslöst, etwa Speichern oder eine Anfrage an den Server. In Vue schreibst du sie mit `watch` oder `watchEffect`. | [5.2](../reactivity/watchers/) |
| WCAG | Die Richtlinien des W3C für barrierefreie Webinhalte, mit Erfolgskriterien auf den Stufen A, AA und AAA. WCAG steht für Web Content Accessibility Guidelines, aktuell ist die Version 2.2. | [8.5](../architecture/accessibility/) |
| Workflow | Eine Datei unter `.github/workflows`, die beschreibt, was GitHub Actions nach einem Ereignis wie einem Push tut. Im Kurs testet, baut und veröffentlicht ein Workflow die App. | [8.6](../architecture/build-and-deployment/) |
| Zustand | Die Daten, die sich eine App gerade merkt und aus denen sie die Oberfläche zeichnet. | [7.1](../state/where-state-belongs/) |
