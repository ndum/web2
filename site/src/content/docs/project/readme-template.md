---
title: README-Vorlage
description: Eine kurze Vorlage für das README deines Projekts, die erklärt, wie man es startet und was man dafür braucht.
sidebar:
  order: 3
---

Das README erklärt, wie man dein Projekt startet. Deine Lehrperson folgt ihm auf einem frischen Klon, so wie es das Kriterium «Lauffähigkeit» im [Projektauftrag](../assignment/#bewertung) beschreibt. Kopiere die Vorlage in die Datei `README.md` deines Repositorys, ersetze die Hinweise in den eckigen Klammern und lass weg, was dein Projekt nicht braucht.

````md
# [Name des Projekts]

[Ein oder zwei Sätze, was die App tut und für wen.]

## Voraussetzungen

- Node.js [Version] mit npm
- [weitere Software, etwa Docker für ein eigenes Backend]

## Starten

```bash
npm install
npm run dev
```

Die App läuft danach unter [Adresse, etwa http://localhost:5173].

## Was man sonst braucht

[Umgebungsvariablen aus `.env.example`, ein Schlüssel für eine API und woher man ihn bekommt, Testkonten mit ihren Rollen, ein Backend, das vorher laufen muss.]

## Tests

```bash
npm test
```
````

Ein Schlüssel für eine API gehört nie ins Repository. Leg für jede Umgebungsvariable eine Zeile in `.env.example` an und schreib ins README, woher man den Wert bekommt.
