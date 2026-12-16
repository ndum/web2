---
title: Projektauftrag
description: Eine eigene Single Page Application mit Projekteingabe, Voraussetzungen, Screencast und Bewertungsraster.
sidebar:
  order: 1
  badge:
    text: Abgabe
    variant: tip
---

Nach der Prüfung baust du eine eigene Single Page Application. Die Idee wählst du selbst. Wie das Projekt in die Modulnote eingeht, steht unter [Leistungsbeurteilung](../../assessment/).

## Rahmen

Für das Projekt sind etwa 20 Lektionen pro Person vorgesehen und fast alle davon finden im Unterricht statt. Du arbeitest allein oder nach Absprache mit deiner Lehrperson zu zweit. Ein Zweierteam bekommt eine gemeinsame Note. Für dieselbe Stufe im Raster erwartet deine Lehrperson mehr Umfang und Komplexität.

Du darfst jedes Framework verwenden, mit dem eine SPA mit clientseitigem Routing entsteht, etwa React, Angular oder Svelte. Dringend empfohlen ist Vue, weil du damit direkt auf dem Kurs aufbaust. Auch die Diplomprüfung spricht dafür.

KI-Werkzeuge sind erlaubt, auch beim Programmieren. Was zählt, ist dein Projekt und dass du im Screencast erklären kannst, wie es gebaut ist. Wie du sie einsetzt, zeigen [Kapitel 0.3](../../start/tools-and-ai/) für das Lernen und [Kapitel 8.8](../../architecture/building-with-agents/) für die Arbeit mit einem Agenten an einem ganzen Projekt.

Die Idee muss eigenständig sein. Eine nachgebaute Tutorial-App wie eine reine To-do-Liste gibt deine Lehrperson nicht frei. Anregungen findest du bei den [Projektideen](../ideas/).

## Ablauf

1. Nach der Prüfung erklärt dir deine Lehrperson den Ablauf und du reichst eine kurze Projekteingabe ein.
2. Deine Lehrperson gibt die Eingabe frei oder verlangt Anpassungen. Erst danach beginnt die Umsetzung.
3. Du setzt das Projekt um und committest regelmässig, über die ganze Projektzeit.
4. Bis zum Termin deiner Lehrperson gibst du den Code mit dem README und den Screencast ab.

Die Projekteingabe ist kurz, eine halbe Seite genügt. Sie beschreibt diese Punkte:

- Die Idee und für wen die App gedacht ist
- Die wichtigsten Funktionen
- Die Daten und die externen Schnittstellen, etwa eine öffentliche API, einen Dienst mit Anmeldung oder ein eigenes Backend
- Das Framework

Termine, Abgabekanal und die Regeln bei Verspätungen nennt dir deine Lehrperson.

## Voraussetzungen

Bewertet wird dein Projekt, wenn alle diese Punkte erfüllt sind:

- Deine Lehrperson hat die Projekteingabe freigegeben.
- Die App ist eine SPA mit clientseitigem Routing.
- Das Repository ist für deine Lehrperson zugänglich und zeigt Commits über die ganze Projektzeit.
- Das README erklärt, wie man das Projekt startet.
- Der Screencast liegt rechtzeitig vor.

Das Produkt muss nicht öffentlich erreichbar sein. Es genügt, wenn es auf deinem Rechner läuft und im Screencast zu sehen ist.

## README

Das README bleibt kurz. Es erklärt, wie man das Projekt installiert und startet. Es nennt auch, was man sonst dafür braucht, etwa Umgebungsvariablen, einen Schlüssel für eine API oder ein Testkonto. Mehr Dokumentation verlangt der Auftrag nicht, die Zeit steckst du besser ins Projekt. Eine Vorlage steht unter [README-Vorlage](../readme-template/).

## Screencast

Der Screencast dauert höchstens zehn Minuten, auch im Zweierteam. Was länger ist, wird nicht bewertet. Ton ist Pflicht, die Kamera freiwillig. Du darfst schneiden, der Code muss aber gut lesbar sein. Lade den Screencast nur über den Kanal hoch, den deine Lehrperson nennt, nie auf eine öffentliche Plattform.

Zeig zuerst, wozu dein Produkt dient und für wen. Führ danach seine Funktionen vor, auch was passiert, wenn eine Schnittstelle einen Fehler meldet oder keine Daten da sind. Zum Schluss erklärst du Eigenheiten deines Codes, jeweils mit der Datei, was die Stelle tut und warum du sie so gebaut hast. Im Zweierteam sprecht ihr beide.

## Bewertung

Das Raster hat zehn Kriterien und jedes bekommt 0 bis 3 Punkte. Die Stufen bedeuten bei allen Kriterien dasselbe.

| Stufe | Bedeutung |
|---|---|
| 0 | nicht vorhanden |
| 1 | ansatzweise |
| 2 | solide umgesetzt |
| 3 | umfangreich und anspruchsvoll |

Die Beispiele in der Tabelle zeigen, woran deine Lehrperson die Stufe 3 erkennt. Sie sind keine Liste zum Abhaken, ein Projekt kann diese Stufe auch auf einem anderen Weg erreichen.

| Bereich | Kriterium | Was zählt | Beispiele für Stufe 3 |
|---|---|---|---|
| Umfang und Komplexität | 1 Funktionsumfang | wie viele und wie verschiedene Funktionen die App bietet | mehrere zusammenhängende Bereiche, Abläufe über mehrere Schritte, Funktionen für verschiedene Rollen |
| Umfang und Komplexität | 2 Daten und Zustand | wie reich das Datenmodell ist und wie die App ihren Zustand führt | mehrere verknüpfte Arten von Daten, abgeleitete Werte, geteilter Zustand über mehrere Bereiche, Zustand in der Adresse |
| Umfang und Komplexität | 3 Externe Schnittstellen | wie die App mit Diensten ausserhalb zusammenarbeitet | Lesen und Schreiben über eine API, eine Anmeldung, Echtzeit, mehrere Dienste kombiniert, ein eigenes Backend |
| Umfang und Komplexität | 4 Navigation und Abläufe | wie die App durch ihre Seiten und Abläufe führt | verschachtelte Layouts, Guards mit Rollen, dynamische Routen, mehrstufige Abläufe, deren Stand erhalten bleibt |
| Umsetzung | 5 Architektur und Entscheide | wie der Code aufgebaut ist und ob die Entscheide dahinter nachvollziehbar sind | klare Schichten nach Feature, eine eigene Schicht für die API, gezielt eingesetzte Muster, Entscheide, die im Screencast begründet werden |
| Umsetzung | 6 Qualität | wie zuverlässig und zugänglich die App ist | Tests der wichtigen Abläufe, Fehler der API und ungültige Eingaben sauber behandelt, mit der Tastatur bedienbar, lesbarer Code |
| Umsetzung | 7 Lauffähigkeit | ob das Projekt mit den Angaben im README startet und läuft | startet auf einem frischen Klon nur mit den Befehlen des README, läuft ohne Fehler in der Konsole, dazu etwa ein Workflow, der testet und baut |
| Screencast | 8 Produkt | ob klar wird, wozu die App dient und für wen | Zweck, Zielgruppe und Hauptablauf in wenigen Minuten verständlich gezeigt |
| Screencast | 9 Funktionen | wie vollständig die Funktionen gezeigt werden | alle wichtigen Funktionen gezeigt, auch wie die App mit Fehlern und leeren Daten umgeht |
| Screencast | 10 Eigenheiten im Code | wie gut die Eigenheiten des eigenen Codes erklärt werden | mehrere Eigenheiten erklärt, jede mit Datei, Zweck und Begründung, darunter die Anbindung einer Schnittstelle und ein Entscheid mit seiner Alternative |

Die Note berechnet sich linear aus den Punkten, Note = Punkte / 30 × 5 + 1, auf Zehntel gerundet. Wer alle zehn Kriterien solide umsetzt, kommt auf 20 Punkte und die Note 4,3. Für eine 5 oder eine 6 braucht es mehrere Kriterien auf Stufe 3, vor allem bei Umfang und Komplexität. Einen Bonus gibt es nicht, Mehrleistungen zählen bei Umfang und Komplexität.
