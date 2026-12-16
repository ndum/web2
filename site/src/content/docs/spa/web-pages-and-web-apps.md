---
title: Webseiten und Webapps
description: Mehrseitige Websites, Single Page Applications, Seiten vom Server und Seiten im Voraus gebaut, was eine SPA kostet und wann sich keine lohnt.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler hat die Übersicht im Vorstand gezeigt. Dort kam eine Frage auf, die sie weitergibt.

> Wozu braucht es eine App? Würde nicht eine gewöhnliche Website mit Seiten reichen, wie die vom Quartierverein?

> Als Vorstand möchte ich verstehen, warum der Katalog eine App werden soll und keine gewöhnliche Website, damit wir die Zeit der Freiwilligen dafür freigeben können.

Die Akzeptanzkriterien für deine Antwort lauten:

1. Sie erklärt den Unterschied zwischen einer gewöhnlichen Website und einer App, ohne Fachbegriffe vorauszusetzen.
2. Sie nennt mindestens zwei Vorteile und zwei Nachteile einer App für Lorraine Commons.
3. Sie empfiehlt eine Lösung und begründet sie.
:::

:::goals
Nach diesem Kapitel kannst du

- erklären, wie eine mehrseitige Website und eine Single Page Application Seiten laden,
- serverseitiges Rendern und statisch erzeugte Seiten einordnen,
- die Kosten einer SPA nennen, beim ersten Laden, bei Suchmaschinen, bei JavaScript und bei der Barrierefreiheit,
- begründet entscheiden, ob sich für ein Vorhaben eine SPA lohnt.
:::

## Die klassische Website

Bei einer klassischen Website gehört zu jeder Adresse eine eigene Seite. Klickt jemand auf einen Link, fragt der Browser beim Server die nächste Seite an, bekommt ein vollständiges HTML-Dokument und baut die Anzeige neu auf. Weil eine solche Website aus vielen Seiten besteht, heisst sie auf Englisch Multi-Page Application, kurz MPA.

Die Seiten können als Dateien auf dem Server liegen oder bei jeder Anfrage entstehen, etwa mit PHP, Java oder Node. Der Browser erledigt dabei vieles von selbst. Er trägt jede Seite in den Verlauf ein, den der Knopf «Zurück» nutzt, springt beim Laden an den Anfang der Seite und meldet einem Screenreader die neue Seite mit ihrem Titel. Eine MPA funktioniert auch ohne JavaScript. Jede Seite hat eine Adresse, die Suchmaschinen und die Linkvorschauen in Chats lesen können.

![Anfragen einer mehrseitigen Website und einer SPA. Links eine mehrseitige Website, rechts eine Single Page Application, jeweils in drei Schritten. Beim Öffnen des Katalogs lädt die mehrseitige Website eine ganze Seite, die SPA eine fast leere Seite, ihr JavaScript und die Daten als JSON. Beim Klick auf den Beamer und bei der Rückkehr zum Katalog lädt die mehrseitige Website jedes Mal eine ganze Seite, die SPA schickt keine Anfrage an den Server, ihr JavaScript zeigt den Beamer und den Katalog selbst an.](../../../assets/figures/de/p2c1-requests.svg)

## Die Single Page Application

Eine Single Page Application, kurz SPA, lädt eine einzige, fast leere HTML-Seite und dazu ihr JavaScript. Das JavaScript lädt die Daten wie die Übersicht aus Teil 1 als JSON und baut daraus die Anzeige. Klickt jemand auf einen Link, fragt der Browser keine neue Seite an. Das JavaScript zeigt eine andere Ansicht und ändert dabei die Adresse, damit der Knopf «Zurück» und Links auf einzelne Ansichten weiterhin funktionieren. Diese Zuordnung von Adressen zu Ansichten heisst Routing. Den Teil des Codes, der sie übernimmt, nennt man Router.

Nach dem ersten Laden fühlt sich eine SPA wie ein Programm auf dem eigenen Rechner an. Ein Klick zeigt sofort das Ergebnis, ein Suchfeld filtert schon beim Tippen und ein halb ausgefülltes Formular bleibt erhalten, während jemand in einer anderen Ansicht nachschaut. Typische SPAs sind Webmail, Karten, Werkzeuge zum gemeinsamen Arbeiten und die Oberflächen vieler Verwaltungssysteme.

## Seiten auf dem Server und im Voraus

Zwischen MPA und SPA gibt es Mischformen. Beim serverseitigen Rendern, auf Englisch Server-Side Rendering oder SSR, erzeugt der Server die erste Seite schon fertig als HTML, mit demselben Code, der danach im Browser läuft. Sobald das JavaScript geladen ist, übernimmt es. Danach verhält sich die Seite wie eine SPA. Für Vue erledigt das Nuxt, ein Wahlthema dieses Kurses.

Bei einer statisch erzeugten Website, auf Englisch Static Site Generation oder SSG, entstehen alle Seiten schon beim Veröffentlichen als fertige HTML-Dateien. Diese Kurs-Site ist so gebaut. Beim Veröffentlichen erzeugt das Werkzeug Astro aus jedem Kapitel eine HTML-Seite. Nur einzelne Teile wie der Knopf «Ausführen» bringen eigenes JavaScript mit. Solche Inseln von JavaScript in statischen Seiten sind eine weitere Mischform.

Die vier Bauweisen unterscheiden sich darin, wo und wann das HTML entsteht. Daraus folgt, was ein Klick lädt und was ohne JavaScript übrig bleibt.

| Bauweise | Wo und wann das HTML entsteht | Was ein Klick auf einen Link lädt | Ohne JavaScript |
|---|---|---|---|
| MPA | auf dem Server, bei jeder Anfrage oder als fertige Datei | eine ganze Seite | funktioniert |
| SPA | im Browser, aus den Daten im JSON | keine Seite, höchstens Daten | leere Seite |
| SSR | die erste Seite auf dem Server, danach im Browser | wie bei einer SPA | die Seiten sind lesbar |
| SSG | beim Veröffentlichen, als Dateien | eine ganze Seite | funktioniert |

## Die Kosten einer SPA

Vieles, was bei einer MPA der Browser oder der Server erledigt, muss eine SPA selbst übernehmen. Daraus entstehen fünf Kosten:

1. Das erste Laden dauert länger. Bevor etwas erscheint, muss der Browser das JavaScript laden und ausführen und die Daten holen. Bei einer langsamen Verbindung sehen Mitglieder so lange eine leere Seite oder eine Lademeldung.
2. Suchmaschinen und Linkvorschauen sehen weniger. Google führt JavaScript aus, aber verzögert und nicht immer vollständig. Andere Suchmaschinen und die Vorschauen in Chat-Apps sehen oft nur die fast leere Seite.
3. Ohne JavaScript geht nichts. Blockiert ein Browser das Skript oder bricht es mit einem Fehler ab, bleibt die Seite leer.
4. Die Barrierefreiheit braucht Arbeit. Wechselt die Ansicht ohne neue Seite, merkt ein Screenreader nichts davon. Der Titel ändert sich nicht und der Fokus bleibt, wo er war. Die App muss das selbst erledigen, Teil 6 und Teil 8 zeigen wie.
5. Der Aufbau wird anspruchsvoller. Ein Zustand im Browser, ein Router und Werkzeuge für den Build kommen dazu.

## Die passende Bauweise

Für Inhalte, die man vor allem liest, ist eine SPA meist die falsche Wahl. Ein Blog, eine Zeitung, eine Dokumentation oder die Seite eines Vereins mit Öffnungszeiten und Adresse laden als MPA oder als statisch erzeugte Website schneller und sind mit weniger Aufwand gebaut. Suchmaschinen finden ihre Inhalte zuverlässig, weil sie ohne JavaScript lesbar sind. Eine SPA lohnt sich, wo Menschen die App immer wieder öffnen und viel mit den Daten tun, also suchen, filtern, auswählen und eintragen.

Für Lorraine Commons trifft beides zu. Der Katalog mit Suche, Filter, Reservationen und einem Bereich für das Team ist eine Anwendung, die Mitglieder und Freiwillige oft benutzen. Die öffentlichen Informationen über den Verein lesen dagegen Menschen, die ihn noch nicht kennen und ihn über eine Suchmaschine finden. Viele Organisationen trennen deshalb die beiden Teile, eine statische Website für die Informationen und eine SPA für die Anwendung.

## Im Code

Was ein Browser ohne JavaScript zeigt, steht im HTML, das der Server schickt. So sieht die Seite `index.html` der SPA aus, die du im [nächsten Kapitel](../spa-by-hand/) baust.

::code{file="exercises/02-spa/spa-by-hand/{lang}/app/index.html"}

1. Was sieht ein Mitglied von dieser Seite, wenn der Browser das Skript blockiert?
2. Öffne diese Seite des Kurses und schalte JavaScript aus. In Chrome und Edge geht das in den Entwicklertools über das Befehlsmenü mit Ctrl+Shift+P und «Disable JavaScript», in Firefox in den Einstellungen der Entwicklertools. Lade die Seite danach neu. Was funktioniert noch und was fehlt?
3. Schalte JavaScript wieder ein, öffne in den Entwicklertools den Bereich «Netzwerk» und klick links in der Navigation auf das nächste Kapitel. Welche Anfrage erscheint für die neue Seite?
4. Eine Suchmaschine, die kein JavaScript ausführt, liest die Seite aus Frage 1 und ein Kapitel dieses Kurses. Welche Wörter findet sie jeweils?

:::solution[Antworten]
1. Nur den Kopf mit dem Link «Lorraine Commons». Das Element `<main id="app">` bleibt leer, denn erst das Skript `main.js` setzt den Katalog hinein.
2. Text, Abbildungen, Tabellen, Links und die Navigation funktionieren und die Lösungen lassen sich aufklappen. Das HTML dieser Seiten ist beim Veröffentlichen entstanden und braucht kein JavaScript. Die Knöpfe «Ausführen» und die Vorschau der Playgrounds fehlen und die Suche funktioniert nicht, denn all das braucht JavaScript.
3. Eine Anfrage vom Typ «document» für die ganze nächste Seite als HTML. Beim Klick verhält sich die Kurs-Site also wie eine MPA, ihre Seiten liegen nur schon als Dateien bereit.
4. In der Seite der SPA findet sie nur «Lorraine Commons», weil die Namen der Dinge erst mit JavaScript in die Seite kommen. Im Kapitel findet sie den ganzen Text.
:::

## Aufgaben

::::exercise[Einstieg]
Ordne jedes Angebot einer Bauweise zu und begründe in einem Satz. Zur Wahl stehen die mehrseitige Website, die SPA und die statisch erzeugte Website. Die Angebote sind die Kurs-Site WEB2, ein Webmail-Programm, die Website einer Tageszeitung, ein Online-Stadtplan und die Seite eines Fussballclubs mit Spielplan und Kontakt. Auf dem Stadtplan zeichnet man Strecken.

:::solution[Lösung]
Die Kurs-Site ist statisch erzeugt, alle Kapitel entstehen beim Veröffentlichen. Webmail ist eine SPA, man arbeitet lange darin und wechselt oft zwischen Ansichten. Die Tageszeitung ist meist eine mehrseitige Website mit Seiten vom Server, denn die Artikel müssen gefunden werden und sich schnell öffnen. Der Stadtplan ist eine SPA, er reagiert laufend auf Eingaben. Die Seite des Fussballclubs eignet sich als statisch erzeugte Website, sie wird gelesen und selten geändert. Bei den Grenzfällen zählt die Begründung mehr als die Zuordnung.
:::
::::

::::exercise[Vertiefung]
Schreib die Antwort an den Vorstand von Lorraine Commons, fünf bis acht Sätze ohne Fachbegriffe. Sie erfüllt die drei Akzeptanzkriterien aus dem Auftrag.

:::solution[Lösung]
Zum Beispiel diese Antwort.

> Eine gewöhnliche Website lädt bei jedem Klick eine neue Seite vom Server. Eine App lädt einmal alles Nötige und zeigt danach jede Ansicht sofort an. Das hilft beim Katalog, denn Mitglieder suchen, filtern und reservieren Dinge. Die Freiwilligen an der Theke arbeiten während der ganzen Öffnungszeit damit. Ausserdem kann eine halb ausgefüllte Reservation erhalten bleiben, während jemand im Katalog nachschaut. Eine App hat aber auch zwei Nachteile. Das erste Öffnen dauert etwas länger und Suchmaschinen finden ihre Inhalte schlechter. Darum schlage ich zwei Teile vor. Die Informationen über den Verein bleiben eine gewöhnliche Website, die man über Suchmaschinen findet. Der Katalog wird eine App für Mitglieder und Freiwillige.

Die Antwort kommt ohne Fachbegriffe aus, nennt zwei Vorteile und zwei Nachteile und leitet die Empfehlung daraus ab.
:::
::::

::::exercise[Knobelei]
Die Mitglieder sollen Links auf einzelne Dinge in Chats teilen können und Menschen mit einem Screenreader sollen den Katalog ohne Hürden benutzen. Welche Aufgaben muss die SPA dafür selbst übernehmen, die bei einer mehrseitigen Website der Browser oder der Server erledigt? Nenne mindestens vier.

:::solution[Lösung]
1. Jede Ansicht braucht eine eigene Adresse, damit ein Link direkt zum Ding führt und der Knopf «Zurück» funktioniert.
2. Beim Wechsel der Ansicht muss die App den Titel der Seite anpassen.
3. Sie muss den Fokus an den Anfang der neuen Ansicht setzen oder den Wechsel ansagen lassen, damit ein Screenreader ihn bemerkt.
4. Sie muss beim Wechsel an den Anfang springen und beim Zurück die alte Position wiederherstellen.
5. Für Linkvorschauen in Chats braucht es Angaben, die ohne JavaScript lesbar sind, etwa mit Seiten vom Server oder vorab erzeugten Seiten für die Dinge.

In Teil 6 übernimmt Vue Router die Adressen und mit der Option `scrollBehavior` die Scrollposition. Titel und Fokus setzt die App dort selbst, in einer Funktion, die nach jeder Navigation läuft. Der fünfte Punkt ist ein Grund für SSR, das Wahlthema zu Nuxt zeigt ihn.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Eine SPA gilt als schneller als jede Website. | Nach dem ersten Laden ja, beim ersten Laden meist nicht. Beides messen, etwa im Netzwerk-Panel aus [Kapitel «Werkzeuge»](../tools/). |
| Es heisst, Suchmaschinen sähen eine SPA genau wie eine gewöhnliche Seite. | Google führt JavaScript aus, aber verzögert, viele andere Suchmaschinen und die Linkvorschauen in Chats tun es nicht. Für Inhalte, die gefunden werden müssen, SSR oder statische Seiten wählen. |
| Eine SPA scheint ohne Framework nicht möglich. | Das [nächste Kapitel](../spa-by-hand/) baut eine von Hand. Ein Framework macht die Arbeit leichter, nicht erst möglich. |
| SSR wird so verstanden, dass im Browser kein JavaScript mehr läuft. | Bei SSR kommt die erste Seite fertig vom Server, danach übernimmt JavaScript wie bei einer SPA. |
| Es heisst, eine SPA brauche keinen Server. | Die Dateien der SPA liegen auf einem Server und die Daten kommen von einer API, auch wenn kein Server Seiten erzeugt. |
| Ein KI-Assistent schlägt für jede Website ein SPA-Framework vor. | Zuerst klären, ob Menschen die Inhalte vor allem lesen oder mit ihnen arbeiten. |

## Selbstcheck

::::selfcheck
1. Was schickt der Server bei einem Klick in einer mehrseitigen Website und was in einer SPA?
2. Worin unterscheiden sich serverseitiges Rendern und statisch erzeugte Seiten?
3. Nenne drei Kosten einer SPA.
4. Für welche Teile von Lorraine Commons lohnt sich eine SPA, für welche nicht?

:::solution[Antworten]
1. Bei einer mehrseitigen Website schickt der Server eine ganze neue Seite. In einer SPA schickt er beim Klick oft gar nichts, höchstens Daten als JSON, die Anzeige baut das JavaScript.
2. Beim serverseitigen Rendern entsteht die Seite bei jeder Anfrage auf dem Server. Statisch erzeugte Seiten entstehen einmal beim Veröffentlichen und liegen danach als Dateien bereit.
3. Zum Beispiel ein langsameres erstes Laden, weniger Sichtbarkeit für Suchmaschinen und Linkvorschauen, eine leere Seite ohne JavaScript, Mehrarbeit für die Barrierefreiheit und ein anspruchsvollerer Aufbau.
4. Für den Katalog mit Suche, Reservationen und dem Bereich für das Team lohnt sie sich. Für die öffentlichen Informationen über den Verein nicht, die sollen Suchmaschinen finden.
:::
::::

:::assignment
Der Vorstand ist einverstanden, der Katalog wird eine App. Martina Hostettler bittet dich um eine erste Version ohne Hilfsmittel, mit dem Katalog und einer Seite für jedes Ding.
:::
