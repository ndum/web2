---
title: Barrierefreiheit
description: Die Regeln der WCAG 2.2 und der Schweiz, semantisches HTML, Namen für Knöpfe und Links, die Tastatur, der Fokus nach einer Änderung, Statusmeldungen, Formulare, Kontrast und das Prüfen mit dem Browser.
sidebar:
  order: 5
---

:::assignment
Ein Mitglied, das mit einem Screenreader arbeitet, schreibt an den Verein. Die Zahl der Treffer im Katalog bleibe stumm, alle Knöpfe «Favorit» klängen gleich, und nach dem Zurück-Knopf lande der Fokus im Suchfeld statt beim Ding, das es gerade angeschaut hat.

> Als Mitglied, das mit einem Screenreader arbeitet, möchte ich hören, was sich auf der Seite ändert, und dort weitermachen, wo ich war, damit ich die App ohne Hilfe nutzen kann.

Die Akzeptanzkriterien lauten:

1. Der Screenreader nennt die Zahl der Treffer, sobald sie sich ändert.
2. Jeder Knopf und jeder Link nennt, wozu er dient, auch ohne seine Umgebung.
3. Nach dem Zurück-Knopf steht der Fokus beim Ding, von dem das Mitglied kam.
:::

:::goals
Nach diesem Kapitel kannst du

- erklären, welche Regeln für die Barrierefreiheit gelten,
- mit semantischem HTML, Beschriftungen und Namen arbeiten,
- den Fokus nach einer Navigation und nach einer Änderung bewusst setzen,
- Statusmeldungen mit Live-Regionen ausgeben,
- Kontrast und Tastatur prüfen und eine Seite mit den Werkzeugen des Browsers untersuchen.
:::

## Die Regeln

Die [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/), kurz WCAG, sind seit Oktober 2023 eine Empfehlung des W3C, zuletzt aktualisiert im Dezember 2024. Ihre Erfolgskriterien haben die Stufen A, AA und AAA, und Vorgaben verlangen meist die Stufe AA. In der Schweiz empfiehlt der Standard [eCH-0059](https://www.ech.ch/de/ech/ech-0059/3.0) in der Version 3.0 von 2020 für Websites die WCAG 2.1 auf Stufe AA. Das [Behindertengleichstellungsgesetz](https://www.fedlex.admin.ch/eli/cc/2003/667/de#art_14) verlangt in Artikel 14, dass Dienstleistungen des Bundes im Internet für Menschen mit einer Sehbehinderung ohne erschwerende Bedingungen zugänglich sind.

Beide Vorgaben richten sich an Behörden. Für die App eines Vereins wie Lorraine Commons ist keine von ihnen verbindlich. Die Fallbeispiel-App folgt trotzdem den WCAG 2.2 auf Stufe AA, denn Mitglieder mit einem Screenreader nutzen sie. Wer die WCAG 2.2 erfüllt, [erfüllt auch die WCAG 2.1](https://www.w3.org/TR/WCAG22/), die eCH-0059 empfiehlt.

Eine SPA braucht dabei besondere Sorgfalt, denn ohne neue Seite merkt ein Screenreader nichts von einem Wechsel, wie [Kapitel 2.1](../../spa/web-pages-and-web-apps/) gezeigt hat.

## Semantisches HTML zuerst

Ein `button` lässt sich mit der Tastatur erreichen und auslösen, ein Screenreader nennt ihn Schalter. Ein `div` mit `@click` kann nichts davon. Die [Vue-Dokumentation](https://vuejs.org/guide/best-practices/accessibility.html) rät darum zu den passenden Elementen, zu Überschriften in ihrer Rangfolge, zu Bereichen wie `header`, `nav`, `main` und `footer` und zu einem Link zum Überspringen der Navigation als erstem Element der Seite. Die Fallbeispiel-App setzt diesen Link vor den Kopf.

::code{file="case/08-architecture/{lang}/src/components/PageLayout.vue" lines="1-17"}

Der Link verschiebt nur den Fokus. Die Demo läuft im Hash-Modus, den [Kapitel 8.6](../build-and-deployment/) erklärt. Dort liest der Router alles nach `#` als Pfad, und ein gewöhnlicher Link auf `#main` würde eine Navigation auslösen, statt den Fokus zu verschieben. Darum verhindert `@click.prevent` die Navigation, und `skipToContent` setzt den Fokus selbst auf `main`. Mit `tabindex="-1"` kann `main` den Fokus nehmen, obwohl es kein Bedienelement ist.

## Namen für Knöpfe und Links

Jedes Bedienelement braucht nach WCAG 4.1.2 einen Namen, den Hilfsmittel auslesen können. Der Name kommt aus dem Text des Elements, aus `aria-label` oder aus visuell verstecktem Text. Solchen Text blendet eine CSS-Klasse wie `visually-hidden` [auf dem Bildschirm aus](https://vuejs.org/guide/best-practices/accessibility.html#hiding-content), lässt ihn aber im Baum, den Hilfsmittel lesen. `display: none` würde ihn auch dem Screenreader wegnehmen. Ein Knopf, der nur ein Kreuz zeigt, hat ohne eines davon keinen brauchbaren Namen.

::playground{dir="examples/08-architecture/accessible-names"}

In der Fallbeispiel-App nennen die Knöpfe und Links auf den Karten jetzt mit visuell verstecktem Text das Ding, zu dem sie gehören. Der sichtbare Text steht dabei am Anfang des Namens, damit auch eine Sprachsteuerung den Knopf unter dem Wort findet, das auf dem Bildschirm steht.

## Die Tastatur

Alles muss sich nach WCAG 2.1.1 mit der Tastatur bedienen lassen. Der Fokus wandert dabei in einer sinnvollen Reihenfolge (WCAG 2.4.3) und bleibt sichtbar (WCAG 2.4.7). WCAG 2.2 verlangt zusätzlich, dass eigene Inhalte wie ein festes Banner den Fokus nicht ganz verdecken (WCAG 2.4.11) und dass Zielflächen wie Knöpfe und Links mindestens 24 auf 24 Pixel gross sind oder genug Abstand haben (WCAG 2.5.8). Prüfen lässt sich das ohne Werkzeug. Leg die Maus weg und geh die Seite mit Tab, Shift und Tab, Enter, Leertaste und Escape durch.

## Der Fokus nach einer Änderung

Nach einer Navigation setzt die Fallbeispiel-App seit [Kapitel 6.5](../../routing/lazy-loading-and-404/) den Fokus auf die Überschrift der neuen Seite. Kommt jemand mit dem Zurück-Knopf vom Ding auf den Katalog, stellt der Router die alte Position wieder her, und der Fokus landete bisher im Suchfeld weit oben. Jetzt setzt der Katalog den Fokus auf die Karte des Dings, ohne dass die Seite springt.

::code{file="case/08-architecture/{lang}/src/features/catalog/CatalogView.vue" lines="68-76"}

In `history.state` hält Vue Router unter `forward` fest, wohin die Navigation von einem Eintrag des Verlaufs aus weiterging. Kommt jemand vom Ding zurück, nennt `forward` dessen Adresse, und der Katalog sucht den Link auf der passenden Karte. Mit `preventScroll` setzt `focus()` den Fokus, ohne die Seite zu verschieben, und die Position bleibt stehen, die der Router wiederhergestellt hat. Auch wenn ein Element mit dem Fokus verschwindet, etwa nach dem Entfernen eines Eintrags, muss die App den Fokus selbst weitergeben. Sonst liegt er danach auf `body`, und wohin der nächste Tab führt, hängt vom Browser ab.

::playground{dir="examples/08-architecture/focus-after-remove"}

## Statusmeldungen

Nach WCAG 4.1.3 muss ein Screenreader Statusmeldungen vorlesen können, ohne dass sie den Fokus bekommen. Dafür gibt es Live-Regionen. Eine Region mit `role="status"` liest ein Screenreader [vor, sobald er gerade nichts anderes tut](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions), eine mit `role="alert"` sofort. Die Region muss schon auf der Seite stehen, bevor sich ihr Inhalt ändert.

::playground{dir="examples/08-architecture/live-region"}

Die Fallbeispiel-App meldet so die Zahl der Treffer im Katalog, gesendete Reservationsanfragen und erfasste Rückgaben. Fehler beim Laden kommen als `role="alert"`.

## Formulare

Jedes Feld braucht ein `label`, das mit `for` auf seine `id` zeigt. Ein Platzhalter ersetzt keine Beschriftung, denn er erreicht den nötigen Kontrast meist nicht, und die Vue-Dokumentation rät ganz [von Platzhaltern ab](https://vuejs.org/guide/best-practices/accessibility.html#placeholder). Meldet ein Feld einen Fehler, markiert `aria-invalid` das Feld, und `aria-describedby` verbindet es mit der Meldung, die ein Screenreader dann zusammen mit der Beschriftung vorliest.

::code{file="case/08-architecture/{lang}/src/features/reservations/ReservationForm.vue" lines="52-62"}

## Kontrast

Text braucht nach WCAG 1.4.3 einen Kontrast von mindestens 4,5:1 zum Hintergrund, grosser Text 3:1. Als gross gilt Text ab 18 Punkt oder fett ab 14 Punkt, im Browser also [etwa ab 24 Pixel oder fett ab 18,5 Pixel](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Für Bedienelemente und wichtige Grafiken verlangt WCAG 1.4.11 mindestens 3:1. Die Fallbeispiel-App prüft ihre Farben für Text in einem Test nach der Formel der WCAG.

::code{file="case/08-architecture/{lang}/tests/accessibility.test.js" lines="17-26"}

Die Funktion rechnet beide Farben in ihre relative Helligkeit um, in der Grün am stärksten zählt, weil das Auge darauf am empfindlichsten reagiert. Der Kontrast ist die hellere Helligkeit geteilt durch die dunklere, beide plus 0,05, und reicht von 1:1 bis 21:1.

## Prüfen mit dem Browser

Die [Entwicklertools von Chrome](https://developer.chrome.com/docs/devtools/accessibility/reference) zeigen im Bereich «Accessibility» den Baum, den Hilfsmittel lesen, mit Rolle und Namen jedes Elements. Lighthouse bewertet die Barrierefreiheit einer Seite automatisch und listet weitere Punkte, die jemand von Hand prüfen muss. Der Accessibility Inspector von Firefox sucht mit «Check for issues» nach Problemen bei Kontrast, Tastatur und Beschriftungen. Ein Screenreader zeigt am deutlichsten, wie eine Seite klingt. Windows bringt die Sprachausgabe mit, macOS VoiceOver, und NVDA gibt es frei für Windows.

## In deinem Projekt

Im Raster des Projekts gehört die Barrierefreiheit zur Qualität. Prüf vor der Abgabe, ob jedes Feld eine Beschriftung und jedes Bedienelement einen Namen hat. Knöpfe sollen handeln und Links navigieren. Nach einer Navigation steht der Fokus an einer sinnvollen Stelle, Meldungen erscheinen in Live-Regionen, und Text erreicht den Kontrast. Bedien die App einmal nur mit der Tastatur und lass Lighthouse laufen.

## Im Code

Die ersten drei Fragen gehen von den Beispielen oben aus, die letzten beiden von der Fallbeispiel-App. Schreib auf, was du erwartest, bevor du etwas ausprobierst.

1. Öffne im Beispiel mit den drei Knöpfen die Entwicklertools und den Bereich «Accessibility». Welchen Namen hat jeder Knopf?
2. Nimm im Beispiel mit der Live-Region `role="status"` weg. Was ändert sich auf dem Bildschirm, und was für einen Screenreader?
3. Nimm im Beispiel zum Entfernen die Zeilen weg, die den Fokus setzen, und entferne einen Eintrag mit der Tastatur. Wohin führt der nächste Tab?
4. Öffne in der Fallbeispiel-App die Seite «Verein», lade sie neu und drück Tab. Welches Element bekommt den Fokus zuerst, und was passiert mit Enter?
5. Rechne mit der Funktion `contrast` aus `tests/accessibility.test.js` nach, etwa in einem kurzen Test. Reicht Grau `#777777` auf Weiss für normalen Text, und reicht es für grossen Text?

:::solution[Antworten]
1. Der Name des ersten Knopfs ist nur sein Zeichen, das Kreuz, und das sagt nichts über seinen Zweck. Der zweite heisst «Bohrmaschine entfernen» aus `aria-label`, der dritte «Beamer entfernen» aus dem visuell versteckten Text, denn `aria-hidden` blendet das Zeichen für Hilfsmittel aus.
2. Auf dem Bildschirm ändert sich nichts, die Zahl folgt weiter jeder Eingabe. Ein Screenreader liest die neue Zahl aber nicht mehr vor, denn ohne `role="status"` ist der Absatz keine Live-Region.
3. Ohne diese Zeilen liegt der Fokus nach dem Entfernen auf `body`. Im Test führte der nächste Tab in Chromium zum Knopf des Eintrags, der nachgerückt ist, in WebKit, der Engine von Safari, wieder zum ersten Knopf der Seite. Mit den Zeilen steht der Fokus in jedem Browser sofort auf dem nächsten Eintrag.
4. Der Link «Zum Inhalt springen» erscheint oben links und hat den Fokus, denn er ist das erste Element der Seite, das den Fokus nehmen kann. Enter setzt den Fokus auf `main`, und die Adresse bleibt gleich. Im Katalog steht der Fokus nach dem Laden schon im Suchfeld, von dort erreichst du den Link erst nach mehrmals Shift und Tab.
5. `contrast('#777777', '#ffffff')` ergibt etwa 4,48:1. Für normalen Text fehlt damit wenig auf 4,5:1, für grossen Text reicht es, denn dort genügen 3:1. Das etwas dunklere `#767676` erreicht 4,54:1 und reicht für beides.
:::

## Aufgaben

In den Aufgaben machst du eine Seite mit Suche, Favoriten und einem Formular barrierefrei. Du findest das Projekt im Kursrepo im Ordner `exercises/08-architecture/accessibility/de`. Kopiere den Ordner, installiere die Pakete und starte die Tests.

```bash
npm install
npm test
```

::::exercise[Einstieg]
Gib dem Suchfeld und der Auswahl der Kategorie je ein `label`. Mach aus dem Stern für Favoriten einen `button` mit `aria-pressed`, dessen Name das Ding nennt, und gib den Knöpfen zum Entfernen einen Namen mit dem Ding.

:::solution[Lösung]
::code{file="exercises/08-architecture/accessibility/solution/{lang}/src/components/SearchPanel.vue" lines="20-43"}

Der Stern bleibt sichtbar, `aria-hidden` verbirgt ihn vor dem Screenreader, und der versteckte Text liefert den Namen.
:::
::::

::::exercise[Vertiefung]
Mach die Zahl der Treffer zu einer Live-Region, die von Anfang an auf der Seite steht. Markiere im Formular ein Feld mit Fehler mit `aria-invalid` und verbinde es mit `aria-describedby` mit seiner Meldung. Ist das Feld wieder richtig, verschwindet die Verbindung.

:::solution[Lösung]
::code{file="exercises/08-architecture/accessibility/solution/{lang}/src/components/RequestForm.vue" lines="27-46"}
:::
::::

::::exercise[Knobelei]
Wer einen Favoriten entfernt, verliert mit dem Knopf den Fokus. Setz ihn auf den Eintrag, der nachrückt, am Ende der Liste auf den davor und auf die Überschrift, wenn die Liste leer ist.

:::solution[Lösung]
::code{file="exercises/08-architecture/accessibility/solution/{lang}/src/components/FavoritesList.vue"}

`nextTick` wartet, bis Vue die Liste neu gezeichnet hat. Die Überschrift bekommt `tabindex="-1"`, damit sie den Fokus nehmen kann, ohne in die Tab-Reihenfolge zu kommen.
:::
::::

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Ein `div` mit `@click` dient als Knopf. | Ein `button` bringt Rolle, Fokus und Tastatur mit. |
| Ein Feld hat nur einen Platzhalter. | Ein `label` mit `for` verwenden. |
| Eine Live-Region erscheint erst mit ihrer Meldung und bleibt stumm. | Die Region von Anfang an zeigen und nur ihren Inhalt ändern. |
| Nach dem Entfernen eines Eintrags liegt der Fokus auf `body`. | Den Fokus auf den nächsten Eintrag oder eine Überschrift setzen. |
| `outline: none` nimmt der Tastatur die Orientierung. | Den sichtbaren Fokus behalten oder einen eigenen gestalten, wie WCAG 2.4.7 verlangt. |
| Ein KI-Assistent setzt `aria-label` auf Elemente mit sichtbarem Text und überschreibt damit deren Namen. | Sichtbarer Text ist meist der beste Name. ARIA nur dort einsetzen, wo HTML nicht reicht. |

## Selbstcheck

::::selfcheck
1. Welche Stufe der WCAG verlangen die meisten Vorgaben, und welche Version ist die aktuelle?
2. Woher bekommt ein Knopf seinen Namen?
3. Warum muss eine SPA nach einer Navigation über den Fokus entscheiden?
4. Wie meldet eine Seite eine Änderung, ohne den Fokus zu verschieben?

:::solution[Antworten]
1. Die Stufe AA, aktuell ist die WCAG 2.2.
2. Aus seinem Text, aus `aria-label` oder aus visuell verstecktem Text.
3. Ohne neue Seite bleibt der Fokus, wo er war, und ein Screenreader merkt den Wechsel nicht.
4. Mit einer Live-Region, etwa einem Element mit `role="status"`, das schon auf der Seite steht.
:::
::::

:::assignment
Bis zur Mitgliederversammlung braucht die App noch eine Adresse, unter der alle sie aufrufen können.
:::
