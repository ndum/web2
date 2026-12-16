---
title: Kursüberblick
description: Wie der Kurs aufgebaut ist, wie du mit ihm arbeitest und wer Lorraine Commons ist, der Verein, für den du eine App baust.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler hat die erste Nachricht geschickt, noch bevor es eine App gibt.

> Unser Katalog steht in einer Tabelle, die nur an der Theke offen ist. Mitglieder rufen während der Öffnungszeiten an und fragen, ob die Bohrmaschine da ist. Die Ausleihen schreiben wir auf Papier. Der Vorstand wünscht sich eine App, in der Mitglieder Dinge reservieren und sehen können, was da ist. Kannst du uns dabei helfen?
:::

:::goals
Nach diesem Kapitel kannst du:

- Erklären, wie der Kurs aufgebaut ist und wie ein Kapitel abläuft
- Sagen, wo du Aufgaben, Tests und Lösungen findest
- Beschreiben, wer Lorraine Commons ist und was die App können soll
:::

## Der Kurs im Überblick

In den Teilen 0 bis 7 lernst du, was eine Single Page Application ausmacht und wie du eine mit Vue baust. Eine Single Page Application, kurz SPA, lädt einmal eine Seite und tauscht danach nur noch Inhalte aus, statt für jeden Klick eine neue Seite vom Server zu holen. Nach Teil 7 folgt eine [Prüfung](../../exam/) und zum Schluss setzt du ein eigenes Projekt um. Teil 8 zeigt im Selbststudium, wie du eine App strukturierst, testest, barrierefrei machst und veröffentlichst und wie du dabei mit KI-Agenten arbeitest. Er ist freiwillig und hilft dir im Projekt. Wie Prüfung und Projekt bewertet werden, steht unter [Leistungsbeurteilung](../../assessment/).

![Der Kurs im Überblick. Eine Reihe von Karten zeigt die Reihenfolge des Moduls von links nach rechts. Auf die Teile 0 bis 7 folgen die Prüfung und das Projekt, das Teil 8 freiwillig im Selbststudium begleitet. Darunter stehen die Namen der Teile.](../../../assets/figures/de/p0c1-course-map.svg)

Neben den Teilen gibt es die [JS-Werkstatt](../../js/) mit zehn Einheiten zu den Grundlagen von JavaScript. Welche davon du auffrischen solltest, zeigt dir der [Einstiegstest](../entry-test/). [Wahlthemen](../../optional/overview/) wie TypeScript oder End-to-End-Tests bearbeitest du selbständig, wenn dein Projekt sie braucht. Fachbegriffe schlägst du im [Glossar](../../glossary/) nach.

## So arbeitest du

Der Kurs ist für das Selbststudium geschrieben. Du arbeitest im Unterricht mit den Kapiteln. Deine Lehrperson gibt zwischendurch kurze Inputs, beantwortet Fragen und schaut dir über die Schulter. Was du im Unterricht nicht fertig machst, schliesst du zu Hause ab.

Jedes Kapitel folgt derselben Reihenfolge. Es beginnt mit einem Auftrag von Lorraine Commons und den Lernzielen. Dann kommt die Idee, oft mit einer Abbildung, dazu ein Beispiel, das Schritt für Schritt entsteht. Ein Kasten «Exkurs» geht über den Stoff hinaus, du kannst ihn auslassen. In Teil 8 und in den Wahlthemen zeigt der Abschnitt «In deinem Projekt», wie du das Kapitel auf dein eigenes Projekt überträgst. Im Abschnitt «Im Code» sagst du voraus, was ein Stück Code tut, bevor du es ausführst, untersuchst und veränderst. Anschliessend vergleichst du mit den aufklappbaren Antworten.

Danach folgen Aufgaben auf drei Stufen, «Einstieg», «Vertiefung» und «Knobelei», eine Tabelle mit typischen Fehlern und ein Selbstcheck. Am Schluss steht der nächste Auftrag. Die Einheiten der JS-Werkstatt sind kürzer gebaut, sie haben keinen Auftrag, keinen Abschnitt «Im Code» und keine Tests. Ihr Selbstcheck stellt drei Fragen statt vier.

Zu den Aufgaben gibt es Übungsprojekte mit automatischen Tests. Die Tests zeigen dir, welche Aufgaben erfüllt sind. Zu Beginn schlagen die meisten fehl. Die Lösungen stehen aufklappbar im Kapitel. Öffne sie erst, wenn du es selbst versucht hast, sonst übst du nur das Lesen. Wie du KI-Werkzeuge dabei einsetzt, ohne dir das Lernen abnehmen zu lassen, zeigt [Kapitel 0.3](../tools-and-ai/). Am Ende jedes Teils prüfst du mit einem Kompetenzraster, ob du für den nächsten Teil bereit bist. Mit Repetitionsaufgaben, die du ohne Editor löst, wiederholst du den Teil.

## Lorraine Commons

Lorraine Commons ist ein Verein im Lorraine-Quartier in Bern, den es nur in diesem Kurs gibt. Er betreibt eine Bibliothek der Dinge. Mitglieder leihen dort Dinge aus, die sie selten brauchen, etwa eine Bohrmaschine, ein Zelt, einen Raclette-Ofen oder eine Festbankgarnitur. So müssen sie diese Dinge nicht selbst kaufen. «Commons» ist das englische Wort für Gemeingüter.

Der Verein hat rund 60 Dinge in sechs Kategorien und rund 300 Mitglieder, die CHF 40 im Jahr bezahlen. Für jedes Ding gibt es ein Pfand zwischen CHF 10 und CHF 80, eine Ausleihe dauert höchstens sieben Tage. Freiwillige stehen am Mittwoch von 17 bis 19 Uhr und am Samstag von 10 bis 13 Uhr an der Theke.

Martina Hostettler ist im Vorstand für alles Digitale zuständig. Sie bringt in jedem Kapitel einen Auftrag, meist als User Story mit Akzeptanzkriterien. Du entwickelst die App, die von Teil zu Teil wächst.

| Teil | Was die App danach kann |
|---|---|
| 1 | Hilfsfunktionen werten die Daten des Katalogs aus |
| 2 | ein erster Katalog, von Hand in JavaScript gebaut |
| 3 | der Katalog in Vue mit Suche, Filter und Reservationsformular |
| 4 | Karten, Suchfeld und Dialog als eigene Komponenten |
| 5 | die App merkt sich Suche und Favoriten |
| 6 | eigene Seiten, Links zu jedem Ding und ein Bereich für das Team |
| 7 | Daten und Reservationen über die API des Vereins |
| 8 | getestet, barrierefrei und veröffentlicht |

## Aufgaben

::::exercise[Einstieg]
Lies die Nachricht von Martina Hostettler noch einmal. Formuliere drei Dinge, die die App für Mitglieder können muss, als User Stories nach dem Muster «Als Mitglied möchte ich …, damit …».

:::solution[Lösung]
Zum Beispiel diese drei.

1. Als Mitglied möchte ich sehen, ob ein Ding gerade da ist, damit ich nicht anrufen muss.
2. Als Mitglied möchte ich ein Ding für bestimmte Tage reservieren, damit ich es sicher bekomme.
3. Als Mitglied möchte ich im Katalog suchen, damit ich ein Ding schnell finde.

Eine gute User Story nennt, wer etwas will, was diese Person will und wozu. Das «damit» hilft später zu entscheiden, ob eine Lösung das eigentliche Problem löst.
:::
::::

::::exercise[Vertiefung]
Öffne das Kapitel [Props](../../components/props/) und finde darin die Teile des Kapitelablaufs. Wo steht der Auftrag, wo die Idee, wo der Exkurs und wo der Abschnitt «Im Code»? Welche drei Aufgaben gibt es?

:::solution[Lösung]
Der Auftrag steht ganz oben, gefolgt von den Lernzielen. Die Idee beginnt mit den Abschnitten «Eine Karte für alle Dinge» und «Props deklarieren», im zweiten steht eine Abbildung. Der Exkurs «Props destrukturieren» folgt auf den Abschnitt über Pflicht und Standardwert. Der Abschnitt «Im Code» arbeitet mit dem Beispiel zur Verfügbarkeit. Die Aufgaben sind das Pfand («Einstieg») und das Datum, ab dem ein Ding wieder frei ist («Vertiefung»). Dazu kommt eine Komponente für die Liste («Knobelei»). Am Schluss folgen typische Fehler, der Selbstcheck und der nächste Auftrag.
:::
::::

::::exercise[Knobelei]
Nimm deine drei User Stories aus der Aufgabe «Einstieg». Nach welchem Teil des Kurses kann die App erfüllen, was die Story verlangt? Die Tabelle im Abschnitt über Lorraine Commons hilft dir dabei.

:::solution[Lösung]
Für die drei User Stories der Lösung zum Einstieg gilt Folgendes.

1. Ob ein Ding gerade da ist, zeigt schon der erste Katalog in Teil 2. Aktuell sind diese Angaben aber erst ab Teil 7, wenn Ausleihen und Rückgaben über die API des Vereins laufen.
2. Das Formular für eine Reservation gibt es ab Teil 3. Gespeichert wird die Reservation aber erst in Teil 7 über die API des Vereins.
3. Suchen kannst du im Katalog ab Teil 3.

Eine Story ist oft erst erfüllt, wenn mehrere Teile zusammenkommen. Darum lohnt es sich, bei jedem Teil zu fragen, welche Story danach wirklich erfüllt ist.
:::
::::

## Selbstcheck

::::selfcheck
1. In welcher Reihenfolge laufen die Teile eines Kapitels ab?
2. Wozu dienen die Tests in den Übungsprojekten?
3. Warum lohnt es sich, eine Lösung erst nach einem eigenen Versuch zu öffnen?
4. Wie zeigst du im Projekt, dass du deinen Code verstehst?

:::solution[Antworten]
1. Auftrag und Lernziele, die Idee mit Beispiel und allenfalls einem Exkurs, in Teil 8 und den Wahlthemen «In deinem Projekt», dann «Im Code» mit Antworten, die Aufgaben auf drei Stufen, typische Fehler, der Selbstcheck und der nächste Auftrag.
2. Sie zeigen dir sofort, welche Aufgaben erfüllt sind und wo noch etwas fehlt.
3. Wer selbst sucht, merkt, was er oder sie noch nicht versteht. Beim blossen Lesen einer Lösung bleibt davon wenig hängen.
4. Im Screencast erklärst du Eigenheiten deines Codes, jeweils mit der Datei, was die Stelle tut und warum du sie so gebaut hast.
:::
::::

:::assignment
Martina Hostettler freut sich, dass du mitmachst. «Bevor wir loslegen, richte deinen Laptop ein. Im Kapitel [Einrichten](../setup/) steht, was du brauchst.»
:::
