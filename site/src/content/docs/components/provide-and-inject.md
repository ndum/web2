---
title: Provide und Inject
description: Werte mit provide und inject tief in den Baum der Komponenten geben, Regeln für den Entwurf von Komponenten anwenden und Inhalte mit Teleport an das Ende der Seite verschieben.
sidebar:
  order: 5
---

:::assignment
Bis Teil 6 einen Login bringt, gilt Martina Hostettler mit der Mitgliedernummer M-117 als angemeldetes Testmitglied. Die App soll das schon jetzt nutzen.

> Als angemeldetes Mitglied möchte ich, dass meine Mitgliedernummer im Formular schon steht, damit ich sie nicht jedes Mal eintippen muss.

Die Akzeptanzkriterien lauten:

1. Im Kopf steht, wer angemeldet ist.
2. Das Formular füllt die Mitgliedernummer des angemeldeten Mitglieds aus, und sie bleibt änderbar.
3. Die Komponenten zwischen `App` und dem Formular wissen nichts vom Mitglied.
4. Der Dialog steht im DOM am Ende der Seite und überdeckt alles.
:::

:::goals
Nach diesem Kapitel kannst du

- erklären, wann das Durchreichen von Props mühsam wird,
- Werte mit `provide` bereitstellen und mit `inject` holen,
- Schlüssel für `provide` und `inject` in einer eigenen Datei festlegen,
- die Regeln für den Entwurf von Komponenten anwenden,
- Inhalte mit `Teleport` an eine andere Stelle der Seite verschieben.
:::

## Props durchreichen

`App` kennt das angemeldete Mitglied, das Formular braucht seine Nummer. Dazwischen liegt die Seite des Dings. Mit Props muss jede Komponente auf dem Weg das Mitglied entgegennehmen und weitergeben, auch wenn sie selbst nichts damit anfängt. Schau dir an, wie das Mitglied im Beispiel zum Formular kommt.

::playground{dir="examples/04-components/prop-drilling"}

`ItemView` deklariert die Prop `member` nur, um sie weiterzureichen. Bei zwei Ebenen geht das noch. Bei fünf Ebenen hängen fünf Komponenten an einem Wert, den nur die letzte braucht, und eine Änderung am Mitglied zieht sich durch alle Dateien. Dieses Durchreichen heisst auf Englisch Prop Drilling.

![Props durchreichen oder provide und inject. Links reicht App das Mitglied als Prop an ItemView weiter und ItemView an ReservationForm, obwohl ItemView es selbst nicht braucht. Rechts stellt App das Mitglied mit provide bereit, und ReservationForm holt es mit inject, ohne dass ItemView davon weiss.](../../../assets/figures/de/p4c5-provide-inject.svg)

## provide und inject

Mit `provide` stellt eine Komponente einen Wert für alle Komponenten unter ihr bereit. Jede davon holt ihn mit `inject`, egal wie tief sie liegt. Die Komponenten dazwischen merken nichts davon.

::playground{dir="examples/04-components/provide-inject"}

Der Schlüssel ist ein `Symbol` aus der Datei `keys.js`. Zwei Symbole sind nie gleich, auch wenn sie dieselbe Beschreibung haben. So kann kein anderes `provide` den Wert aus Versehen überschreiben, und wer den Wert braucht, importiert den Schlüssel aus derselben Datei. Das zweite Argument von `inject` ist der Standardwert, falls keine Komponente darüber den Wert bereitstellt.

`App` stellt ein Ref bereit, darum bleibt der Wert reaktiv. Ändert sich das Mitglied, etwa nach dem Login in Teil 6, sehen alle Komponenten den neuen Wert. `readonly` sorgt dafür, dass nur `App` ihn ändern kann. Soll eine Komponente weiter unten etwas ändern dürfen, stellt `App` zusätzlich eine Funktion bereit, etwa zum Abmelden, und behält so die Kontrolle über den Wert.

## Regeln für Komponenten

Props, Events, Slots und `provide` sind die Wege, die Teil 4 für die Zusammenarbeit von Komponenten zeigt. Bei der Wahl hilft es, Präsentations- und Containerkomponenten zu unterscheiden. Eine Präsentationskomponente wie `ItemCard` zeigt nur, was sie über Props und Slots bekommt, und meldet mit Events, was passiert ist. Eine Containerkomponente wie `App` besitzt Daten der App oder berechnet sie, wie `CatalogView` die gefilterte Liste, und entscheidet, was bei einem Event geschieht. Präsentationskomponenten lassen sich wiederverwenden und leicht testen, weil sie nur von ihren Props abhängen.

Eine Präsentationskomponente darf trotzdem Zustand für die Bedienung halten. `ReservationForm` besitzt die Felder der Anfrage, weil keine andere Komponente sie braucht. Was mit der fertigen Anfrage geschieht, entscheidet aber nicht das Formular. Es meldet sie mit einem Event, und `ItemView` hält sie, bis jemand sie im Dialog bestätigt. Drei weitere Regeln helfen beim Entwurf:

1. Props gehen nach unten, Events nach oben. Jeder Wert hat eine Komponente, die ihn besitzt und ändert.
2. Schnittstellen bleiben klein. Eine Komponente bekommt nur die Werte, die sie braucht, und kennt nur die Events, die sie wirklich auslöst.
3. `provide` und `inject` passen für Werte, die Komponenten tief im Baum brauchen, wie das angemeldete Mitglied, die Sprache oder ein Farbschema. Braucht nur ein Kind einen Wert, ist eine Prop deutlicher. Für Zustand, den viele Teile der App ändern, kommt in Teil 7 Pinia.

## Teleport

Der Dialog steht im Template einer Komponente und damit im DOM mitten in der Seite. Hat ein Vorfahre `transform`, richtet sich auch ein Element mit `position: fixed` nach ihm statt nach dem Fenster. Hat derselbe Vorfahre `overflow: hidden`, schneidet er den Dialog ab. `<Teleport to="body">` rendert den Inhalt stattdessen am Ende von `body`. Für Vue bleibt er ein Teil der Komponente, Props, Events und `inject` funktionieren wie vorher.

::playground{dir="examples/04-components/teleport"}

Ohne Teleport bleibt der Dialog in der Karte und wird abgeschnitten, mit Teleport liegt er über der ganzen Seite. Das Ziel muss beim Rendern schon existieren. `body` ist immer da, ein eigenes Element wie `<div id="modals">` muss in `index.html` stehen.

:::deepdive[Dynamische Komponenten und KeepAlive]
`<component :is="current">` rendert die Komponente, die in `current` steht. Ein Wechsel des Werts tauscht die Komponente aus. `<KeepAlive>` darum herum behält die gerade nicht sichtbare Komponente samt ihrem Zustand, statt sie zu zerstören.

::playground{dir="examples/04-components/dynamic-keepalive"}

Tipp eine Notiz, wechsle zu den Regeln und zurück, die Notiz ist noch da. Ohne `KeepAlive` ist sie weg. `shallowRef` hält die Komponente, ohne sie selbst reaktiv zu machen. In Teil 6 rendert Vue Router die Seiten nach demselben Prinzip, und `KeepAlive` lässt sich dort ebenso einsetzen. Die Fallbeispiel-App behält den Suchtext stattdessen in `App`, weil so sichtbar bleibt, wo er liegt.
:::

## Im Code

Mit dem Beispiel zu `provide` und `inject` sagst du voraus, was das Formular ohne Anbieter zeigt. Die letzte Frage gehört zum Beispiel mit Teleport.

1. Was zeigt das Formular? Woher kommen der Name und die Nummer?
2. Kommentiere `provide` in `App` aus. Was zeigt das Formular jetzt, und warum erscheint keine Warnung?
3. Entferne zusätzlich den Standardwert `null` in `inject`. Was meldet die Konsole?
4. Wechsle zum Beispiel mit Teleport, nimm den Haken bei «Mit Teleport» weg und öffne den Dialog. Wo steht er jetzt im DOM?

:::solution[Antworten]
1. «Angemeldet als Martina Hostettler» und darunter das Feld mit M-117. Beides kommt aus dem Mitglied, das `App` mit `provide` bereitstellt, `ItemView` dazwischen weiss nichts davon.
2. Nur das leere Feld, die Zeile mit dem Namen fehlt. `inject` liefert den Standardwert `null`, und ein Standardwert gilt für Vue als gewollt, darum warnt es nicht.
3. Vue warnt `injection "Symbol(member)" not found.`, denn ohne Standardwert gilt der fehlende Anbieter als Fehler. Das Formular zeigt dasselbe wie in Frage 2, weil `member?.value.number ?? ''` auch mit `undefined` einen leeren Text liefert.
4. Im `div` mit der Klasse `card`, mitten in der Seite. Weil die Karte `transform` hat, richtet sich der Hintergrund mit `position: fixed` nach ihr statt nach dem Fenster, und `overflow: hidden` schneidet den Dialog ab.
:::

## Aufgaben

In den Aufgaben gibst du das Testmitglied durch den Baum und verschiebst den Dialog, im Projekt `exercises/04-components/provide-inject/de` des Kursrepos. Kopiere den Ordner, installiere die Pakete und starte die Tests. Der Schlüssel `memberKey` steht schon in `src/keys.js`.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Stell in `App.vue` das Mitglied mit `provide` und dem Schlüssel `memberKey` bereit, schreibgeschützt mit `readonly`. `ReservationForm` holt es mit `inject` und dem Standardwert `null` und füllt das Feld der Mitgliedernummer damit aus. Ohne Mitglied bleibt das Feld leer. `ItemView` liegt zwischen `App` und dem Formular und bekommt keine Prop für das Mitglied.

:::solution[Lösung]
::code{file="exercises/04-components/provide-inject/solution/{lang}/src/App.vue" lines="10-13"}

In `ReservationForm` holt `inject` das Mitglied, und das Ref für das Feld startet mit seiner Nummer.

```js
const member = inject(memberKey, null)
// The field starts with the number of the signed-in member and stays editable
const memberNumber = ref(member?.value.number ?? '')
```

`member?.value.number` liest die Nummer, wenn es ein Mitglied gibt, sonst greift `?? ''`. Das Feld bekommt nur den Startwert, danach gehört sein Inhalt dem Formular, und ein Mitglied, das für jemand anderen reserviert, kann die Nummer ändern. `inject` lohnt sich hier, weil `ItemView` zwischen `App` und dem Formular liegt und das Mitglied selbst nicht braucht.
:::
::::

::::exercise[Vertiefung]
Der Dialog nach dem Senden soll im DOM am Ende der Seite stehen und nicht im Formular. Ändere `BaseDialog` so, dass er seinen Inhalt mit `Teleport` an das Ende von `body` verschiebt. Der Dialog zeigt weiter das Ding und die Mitgliedernummer und lässt sich schliessen.

:::solution[Lösung]
::code{file="exercises/04-components/provide-inject/solution/{lang}/src/components/BaseDialog.vue" lines="10-27"}

Weil `Teleport` in `BaseDialog` steht, landet jeder Dialog der App am Ende der Seite, ohne dass die Formulare etwas davon wissen. Slots, Props und das Event `close` funktionieren wie vorher, denn für Vue bleibt der Inhalt ein Teil der Komponente.
:::
::::

::::exercise[Knobelei]
An der Theke reservieren manchmal mehrere Mitglieder nacheinander am selben Gerät. Im Formular steht darum über dem Feld der Mitgliedernummer in einem Element mit der Klasse `member` «Angemeldet als Martina Hostettler» und ein Knopf «Abmelden» mit der Klasse `logout`. `App` stellt dafür neben dem Mitglied die Funktion `logout` mit dem Schlüssel `logoutKey` bereit, den du in `src/keys.js` ergänzt. Sie setzt das Mitglied auf `null`. Nach dem Klick verschwindet die Zeile, und das Feld der Mitgliedernummer ist leer.

:::solution[Lösung]
::code{file="exercises/04-components/provide-inject/solution/{lang}/src/App.vue" lines="15-18"}

::code{file="exercises/04-components/provide-inject/solution/{lang}/src/components/ReservationForm.vue"}

Das Formular kann das Mitglied nicht selbst auf `null` setzen, denn `readonly` blockiert jede Änderung und Vue warnt nur. Es ruft die Funktion von `App` auf, und `App` ändert das Ref. Weil das Formular den reaktiven Wert hält, verschwindet die Zeile von selbst. Das Feld leert das Formular in `signOut` selbst, denn es besitzt seinen Inhalt. Im Template packt Vue das Ref `member` aus, darum genügen `v-if="member"` und `member.name`.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| `inject` steht in einer Funktion für ein Event, und Vue warnt, dass es nur im Setup funktioniert. | `inject` zuoberst in `<script setup>` aufrufen und den Wert in einer Konstante behalten. |
| Zwei Teile der App verwenden denselben Text als Schlüssel und überschreiben sich. | Schlüssel als `Symbol` in einer eigenen Datei festlegen. |
| Eine Änderung des bereitgestellten Werts kommt unten nicht an. | Ein Ref oder ein reaktives Objekt bereitstellen, keinen einfachen Wert. |
| Eine Komponente weit unten ändert den bereitgestellten Wert, und niemand weiss, woher die Änderung kommt. | Den Wert mit `readonly` bereitstellen und eine Funktion zum Ändern dazugeben. |
| Vue meldet `Failed to locate Teleport target with selector "#modals"`. | Das Ziel muss beim Rendern existieren. `body` verwenden oder das Element in `index.html` ergänzen. |
| Ein KI-Assistent legt das Mitglied in `window` ab oder greift über `$root` darauf zu. | Werte für den ganzen Baum mit `provide` bereitstellen, für viel geteilten Zustand später Pinia verwenden. |

## Selbstcheck

::::selfcheck
1. Wann lohnen sich `provide` und `inject` statt Props?
2. Warum ist ein `Symbol` ein guter Schlüssel?
3. Wie stellst du sicher, dass nur `App` das Mitglied ändert?
4. Was bewirkt `Teleport`, und was bleibt gleich?

:::solution[Antworten]
1. Wenn ein Wert tief im Baum gebraucht wird und die Komponenten dazwischen ihn nur durchreichen würden.
2. Zwei Symbole sind nie gleich, also kann kein anderes `provide` denselben Schlüssel aus Versehen verwenden.
3. `App` stellt das Mitglied mit `readonly` bereit. Soll jemand weiter unten es ändern, bekommt er eine Funktion von `App`.
4. Der Inhalt landet im DOM an einer anderen Stelle, etwa am Ende von `body`. Für Vue bleibt er Teil der Komponente, mit Props, Events, Slots und `inject`.
:::
::::

:::assignment
An der Theke beklagt sich ein Mitglied, dass nach dem Neuladen die Favoriten weg sind und die Suche von vorne anfängt. Darum geht es in Teil 5, und vorher prüfst du mit dem [Kompetenzraster](../competences/), ob du dafür bereit bist.
:::
