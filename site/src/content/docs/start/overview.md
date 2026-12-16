---
title: Kursüberblick
description: Wie der Kurs aufgebaut ist, wie du mit ihm arbeitest, wer Lorraine Commons ist und wie du mit KI lernst, ohne dir das Lernen abnehmen zu lassen.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler hat die erste Nachricht geschickt, noch bevor es eine App gibt.

> Unser Katalog steht in einer Tabelle, die nur an der Theke offen ist. Mitglieder rufen während der Öffnungszeiten an und fragen, ob die Bohrmaschine da ist, und die Ausleihen schreiben wir auf Papier. Der Vorstand wünscht sich eine App, in der Mitglieder sehen, was da ist, und Dinge reservieren können. Kannst du uns dabei helfen?
:::

:::goals
Nach diesem Kapitel kannst du

- erklären, wie der Kurs aufgebaut ist und wie ein Kapitel abläuft,
- sagen, wo du Aufgaben, Tests und Lösungen findest,
- beschreiben, wer Lorraine Commons ist und was die App können soll,
- KI-Werkzeuge so einsetzen, dass du dabei selbst etwas lernst.
:::

## Der Kurs im Überblick

In den Teilen 0 bis 7 lernst du, was eine Single Page Application ausmacht und wie du eine mit Vue baust. Eine Single Page Application, kurz SPA, lädt einmal eine Seite und tauscht danach nur noch Inhalte aus, statt für jeden Klick eine neue Seite vom Server zu holen. Nach Teil 7 folgt eine [Prüfung](../../exam/), und zum Schluss setzt du ein eigenes Projekt um. Teil 8 zeigt im Selbststudium, wie du eine App strukturierst, testest, barrierefrei machst und veröffentlichst. Er ist freiwillig und hilft dir im Projekt. Wie Prüfung und Projekt bewertet werden, steht unter [Leistungsbeurteilung](../../assessment/).

![Der Kurs im Überblick. Eine Reihe von Karten zeigt die Reihenfolge des Moduls von links nach rechts. Auf die Teile 0 bis 7 folgen die Prüfung und das Projekt, das Teil 8 freiwillig im Selbststudium begleitet. Darunter stehen die Namen der Teile.](../../../assets/figures/de/p0c1-course-map.svg)

Neben den Teilen gibt es die [JS-Werkstatt](../../js/) mit zehn Einheiten zu den Grundlagen von JavaScript. Welche davon du auffrischen solltest, zeigt dir der [Einstiegstest](../entry-test/). [Wahlthemen](../../optional/overview/) wie TypeScript oder End-to-End-Tests bearbeitest du selbständig, wenn dein Projekt sie braucht. Fachbegriffe schlägst du im [Glossar](../../glossary/) nach.

## So arbeitest du

Der Kurs ist für das Selbststudium geschrieben. Du arbeitest im Unterricht mit den Kapiteln, und deine Lehrperson gibt zwischendurch kurze Inputs, beantwortet Fragen und schaut dir über die Schulter. Was du im Unterricht nicht fertig machst, schliesst du zu Hause ab.

Jedes Kapitel folgt derselben Reihenfolge. Es beginnt mit einem Auftrag von Lorraine Commons und den Lernzielen. Dann kommt die Idee, oft mit einer Abbildung, und ein Beispiel, das Schritt für Schritt entsteht. Ein Kasten «Exkurs» geht über den Stoff hinaus, du kannst ihn auslassen. In Teil 8 und in den Wahlthemen zeigt der Abschnitt «In deinem Projekt», wie du das Kapitel auf dein eigenes Projekt überträgst. Im Abschnitt «Im Code» sagst du voraus, was ein Stück Code tut, bevor du es ausführst, untersuchst und veränderst, und vergleichst danach mit den aufklappbaren Antworten.

Danach folgen Aufgaben auf drei Stufen, «Einstieg», «Vertiefung» und «Knobelei», eine Tabelle mit typischen Fehlern und ein Selbstcheck. Am Schluss steht der nächste Auftrag. Die Einheiten der JS-Werkstatt sind kürzer gebaut, sie haben keinen Auftrag, keinen Abschnitt «Im Code» und keine Tests, und ihr Selbstcheck stellt drei Fragen statt vier.

Zu den Aufgaben gibt es Übungsprojekte mit automatischen Tests. Die Tests zeigen dir, welche Aufgaben erfüllt sind, und zu Beginn schlagen die meisten fehl. Die Lösungen stehen aufklappbar im Kapitel. Öffne sie erst, wenn du es selbst versucht hast, sonst übst du nur das Lesen. Am Ende jedes Teils prüfst du mit einem Kompetenzraster, ob du für den nächsten Teil bereit bist, und wiederholst den Teil mit Repetitionsaufgaben, die du ohne Editor löst.

## Lorraine Commons

Lorraine Commons ist ein Verein im Lorraine-Quartier in Bern, den es nur in diesem Kurs gibt. Er betreibt eine Bibliothek der Dinge. Mitglieder leihen dort Dinge aus, die sie selten brauchen, etwa eine Bohrmaschine, ein Zelt, einen Raclette-Ofen oder eine Festbankgarnitur, und müssen sie so nicht selbst kaufen. «Commons» ist das englische Wort für Gemeingüter.

Der Verein hat rund 300 Mitglieder, die CHF 40 im Jahr bezahlen, und rund 60 Dinge in sechs Kategorien. Für jedes Ding gibt es ein Pfand zwischen CHF 10 und CHF 80, eine Ausleihe dauert höchstens sieben Tage. Freiwillige stehen am Mittwoch von 17 bis 19 Uhr und am Samstag von 10 bis 13 Uhr an der Theke.

Martina Hostettler ist im Vorstand für alles Digitale zuständig. Sie bringt in jedem Kapitel einen Auftrag, meist als User Story mit Akzeptanzkriterien. Du entwickelst die App, und sie wächst von Teil zu Teil.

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

## Lernen mit KI

KI-Assistenten erklären Code und finden Fehler, und auf Wunsch schreiben sie ganze Lösungen. Das kann dir beim Lernen helfen, es kann dir das Lernen aber auch abnehmen. Löst eine KI die Aufgabe, hast du hinterher eine Lösung, verstehst sie aber nicht. Dieses Verständnis brauchst du in der Prüfung und im Screencast deines Projekts.

Diese fünf Regeln helfen dir, mit einem Assistenten selbst zu lernen.

1. Versuch es zuerst selbst, mindestens zehn Minuten. Wer hängen bleibt und dann fragt, versteht die Antwort besser.
2. Frag nach einem Hinweis statt nach der Lösung, zum Beispiel «Erkläre mir, warum dieser Test fehlschlägt, aber zeig mir keinen Code».
3. Lass dir Code erklären, den du nicht verstehst, Zeile für Zeile.
4. Prüf, was die KI liefert. Assistenten schreiben bei Vue oft Muster, die der Kurs nicht verwendet oder die veraltet sind, etwa die Options API statt `<script setup>` oder Vuex statt Pinia. Die Tabellen «Typische Fehler» in den Kapiteln zeigen die häufigsten Fälle.
5. Gib nie Passwörter, Schlüssel oder Personendaten in ein KI-Werkzeug ein.

Im Projekt darfst du KI einsetzen, auch für Code. Im Screencast zeigst du, dass du deinen Code verstehst. Mehr dazu steht im [Projektauftrag](../../project/assignment/).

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
Öffne das Kapitel [Props](../../components/props/) und finde darin die Teile des Kapitelablaufs. Wo steht der Auftrag, wo die Idee, wo der Exkurs und wo der Abschnitt «Im Code», und welche drei Aufgaben gibt es?

:::solution[Lösung]
Der Auftrag steht ganz oben, gefolgt von den Lernzielen. Die Idee beginnt mit den Abschnitten «Eine Karte für alle Dinge» und «Props deklarieren», im zweiten steht eine Abbildung. Der Exkurs «Props destrukturieren» folgt auf den Abschnitt über Pflicht und Standardwert. Der Abschnitt «Im Code» arbeitet mit dem Beispiel zur Verfügbarkeit. Die Aufgaben sind das Pfand («Einstieg»), das Datum, ab dem ein Ding wieder frei ist («Vertiefung»), und eine Komponente für die Liste («Knobelei»). Am Schluss folgen typische Fehler, der Selbstcheck und der nächste Auftrag.
:::
::::

::::exercise[Knobelei]
Du kommst bei einer Aufgabe nicht weiter, weil ein Test fehlschlägt. Schreib eine Anfrage an einen KI-Assistenten, die dir weiterhilft, ohne dir die Lösung zu verraten.

:::solution[Lösung]
Zum Beispiel diese Anfrage.

> Ich lerne Vue und löse eine Übung. Der Test «zeigt das Pfand mit zwei Stellen nach dem Punkt» schlägt fehl, die Meldung steht unten. Erkläre mir, was die Meldung bedeutet und in welche Richtung ich suchen muss. Zeig mir keinen fertigen Code.

Die Anfrage sagt, dass du lernst, gibt die Fehlermeldung mit und verlangt ausdrücklich einen Hinweis statt einer Lösung.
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
