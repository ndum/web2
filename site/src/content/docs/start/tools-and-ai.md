---
title: Werkzeuge und KI
description: Welche Werkzeuge der Kurs verwendet, wie sich Chat, Vorschläge im Editor und Agenten unterscheiden, wie du mit KI lernst, was Vibe Coding ist und welche Daten nie in ein KI-Werkzeug gehören.
sidebar:
  order: 3
---

:::assignment
Martina Hostettler hat noch zwei Fragen, bevor es losgeht.

> Mit welchen Programmen arbeitest du eigentlich? Und ich habe gelesen, dass KI-Assistenten ganze Apps schreiben. Wir brauchen aber jemanden, der unsere App später auch ändern kann. Wie gehst du damit um?
:::

:::goals
Nach diesem Kapitel kannst du:

- Die Werkzeuge des Kurses nennen und sagen, wann du sie brauchst
- Chat, Vorschläge im Editor und Agenten unterscheiden
- KI-Werkzeuge so einsetzen, dass du dabei selbst etwas lernst
- Erklären, was Vibe Coding ist und wann es passt
- Entscheiden, welche Daten nie in ein KI-Werkzeug gehören
- Mit einer Datei `AGENTS.md` festlegen, wie ein Agent in einem Projekt arbeitet
:::

## Werkzeuge im ganzen Kurs

[Kapitel 0.2](../setup/) hat die Werkzeuge eingerichtet, die du ab dem ersten Tag brauchst. Weitere kommen in späteren Teilen dazu. Die Tabelle zeigt alle auf einen Blick, mit dem Kapitel, in dem du sie kennenlernst.

| Werkzeug | Wofür | Im Kurs |
|---|---|---|
| Node.js und npm | führen die Werkzeuge der Entwicklung aus und installieren Pakete | [0.2](../setup/) |
| Visual Studio Code mit «Vue (Official)» | Editor, der Vue-Dateien versteht und Fehler beim Tippen zeigt | [0.2](../setup/) |
| Git und GitHub | verwalten die Versionen deines Codes und später dein Projekt | [0.2](../setup/) |
| Browser mit DevTools | zeigt Konsole, HTML und Anfragen an Server | [0.2](../setup/) |
| Vitest | führt die Tests der Übungsprojekte aus | [0.2](../setup/), eigene Tests in [8.4](../../architecture/testing/) |
| Vite | startet den Entwicklungsserver und baut die App | [2.3](../../spa/tools/) |
| create-vue | legt ein Vue-Projekt an, auf Wunsch mit Linter | [3.2](../../vue/first-project/) |
| Vue DevTools | zeigen Komponenten und ihren Zustand im Browser | [3.2](../../vue/first-project/) |
| Kurs-API | spielt ab Teil 7 den Server des Vereins | [7.3](../../state/data-from-an-api/) |
| GitHub Actions und GitHub Pages | prüfen und veröffentlichen die App | [8.6](../../architecture/build-and-deployment/) |
| GitHub Codespaces, freiwillig | ersetzt die Installation durch einen Computer in der Cloud | [0.2](../setup/) |
| ein KI-Assistent wie GitHub Copilot, freiwillig | erklärt Code, schlägt Code vor und ändert als Agent Dateien | dieses Kapitel |

Nicht alles davon installierst du selbst. Vitest, Vite und die Vue DevTools kommen mit `npm install` in jedes Projekt, die Kurs-API liegt im Kursrepo.

## Drei Arten von Assistenten

Ein KI-Assistent beruht auf einem Sprachmodell. Das ist ein Programm, das aus sehr vielen Texten und sehr viel Code gelernt hat, welche Wörter wahrscheinlich als Nächstes folgen. Darum klingen seine Antworten plausibel und sein Code sieht richtig aus. Ob beides stimmt, prüft das Modell nicht.

![Drei Arten von Assistenten. Drei Karten stehen nebeneinander. Im Chat liest du eine Antwort und übernimmst selbst, was du brauchst. Vorschläge im Editor ergänzen den Code beim Tippen und die Tabulatortaste übernimmt sie. Ein Agent liest und ändert Dateien und führt Befehle aus. Ein Pfeil unter den Karten zeigt, dass du mehr prüfen musst, je mehr ein Assistent selbst tut.](../../../assets/figures/de/p0c3-assistants.svg)

Im Chat stellst du eine Frage und liest die Antwort in einem eigenen Fenster. Was du davon brauchst, übernimmst du selbst in deine Dateien. Der Chat eignet sich, um dir Code oder eine Fehlermeldung erklären zu lassen.

Vorschläge im Editor erscheinen, während du tippst, als grauer Text hinter dem Cursor. Die Tabulatortaste übernimmt einen Vorschlag. Das geht so schnell, dass du leicht Code übernimmst, den du gar nicht gelesen hast.

Ein Agent bekommt eine Aufgabe und erledigt sie in mehreren Schritten selbst. Er liest Dateien des Projekts, ändert mehrere davon und führt Befehle wie `npm test` aus, bis die Aufgabe erledigt scheint. Was er geändert hat, zeigt der Diff. Das ist die Liste der Zeilen, die in jeder Datei dazugekommen oder weggefallen sind. Je mehr ein Assistent selbst tut, desto mehr musst du danach prüfen.

Im Kurs dient [GitHub Copilot](https://docs.github.com/en/copilot) als Beispiel. Copilot arbeitet in Visual Studio Code auf alle drei Arten. Studierende bekommen über [GitHub Education](https://github.com/education/students) den Plan Copilot Student ohne Kosten, sobald GitHub ihren Status bestätigt hat. Andere Assistenten arbeiten ähnlich, ihre Angebote ändern sich aber oft. Für den Kurs brauchst du keinen Assistenten, jede Aufgabe lässt sich ohne lösen.

## Lernen mit KI

KI-Assistenten erklären Code und finden Fehler. Auf Wunsch schreiben sie ganze Lösungen. Das kann dir beim Lernen helfen, es kann dir das Lernen aber auch abnehmen. Löst eine KI die Aufgabe, hast du hinterher eine Lösung, verstehst sie aber nicht. Dieses Verständnis brauchst du in der Prüfung und im Screencast deines Projekts.

Eine Studie mit knapp 1000 Schülerinnen und Schülern einer Mittelschule hat das gemessen ([Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122)). Eine Gruppe übte Mathematik mit einem gewöhnlichen Chat. Sie löste die Übungen besser als die Gruppe ohne KI, schnitt danach in der Prüfung ohne KI aber um 17 % schlechter ab. Die Forschenden erklären das damit, dass sie den Chat beim Üben als Krücke benutzte. Eine zweite Gruppe übte mit einem Assistenten, dessen Anweisungen das Lernen schützen sollten. Bei ihr blieb der Schaden in der Prüfung weitgehend aus.

Diese fünf Regeln helfen dir, mit einem Assistenten selbst zu lernen.

1. Versuch es zuerst selbst, mindestens zehn Minuten. Wer hängen bleibt und dann fragt, versteht die Antwort besser.
2. Frag nach einem Hinweis statt nach der Lösung, zum Beispiel «Erkläre mir, warum dieser Test fehlschlägt, aber zeig mir keinen Code».
3. Lass dir Code erklären, den du nicht verstehst, Zeile für Zeile.
4. Prüf, was die KI liefert. Assistenten schreiben bei Vue oft Muster, die der Kurs nicht verwendet oder die veraltet sind, etwa die Options API statt `<script setup>` oder Vuex statt Pinia. Die Tabellen «Typische Fehler» in den Kapiteln zeigen die häufigsten Fälle.
5. Gib nie Passwörter, Schlüssel oder Personendaten in ein KI-Werkzeug ein.

Im Projekt darfst du KI einsetzen, auch für Code. Im Screencast zeigst du, dass du deinen Code verstehst. Mehr dazu steht im [Projektauftrag](../../project/assignment/).

## Vibe Coding

Den Begriff Vibe Coding hat der KI-Forscher Andrej Karpathy im Februar 2025 geprägt. Er beschrieb damit, wie er Code von einem Assistenten schreiben liess und jede Änderung übernahm, ohne sie zu lesen. Dabei vergass er fast, dass es den Code überhaupt gibt. Für ein Wegwerfprojekt am Wochenende fand er das in Ordnung.

Der Entwickler Simon Willison [grenzt den Begriff ab](https://simonwillison.net/2025/Mar/19/vibe-coding/). Vibe Coding ist für ihn, wenn du Software mit einem Sprachmodell baust, ohne den Code zu prüfen. Hast du den Code gelesen und getestet und kannst ihn jemand anderem erklären, entwickelst du Software mit einem Assistenten. Damit hast du eine einfache Probe für deinen eigenen Code.

Vibe Coding passt für einen Prototyp, den du danach wegwirfst, etwa um auszuprobieren, ob eine Kalenderansicht der Reservationen verständlicher ist als eine Liste. In deinem Projekt passt es nicht, denn dort erklärst du im Screencast Eigenheiten deines Codes. Erst recht nicht passt es bei Code, der Personendaten verarbeitet oder Mitglieder anmeldet.

Dass Prüfen nötig ist, zeigen Untersuchungen. In einem Experiment schrieben Teilnehmende mit einem KI-Assistenten unsichereren Code als ohne und hielten ihn häufiger für sicher ([Perry et al., 2023](https://arxiv.org/abs/2211.03622)). Assistenten schlagen ausserdem Pakete vor, die es gar nicht gibt. Bei kommerziellen Modellen waren es mindestens 5,2 % der vorgeschlagenen Pakete, bei frei verfügbaren 21,7 % ([Spracklen et al., 2025](https://arxiv.org/abs/2406.10279)). Wer einen solchen Namen als Paket veröffentlicht, bringt seinen Code in jedes Projekt, das den Vorschlag ungeprüft installiert.

Prüf darum jedes vorgeschlagene Paket, bevor du es installierst. `npm view` zeigt die Angaben eines Pakets aus der Registry von npm, etwa die neuste Version und die Betreuer. Mit Feldnamen dahinter fragst du gezielt nach. Die zweite Zeile fragt nach dem Repository und nach dem Tag, an dem das Paket erschien.

```bash
npm view pinia
npm view pinia time.created repository.url
```

Gibt es das Paket nicht, bricht npm mit dem Fehler `E404` ab. Oft brauchst du gar kein Paket, weil JavaScript die Aufgabe selbst erledigt. Die Tabellen «Typische Fehler» in Teil 1 zeigen dazu Beispiele.

## Daten schützen

Was du in einen Assistenten tippst, geht an die Server seines Anbieters. Ein Agent schickt ausserdem den Inhalt der Dateien mit, die er liest. Passwörter, Schlüssel für eine API und Personendaten gehören darum nie in ein KI-Werkzeug, auch nicht als Beispiel. Die Liste der Mitglieder von Lorraine Commons mit Namen und E-Mail-Adressen bleibt beim Verein. Brauchst du Testdaten, erfindest du sie, wie die Daten in diesem Kurs erfunden sind.

Da ein Agent die Dateien deines Projekts liest, verwendest du beim Entwickeln nur Schlüssel, die wenig dürfen und die du jederzeit ersetzen kannst.

## Eine AGENTS.md für ein Projekt

Ein Agent kennt ein Projekt nur so weit, wie er es liest. Was er nicht aus dem Code erfährt, schreibst du in eine Datei `AGENTS.md` im Ordner des Projekts. Das ist gewöhnliches Markdown ohne vorgeschriebene Felder. [AGENTS.md](https://agents.md/) ist kein Produkt eines einzelnen Anbieters, Copilot liest die Datei ebenso wie viele andere Agenten. Auf die Vorschläge beim Tippen wirkt sie nicht, nur auf Chat und Agent.

Für die Kopie eines Übungsprojekts könnte sie so beginnen.

```markdown
# Übungsprojekt «Module und Pakete»

Ein Übungsprojekt des Kurses WEB2. Die Aufgaben stehen im Kapitel 1.1.

## Befehle

- `npm install` installiert die Pakete
- `npm test` führt alle Tests aus
- `npx vitest run tests/level-1.test.js` prüft nur die Aufgabe «Einstieg»
```

Ein Agent liest diese Datei, bevor er arbeitet. Er weiss dann, mit welchem Befehl er prüft, ob eine Aufgabe erfüllt ist. Was er tun darf und was nicht, hältst du im selben Stil unter einer eigenen Überschrift fest. Wie du mit einem Agenten an einem ganzen Projekt arbeitest, zeigt [Kapitel 8.8](../../architecture/building-with-agents/) im freiwilligen Teil 8.

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Ein Assistent schlägt ein Paket vor, das du nicht kennst. | Mit `npm view` prüfen, ob es das Paket gibt und wer es betreut. Oft erledigt JavaScript die Aufgabe selbst. |
| Ein Agent ändert einen Test, bis er grün ist. | Den Diff lesen und in `AGENTS.md` festhalten, dass die Dateien in `tests/` unverändert bleiben. |
| Der Assistent antwortet mit `export default { data() { … } }` oder mit Vuex. | Ihm sagen, dass das Projekt Vue 3 mit `<script setup>` und Pinia verwendet, am besten in `AGENTS.md`. |
| Nach einer Lösung der KI gelingt der Selbstcheck nicht. | Die Aufgabe ohne Assistent noch einmal lösen und dir nur Hinweise geben lassen. |
| Eine Anfrage enthält echte Namen oder E-Mail-Adressen. | Daten erfinden oder Platzhalter wie `name@example.com` verwenden. |

## Aufgaben

::::exercise[Einstieg]
Du kommst bei einer Aufgabe nicht weiter, weil ein Test fehlschlägt. Schreib eine Anfrage an einen KI-Assistenten, die dir weiterhilft, ohne dir die Lösung zu verraten.

:::solution[Lösung]
Zum Beispiel diese Anfrage.

> Ich lerne Vue und löse eine Übung. Der Test «zeigt das Pfand mit zwei Stellen nach dem Punkt» schlägt fehl, die Meldung steht unten. Erkläre mir, was die Meldung bedeutet und in welche Richtung ich suchen muss. Zeig mir keinen fertigen Code.

Die Anfrage sagt, dass du lernst, gibt die Fehlermeldung mit und verlangt ausdrücklich einen Hinweis statt einer Lösung.
:::
::::

::::exercise[Vertiefung]
Entscheide für jede Situation, ob es Vibe Coding ist und ob das Vorgehen passt. Begründe deine Antwort in einem Satz.

1. Du lässt dir an einem Abend einen Prototyp für eine Kalenderansicht der Reservationen schreiben, probierst ihn aus und wirfst ihn danach weg.
2. Ein Agent baut das Reservationsformular deines Projekts. Die Tests sind grün, den Code hast du nicht gelesen.
3. Ein Agent schreibt einen Store. Du liest den Diff, lässt die Tests laufen und kannst jede Funktion erklären.
4. Du kopierst die echte Mitgliederliste in den Chat, damit der Assistent daraus Testdaten macht.

:::solution[Lösung]
1. Das ist Vibe Coding. Es passt hier, denn der Prototyp dient nur zum Ausprobieren einer Idee und landet nicht im Projekt.
2. Das ist Vibe Coding und passt nicht. Grüne Tests zeigen nur, was die Tests prüfen. Im Screencast musst du Eigenheiten deines Codes erklären können.
3. Das ist kein Vibe Coding. Du hast den Code gelesen und getestet und kannst ihn erklären.
4. Das geht nicht, ob mit oder ohne Vibe Coding. Personendaten gehören nie in ein KI-Werkzeug. Testdaten erfindest du.
:::
::::

::::exercise[Knobelei]
Schreib für die `AGENTS.md` des Übungsprojekts oben einen Abschnitt «Regeln», damit der Agent dir bei den Aufgaben hilft, ohne sie für dich zu lösen. Denk an die fünf Regeln für das Lernen mit KI.

:::solution[Lösung]
Zum Beispiel diese Regeln.

```markdown
## Regeln

- Ich löse die Aufgaben selbst. Erkläre Fehlermeldungen und gib Hinweise, aber schreib keinen Code in die Dateien unter `src/`.
- Ändere nie die Dateien im Ordner `tests/`.
- Verwende Vue 3 mit `<script setup>` und Pinia, keine Options API und kein Vuex.
- Installiere keine Pakete.
- Antworte auf Deutsch.
```

Die erste Regel setzt die Regeln 2 und 3 für das Lernen mit KI um. Die zweite verhindert, dass ein Agent einen Test anpasst, statt deinen Code zu verbessern. Die dritte nimmt Regel 4 vorweg. Weil ein Agent die Datei vor jeder Aufgabe liest, musst du die Regeln nicht in jede Anfrage schreiben.
:::
::::

## Selbstcheck

::::selfcheck
1. Worin unterscheidet sich ein Agent von einem Chat?
2. Woran erkennst du nach Simon Willison, ob Code durch Vibe Coding entstanden ist?
3. Warum prüfst du ein vorgeschlagenes Paket, bevor du es installierst?
4. Was gehört in eine `AGENTS.md`?

:::solution[Antworten]
1. Im Chat liest du eine Antwort und übernimmst selbst, was du brauchst. Ein Agent ändert selbst Dateien und führt Befehle aus.
2. Daran, ob jemand den Code gelesen und getestet hat und ihn erklären kann. Wer Code ungeprüft übernimmt, betreibt Vibe Coding.
3. Assistenten nennen auch Pakete, die es nicht gibt. Unter einem solchen Namen kann jemand später schädlichen Code veröffentlichen.
4. Was der Agent nicht aus dem Code erfährt, etwa die Befehle zum Prüfen und die Regeln, die er einhalten soll.
:::
::::

:::assignment
«Dann weiss ich jetzt, womit du arbeitest», schreibt Martina Hostettler. «Jetzt schauen wir, wo du mit JavaScript stehst.» Der [Einstiegstest](../entry-test/) zeigt dir, welche Grundlagen du auffrischen solltest, bevor es mit Teil 1 losgeht.
:::
