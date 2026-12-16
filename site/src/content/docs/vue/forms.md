---
title: Formulare
description: Felder jeder Art mit v-model binden, Modifikatoren einsetzen, Formulare mit submit.prevent abschicken und Eingaben mit verständlichen Meldungen prüfen.
sidebar:
  order: 5
---

:::assignment
Auf die Reservation wartet der Vorstand am meisten.

> Als Mitglied möchte ich ein Ding für einen Zeitraum reservieren, damit es bei der Abholung bereitliegt.

Die Akzeptanzkriterien lauten:

1. Das Formular fragt nach der Mitgliedernummer, dem ersten und dem letzten Tag.
2. Abholen und Zurückbringen sind nur am Mittwoch oder am Samstag möglich, und eine Ausleihe dauert höchstens sieben Tage.
3. Fehler erscheinen beim Feld, sobald jemand es verlässt oder das Formular sendet, und ein Screenreader liest sie vor, wenn der Fokus im Feld steht.
4. Nach dem Senden fasst die App die Anfrage zusammen.
:::

:::goals
Nach diesem Kapitel kannst du

- Felder jeder Art mit `v-model` an den Zustand binden,
- die Modifikatoren `.trim`, `.number` und `.lazy` einsetzen,
- ein Formular mit `@submit.prevent` abschicken,
- Eingaben mit einem berechneten Objekt von Fehlern prüfen,
- Fehlermeldungen so anzeigen, dass alle sie wahrnehmen.
:::

## v-model

Im letzten Kapitel hat `v-model` das Suchfeld mit einem Ref verbunden. Bei einem Textfeld ist es eine Kurzform für zwei Bindungen, die du schon kennst. Die beiden Zeilen tun dasselbe.

```vue
<input :value="query" @input="query = $event.target.value">
<input v-model="query">
```

`:value` schreibt den Wert des Refs ins Feld, `@input` schreibt bei jeder Eingabe den Wert des Felds ins Ref. Je nach Art des Felds wählt Vue die passende Eigenschaft und das passende Event. Bei Kontrollkästchen und Optionsfeldern bindet es `checked` und hört auf `change`, bei einer Auswahl `value` und `change`.

Den Anfangswert bestimmt das Ref. Ein Attribut `value`, `checked` oder `selected` im HTML übergeht `v-model`.

## Felder jeder Art

Das Beispiel zeigt alle üblichen Felder und darunter die Werte, die in den Refs ankommen. Überleg dir zuerst, welchen Typ jeder Wert hat, und ändere dann die Felder im Playground.

::playground{dir="examples/03-vue/form-fields"}

| Feld | Wert im Ref | Beispiel |
|---|---|---|
| Textfeld, Textbereich | der Text | `'Akku fehlt'` |
| Zahlenfeld mit `type="number"` | eine Zahl, ein leeres Feld liefert einen leeren Text | `3` |
| Datumsfeld | ein Text mit Jahr, Monat und Tag oder ein leerer Text | `'2026-11-18'` |
| Auswahl | der Wert der gewählten Option, ohne Attribut `value` ihr Text | `'Garten'` |
| einzelnes Kontrollkästchen | `true` oder `false` | `true` |
| mehrere Kontrollkästchen am selben Array | die Werte der angekreuzten Kästchen in der Reihenfolge der Klicks | `['Bohrer-Set', 'Akku']` |
| Optionsfelder am selben Ref | der Wert des gewählten Felds | `'Samstag'` |

Ein Zahlenfeld liefert eine Zahl, weil Vue dort den Modifikator `.number` aus dem nächsten Abschnitt von selbst anwendet. Ein Datumsfeld liefert dagegen immer einen Text, auch wenn er ein Datum beschreibt.

Jedes Feld braucht eine Beschriftung. `<label for="days">` gehört zum Feld mit der id `days`, ein Klick darauf setzt den Fokus ins Feld, und ein Screenreader liest die Beschriftung vor. Optionsfelder und Kontrollkästchen, die zusammengehören, fasst ein `<fieldset>` mit einer `<legend>` zusammen.

## Modifikatoren

Drei Modifikatoren verändern, was `v-model` ins Ref schreibt. `.trim` entfernt Leerzeichen am Anfang und am Ende. `.number` wandelt die Eingabe [mit `parseFloat`](https://vuejs.org/guide/essentials/forms.html#number) in eine Zahl um und lässt den Text stehen, wenn er nicht mit einer Zahl beginnt. `.lazy` schreibt erst beim Event `change`, das ein Textfeld auslöst, wenn jemand es verlässt, und nicht bei jedem Zeichen.

::playground{dir="examples/03-vue/modifiers"}

## Ein Formular abschicken

Felder gehören in ein Element `<form>` mit einem Knopf `<button type="submit">`. Dann sendet auch die Eingabetaste in einem Feld das Formular, wie es Menschen erwarten. Ohne weiteres Zutun schickt der Browser das Formular an den Server und lädt die Seite neu, und der ganze Zustand der App ist weg. `@submit.prevent="submit"` verhindert das und ruft stattdessen die Funktion `submit` auf.

## Eingaben prüfen

Die Prüfung gehört in einen berechneten Wert. Er gibt ein Objekt mit einer Meldung für jedes Feld zurück, an dem etwas nicht stimmt. Ist das Objekt leer, ist das Formular gültig. Weil `computed` von selbst neu rechnet, sind die Meldungen immer auf dem Stand der Felder.

::playground{dir="examples/03-vue/suggestion-form"}

Wer ein Feld zum ersten Mal ausfüllt, soll nicht schon beim ersten Buchstaben einen Fehler sehen. Das Beispiel trennt darum zwei Fragen. `errors` sagt, was an den Eingaben falsch ist, und enthält schon beim Öffnen eine Meldung für jedes leere Feld. `shownErrors` sagt, welche dieser Meldungen schon erscheinen dürfen, und das Template zeigt nur diese.

Zwei Refs merken sich dafür, was bisher geschehen ist. `touched` ist ein Objekt mit einem Eintrag für jedes Feld, das jemand verlassen hat, denn das Event `blur` eines Felds setzt seinen Eintrag auf `true`. `submitted` wird beim ersten Senden `true`. Der berechnete Wert `shownErrors` geht die Meldungen in `errors` durch und übernimmt eine nur, wenn ihr Feld verlassen oder das Formular gesendet wurde. Nach einem gültigen Vorschlag setzt `submit` beide zurück, damit das leere Formular keine Meldungen zeigt. Nach jedem Schritt im Beispiel stehen in den beiden Refs diese Werte.

| Moment | `touched` | `submitted` | Meldungen in `shownErrors` |
|---|---|---|---|
| Formular geöffnet | `{}` | `false` | keine |
| Name leer verlassen | `{ name: true }` | `false` | Name |
| Formular gesendet | `{ name: true }` | `true` | Name, Kategorie, Pfand |
| gültig gesendet | `{}` | `false` | keine, das Formular ist wieder leer |

Damit alle die Meldungen wahrnehmen, stehen sie als Text beim Feld und nicht nur als rote Farbe. `aria-describedby` verbindet das Feld mit dem Element der Meldung, ein Screenreader liest sie dann zusammen mit der Beschriftung vor. `aria-invalid="true"` sagt, dass die Eingabe nicht stimmt. Die Bestätigung steht in einem Element mit `role="status"`. Ein Screenreader liest neuen Text darin von selbst vor, wenn das Element schon vorher in der Seite war.

Das Attribut `novalidate` am Formular schaltet die Meldungen des Browsers aus. Sie sehen in jedem Browser anders aus und erscheinen in der Sprache des Browsers, nicht in der der App. Attribute wie `min` und `max` lohnen sich trotzdem. Die Pfeile eines Zahlenfelds bleiben im erlaubten Bereich, und der Kalender eines Datumsfelds bietet Tage ausserhalb nicht zur Auswahl an. Eintippen lässt sich aber jeder Wert, und wegen `novalidate` hält der Browser das Formular nicht auf, die Prüfung in `errors` bleibt also nötig.

Um zwei Datumswerte zu vergleichen, musst du nicht rechnen. Texte wie `2026-11-18` lassen sich direkt vergleichen, weil die Reihenfolge der Zeichen der Reihenfolge der Tage entspricht. `new Date('2026-11-18').getUTCDay()` liefert den Wochentag, 0 für Sonntag bis 6 für Samstag. Ein Datum ohne Uhrzeit liest JavaScript als Mitternacht in UTC, wie du aus der [JS-Werkstatt](../../js/formatting/) weisst. Darum brauchst du `getUTCDay` und nicht `getDay`.

## Im Code

Mit dem Beispiel zum Vorschlag sagst du voraus, wann eine Meldung erscheint und was der Browser ohne `.prevent` und ohne `novalidate` selbst tut. Die letzte Frage gehört zum Beispiel mit den Modifikatoren.

1. Was erscheint, wenn du sofort auf «Vorschlagen» klickst? Und was, wenn du einen Namen eingibst und das Feld mit der Tabulatortaste verlässt?
2. Gib als Pfand 85 ein und verlasse das Feld. Welche Meldung erscheint, und welche Attribute hat das Feld danach? Prüfe es mit den Entwicklertools des Browsers.
3. Entferne `.prevent` und sende das Formular mit gültigen Werten. Was passiert mit der Vorschau, und warum?
4. Entferne `novalidate` und ergänze am Namen das Attribut `required`. Was zeigt der Browser beim Senden mit leerem Namen?
5. Tipp im Beispiel mit den Modifikatoren «Akku» in das Feld «Notiz mit .lazy». Was zeigt die Zeile darunter, bevor und nachdem du das Feld verlässt? Und was kommt an, wenn du «3 Tage» in das Feld mit `.number` tippst?

:::solution[Antworten]
1. Ohne Eingaben erscheinen alle drei Meldungen, denn `submit` setzt `submitted` auf `true`. Gibst du einen Namen ein und verlässt das Feld, erscheint keine Meldung. `touched.name` ist zwar `true`, aber der Name ist gültig, und die anderen Felder hat noch niemand verlassen.
2. «Das Pfand liegt zwischen 10 und 80 Franken.» Das Feld bekommt `aria-invalid="true"` und `aria-describedby="deposit-error"`, die id der Meldung.
3. Der Browser schickt das Formular selbst ab und lädt in der Vorschau eine neue Seite. Der Zustand der App ist damit weg, auch der Dank für den Vorschlag, denn ohne `.prevent` ruft niemand `preventDefault()` auf.
4. Der Browser zeigt beim Namen seine eigene Meldung in seiner Sprache und sendet das Formular nicht. Das Event `submit` tritt dann gar nicht ein, darum läuft `submit` nicht, und die Meldungen der App erscheinen nicht.
5. Solange du tippst, zeigt die Zeile weiter `""`, erst nach dem Verlassen des Felds steht `"Akku"` da, weil `.lazy` erst beim Event `change` schreibt. Bei «3 Tage» kommt die Zahl 3 an, denn `.number` liest die Zahl am Anfang des Texts. Nur wenn der Text gar nicht mit einer Zahl beginnt, etwa bei «drei», bleibt er ein Text.
:::

## Aufgaben

In den Aufgaben baust du die Reservationsanfrage auf der Seite der Bohrmaschine, im Projekt `exercises/03-vue/forms/de` des Kursrepos. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

Die Tests tun so, als wäre heute Montag, der 2. November 2026. Die Datei `src/dates.js` liefert drei Hilfen, `today()` für das heutige Datum, `daysBetween(from, to)` für die Zahl der Tage dazwischen und `formatDate(date)` für die Anzeige.

::::exercise[Einstieg]
Binde die drei Felder mit `v-model` an die Refs `member`, `from` und `to`, die Mitgliedernummer mit `.trim`. Beim Senden lädt die Seite nicht neu, sondern zeigt in einem Element `<p class="summary" role="status">` die Zusammenfassung, etwa «Reservationsanfrage von M-117 für Bohrmaschine vom 18.11.2026 bis 21.11.2026 erfasst.».

:::solution[Lösung]
Die Felder bekommen `v-model.trim="member"`, `v-model="from"` und `v-model="to"`, und das Formular ruft beim Senden `submit` auf.

```vue
<form class="fields" @submit.prevent="submit">
```

```js
const summary = ref('')

function submit() {
  summary.value = `Reservationsanfrage von ${member.value} für ${item.name} vom ${formatDate(from.value)} bis ${formatDate(to.value)} erfasst.`
}
```

`summary` ist ein Ref mit einem leeren Text, darum ist das Element für den Status von Anfang an in der Seite, und ein Screenreader liest den neuen Text vor. Das Kontrollkästchen braucht erst die Vertiefung.
:::
::::

::::exercise[Vertiefung]
Prüf die Eingaben nach diesen Regeln und zeig die Meldung in einem Element mit der id `member-error`, `from-error`, `to-error` oder `rules-error` und der Klasse `error`. Das Feld bekommt dann `aria-invalid="true"` und `aria-describedby` mit der id der Meldung. Binde dafür das Kontrollkästchen mit `v-model` an ein Ref `rulesRead`. Die Meldungen erscheinen, sobald jemand das Formular sendet, und nur ein gültiges Formular erzeugt eine Zusammenfassung.

| Feld | Regel | Meldung |
|---|---|---|
| Mitgliedernummer | «M-» und drei Ziffern | Die Mitgliedernummer hat die Form M-117. |
| Erster Tag | nicht leer | Wähl den ersten Tag. |
| Erster Tag | nicht vor heute | Der erste Tag liegt in der Vergangenheit. |
| Letzter Tag | nicht leer | Wähl den letzten Tag. |
| Letzter Tag | nicht vor dem ersten Tag | Der letzte Tag liegt vor dem ersten. |
| Letzter Tag | höchstens sieben Tage nach dem ersten | Eine Ausleihe dauert höchstens sieben Tage. |
| Ausleihregeln | angekreuzt | Bestätige, dass du die Ausleihregeln gelesen hast. |

:::solution[Lösung]
Die Prüfung steht in einem berechneten Wert, und `submit` bricht ab, solange er eine Meldung enthält.

```js
const rulesRead = ref(false)
const submitted = ref(false)

// One message per field with a problem, an empty object means the request is valid
const errors = computed(() => {
  const result = {}
  if (!/^M-\d{3}$/.test(member.value)) {
    result.member = 'Die Mitgliedernummer hat die Form M-117.'
  }
  if (from.value === '') {
    result.from = 'Wähl den ersten Tag.'
  } else if (from.value < today()) {
    result.from = 'Der erste Tag liegt in der Vergangenheit.'
  }
  if (to.value === '') {
    result.to = 'Wähl den letzten Tag.'
  } else if (from.value !== '' && to.value < from.value) {
    result.to = 'Der letzte Tag liegt vor dem ersten.'
  } else if (from.value !== '' && daysBetween(from.value, to.value) > 7) {
    result.to = 'Eine Ausleihe dauert höchstens sieben Tage.'
  }
  if (!rulesRead.value) {
    result.rules = 'Bestätige, dass du die Ausleihregeln gelesen hast.'
  }
  return result
})

function submit() {
  submitted.value = true
  if (Object.keys(errors.value).length > 0) return
  summary.value = `Reservationsanfrage von ${member.value} für ${item.name} vom ${formatDate(from.value)} bis ${formatDate(to.value)} erfasst.`
}
```

Ein Feld und seine Meldung hängen über die id zusammen. Die Datumsfelder bekommen dieselben Attribute mit `from` und `to`.

```vue
<input
  id="member"
  v-model.trim="member"
  :aria-invalid="submitted && !!errors.member"
  :aria-describedby="submitted && errors.member ? 'member-error' : undefined"
>
<p v-if="submitted && errors.member" id="member-error" class="error">{{ errors.member }}</p>

<label>
  <input
    id="rules"
    v-model="rulesRead"
    type="checkbox"
    :aria-invalid="submitted && !!errors.rules"
    :aria-describedby="submitted && errors.rules ? 'rules-error' : undefined"
  >
  Ich habe die Ausleihregeln gelesen.
</label>
<p v-if="submitted && errors.rules" id="rules-error" class="error">{{ errors.rules }}</p>
```

`/^M-\d{3}$/` verlangt genau «M-» und drei Ziffern, `^` und `$` stehen für Anfang und Ende des Texts. `v-model` bindet das Kontrollkästchen an `true` oder `false`, darum prüft die Regel nur `!rulesRead.value`. `novalidate` am Formular schaltet die Meldungen des Browsers aus, damit nur die der App erscheinen.
:::
::::

::::exercise[Knobelei]
Abholen und Zurückbringen sind nur am Mittwoch oder am Samstag möglich. Ergänze für den ersten Tag die Meldung «Abholen kannst du am Mittwoch oder am Samstag.» und für den letzten Tag «Zurückbringen kannst du am Mittwoch oder am Samstag.». Ausserdem soll die Meldung zu einem Feld schon erscheinen, sobald jemand das Feld verlässt. `new Date(date).getUTCDay()` liefert 3 für Mittwoch und 6 für Samstag.

:::solution[Lösung]
::code{file="exercises/03-vue/forms/solution/{lang}/src/App.vue"}

`isOpeningDay` prüft den Wochentag, und die Prüfung steht jeweils zuletzt, damit zuerst die wichtigere Meldung erscheint. `@blur` trägt das verlassene Feld in `touched` ein, auch beim Kontrollkästchen, und die Felder zeigen jetzt `shownErrors` statt `submitted && errors`. Von Samstag bis Samstag sind es genau sieben Tage, das ist die längste Ausleihe, die die Regeln erlauben.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Beim Senden lädt die Seite neu, und alle Eingaben sind weg. | `@submit.prevent` am Formular setzen. |
| `value="3"` im HTML erscheint nicht im Feld. | `v-model` übergeht das Attribut. Den Anfangswert im Ref setzen, `ref(3)`. |
| Ein Textfeld für Zahlen liefert `'3'` statt `3`, und `days + 1` ergibt `'31'`. | `v-model.number` verwenden oder `type="number"`, dann wandelt Vue den Wert um. |
| `<textarea>{{ note }}</textarea>` hält Feld und Ref nicht im Takt. | Auch Textbereiche mit `v-model` binden, Interpolation funktioniert darin nicht. |
| Der Wochentag stimmt in manchen Zeitzonen nicht. | Bei Daten ohne Uhrzeit `getUTCDay` statt `getDay` verwenden. |
| Fehler sind nur rot umrandet oder stehen im Platzhalter. | Die Meldung als Text beim Feld zeigen und mit `aria-describedby` verbinden. |
| Ein KI-Assistent schlägt für ein kleines Formular eine Bibliothek zur Validierung vor. | Für wenige Felder genügt ein berechnetes Objekt mit Fehlern. Bibliotheken lohnen sich bei vielen und verschachtelten Formularen. |

## Selbstcheck

::::selfcheck
1. Wofür ist `v-model` bei einem Textfeld eine Kurzform?
2. Was bewirken `.trim`, `.number` und `.lazy`?
3. Warum braucht das Formular `@submit.prevent`?
4. Wie verbindest du eine Fehlermeldung so mit ihrem Feld, dass ein Screenreader sie vorliest?

:::solution[Antworten]
1. Für `:value="query"` zusammen mit `@input="query = $event.target.value"`.
2. `.trim` entfernt Leerzeichen am Rand, `.number` wandelt in eine Zahl um, und `.lazy` schreibt erst beim Verlassen des Felds.
3. Ohne `.prevent` schickt der Browser das Formular ab und lädt die Seite neu, der Zustand der App geht verloren.
4. Die Meldung bekommt eine id, und das Feld verweist mit `aria-describedby` darauf. `aria-invalid="true"` sagt zusätzlich, dass die Eingabe nicht stimmt.
:::
::::

:::assignment
Beim Durchsehen fällt dem Freiwilligen auf, dass Katalog, Suche und Formular alle in `App.vue` stecken. In Teil 4 wird die App deshalb aufgeteilt, und vorher prüfst du mit dem [Kompetenzraster](../competences/), ob du dafür bereit bist.
:::
