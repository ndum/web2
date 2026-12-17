---
title: Projektideen
description: Richtungen für eine eigene Projektidee aus Vereinen, Schulen, Hobbys und kleinen Betrieben, was eine Idee tragfähig macht und warum nachgebaute Tutorial-Apps nicht freigegeben werden.
sidebar:
  order: 2
---

Die Idee für dein Projekt wählst du selbst. Am leichtesten fällt das, wenn du Leute fragen kannst, die eine App brauchen könnten. Diese Seite gibt Richtungen, keine fertigen Aufträge. Deine Lehrperson gibt die Idee mit der Projekteingabe frei.

## Richtungen

Viele gute Ideen kommen aus einem Umfeld, das du kennst.

1. Ein Verein, etwa ein Sportclub mit Trainingsplänen, Anwesenheiten und Fahrgemeinschaften zu Spielen, oder eine Musikgruppe mit Proben, Liedern und Setlisten.
2. Eine Schule oder ein Lehrbetrieb, etwa eine Übersicht über Prüfungen mit Lernplänen oder eine Reservation von Räumen und Geräten.
3. Ein Hobby, etwa eine Sammlung mit Zustand und Wert der Stücke, ein Logbuch für Touren mit Strecken und Wetter oder ein Gartenkalender mit Saat und Ernte.
4. Ein kleiner Betrieb, etwa Bestellungen für einen Hofladen, Termine für ein Atelier oder Dienstpläne für ein Café.
5. Ein Quartier, etwa eine Tauschbörse für Saatgut, ein Kalender für Quartierfeste oder Kurse in einem Gemeinschaftszentrum.

Eine Ausleihe von Dingen wie im Fallbeispiel ist zu nahe an Lorraine Commons. Wähl ein anderes Thema oder eine Idee, die deutlich mehr kann.

## Eine Idee prüfen

Eine Idee trägt das Projekt, wenn genug Umfang und Komplexität darin stecken, um im [Bewertungsraster](../assignment/#bewertung) über die Stufe 2 hinauszukommen. Diese Fragen helfen beim Prüfen.

1. Hat die App mehrere Bereiche mit eigenen Funktionen, etwa Planen, Verwalten und Auswerten?
2. Haben die Daten Beziehungen, etwa Teams mit Trainings und Spielern, statt einer einzigen Liste?
3. Mit welchen Diensten arbeitet die App zusammen und liest oder schreibt sie dort Daten?
4. Gibt es Abläufe über mehrere Schritte oder Rollen mit verschiedenen Rechten?
5. Passt das Ganze in etwa 20 Lektionen? Plane einen Kern, der sicher fertig wird. Erweiterungen kommen danach.

## Externe Schnittstellen

Eine öffentliche API liefert Daten, die du nicht selbst erfassen musst. Offene Daten von Bund, Kantonen und Gemeinden findest du auf [opendata.swiss](https://opendata.swiss/), Fahrpläne des öffentlichen Verkehrs über [transport.opendata.ch](https://transport.opendata.ch/) und Wetterdaten bei [Open-Meteo](https://open-meteo.com/). Prüf vor der Wahl, ob die API ohne Schlüssel funktioniert. Ein Schlüssel im Code des Browsers ist für alle lesbar. Ein geheimer Schlüssel, mit dem jemand in deinem Namen eine API nutzt, gehört darum auf einen Server.

Soll deine App Daten speichern, die andere sehen, brauchst du ein Backend. Das kann ein eigener Server sein, wie im Wahlthema [Eigenes Backend](../../optional/backend/), oder ein Dienst mit Datenbank und Anmeldung wie Supabase oder Firebase. Deren öffentlichen Schlüssel darf der Browser kennen. Die Daten schützen Regeln auf dem Dienst, die du selbst festlegst, bei [Supabase](https://supabase.com/docs/guides/api/api-keys) die Row Level Security und bei [Firebase](https://firebase.google.com/docs/projects/api-keys) die Security Rules. Ohne passende Schnittstelle simulierst du die Daten mit einer Attrappe im Browser, wie die Demo der Fallbeispiel-App. Beim Kriterium «Externe Schnittstellen» bleibt das Projekt dann aber tief.

## Nachgebaute Tutorial-Apps

Eine App, die ein bekanntes Tutorial nachbaut, gibt deine Lehrperson nicht frei, etwa eine reine ToDo-Liste, ein Zähler oder eine Wetteranzeige ohne eigene Idee. Solche Apps zeigen nicht, dass du eine SPA selbst entwerfen kannst. Ihre Lösungen stehen hundertfach im Netz. Eine bekannte Art von App kann trotzdem passen, wenn sie für eine bestimmte Gruppe eigene Regeln, eigene Daten und eigene Seiten bekommt.
