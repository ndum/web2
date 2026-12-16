---
title: Kompetenzraster für Teil 7
description: Was du nach Teil 7 kannst und wie du es selbst prüfst, dazu der Stand der App nach Teil 7.
sidebar:
  label: Kompetenzraster
  order: 6
---

Mit diesem Raster schätzt du ein, ob du für die Prüfung und das Projekt bereit bist. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Fällt sie dir leicht, hast du das Ziel erreicht. Wenn nicht, führt dich der Link in der letzten Spalte zur passenden Stelle.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| die Arten von Zustand unterscheiden | Ordne Suchtext, offenen Dialog, Anmeldung und Katalog je einer Art von Zustand zu. | [Zustand am richtigen Ort](../where-state-belongs/#arten-von-zustand) |
| Zustand in die Elternkomponente heben | Zeig dieselben Favoriten in zwei Geschwistern, ohne dass eines eine Kopie hält. | [Zustand am richtigen Ort](../where-state-belongs/#zustand-in-die-elternkomponente-heben) |
| geteilten Zustand in ein Modul legen | Gib eine Liste aus einem Modul so heraus, dass andere Dateien sie nur lesen können. | [Zustand am richtigen Ort](../where-state-belongs/#ein-modul-für-geteilten-zustand) |
| begründen, wann eine App keinen Store braucht | Erkläre, warum ein offener Dialog keinen Store braucht. | [Zustand am richtigen Ort](../where-state-belongs/#ohne-store-auskommen) |
| einen Setup Store mit Pinia schreiben | Schreib einen Store für die Favoriten mit State, Getter und Action. | [Pinia](../pinia/#setup-stores) |
| einen Store zerlegen, ohne die Verbindung zu verlieren | Erkläre, warum `const { count } = store` stehen bleibt, und behebe es. | [Pinia](../pinia/#stores-zerlegen-mit-storetorefs) |
| einen Store in einem Guard verwenden | Lass einen Guard die Anmeldung aus dem Store prüfen. | [Pinia](../pinia/#ein-store-im-navigation-guard) |
| Stores testen | Teste einen Store mit einem frischen Pinia für jeden Test. | [Pinia](../pinia/#stores-testen) |
| Daten in einer Action laden und jeden Zustand zeigen | Lade den Katalog in einer Action und zeig Laden, Fehler und Liste. | [Daten von einer API](../data-from-an-api/#laden-in-einer-action) |
| Daten als JSON senden und Antworten auswerten | Schick eine Anfrage mit `POST` und zeig die Meldungen bei 422 und 409. | [Daten von einer API](../data-from-an-api/#reservationsanfragen-senden) |
| einen Aufruf von `fetch` abbrechen | Brich das Laden ab, wenn jemand die Seite vorher verlässt. | [Daten von einer API](../data-from-an-api/#den-vorherigen-aufruf-abbrechen) |
| die Adresse einer API einstellen und CORS erklären | Erkläre, warum die App mit dem Proxy von Vite kein CORS braucht. | [Daten von einer API](../data-from-an-api/#die-adresse-der-api-und-cors) |
| Werte im Speicher des Browsers halten | Halte die Favoriten im `localStorage` und einen Entwurf im `sessionStorage`. | [Persistenz](../persistence/#favoriten-im-localstorage) |
| mehrere Tabs abgleichen | Lass einen Store auf das Event `storage` hören. | [Persistenz](../persistence/#mehrere-tabs) |
| begründen, was nie in den Speicher des Browsers gehört | Erkläre, warum eine Anmeldung in ein Cookie mit `HttpOnly` gehört. | [Persistenz](../persistence/#nichts-geheimes-im-speicher) |
| eine Anmeldung nach dem Neuladen erfragen | Erkläre, warum der Guard nach dem Neuladen auf die Kurs-API wartet. | [Persistenz](../persistence/#die-anmeldung-nach-dem-neuladen) |
| Daten mit einer Server-State-Bibliothek laden (Exkurs) | Lade den Katalog mit `useQuery` und erkläre, wozu der Schlüssel dient. | [Server-State-Bibliotheken](../server-state/#abfragen-mit-usequery) |

Mit Teil 7 ist der Stoff der [Prüfung](../../exam/) komplett. Für dein Projekt und den freiwilligen Teil 8 brauchst du vor allem Komponenten, den Router, Stores und Daten von einer API. Die letzte Zeile gehört zum Exkurs und ist freiwillig.

## Repetitionsaufgaben

Diese Aufgaben wiederholen Teil 7. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Begründen]
Die Fallbeispiel-App hält den Suchtext, die Sortierung, den Zustand des Dialogs, die Favoriten, das angemeldete Mitglied, die eigenen Anfragen, den Katalog und den Entwurf einer Anfrage. Ordne jedes dieser Stücke einem Ort zu und begründe deine Wahl in einem Satz.

:::solution[Lösung]
| Zustand | Ort | Grund |
|---|---|---|
| Suchtext und Sortierung | die Query der Adresse | Ein Link soll sie weitergeben, und ein Neuladen soll sie behalten. |
| ob der Dialog offen ist | ein `ref` im Dialog | Nur diese Komponente braucht den Wert. |
| Favoriten | ein Store, zusätzlich im `localStorage` | Kopf, Katalog und Favoritenseite brauchen sie, und sie sollen ein Neuladen und andere Tabs überstehen. |
| angemeldetes Mitglied | ein Store | Kopf, Guard und Formular brauchen es, ob die Anmeldung gilt, entscheidet aber der Server mit seinem Cookie. |
| eigene Anfragen | der Server, im Browser eine Kopie im Store | Das Team muss sie sehen, und Kopf, Seite eines Dings und Übersicht zeigen sie. |
| Katalog | der Server, im Browser eine Kopie im Store | Rückgaben an der Theke ändern ihn für alle. |
| Entwurf einer Anfrage | das Formular, zusätzlich im `sessionStorage` | Nur das Formular braucht ihn, er soll aber das Neuladen in seinem Tab überstehen. |

Die Reihenfolge der Abbildung hilft dabei. Zuerst kommt die Frage nach der Adresse, dann nach dem Server, erst danach zählt, wie viele Komponenten einen Wert brauchen.
:::
::::

::::exercise[Fehler finden]
Ein Klick auf «Beamer merken» markiert den Knopf, die Zahl darüber bleibt aber bei 0. Finde den Fehler und korrigiere ihn.

```vue
<script setup>
import { useFavoritesStore } from '@/stores/favorites.js'

const { count, toggle, isFavorite } = useFavoritesStore()
</script>

<template>
  <p>{{ count }} Favoriten</p>
  <button type="button" :aria-pressed="isFavorite(6)" @click="toggle(6)">Beamer merken</button>
</template>
```

:::solution[Lösung]
Beim Zerlegen kopiert `count` die Zahl dieses Moments, denn der Store ist ein reaktives Objekt. `toggle` und `isFavorite` sind Actions, die am Store hängen, darum funktionieren sie zerlegt weiter. `isFavorite(6)` liest den State bei jedem Rendern neu, deshalb folgt der Knopf. Mit `storeToRefs` bleibt auch die Zahl verbunden.

```js
import { storeToRefs } from 'pinia'

const favorites = useFavoritesStore()
const { count } = storeToRefs(favorites)
const { toggle, isFavorite } = favorites
```
:::
::::

::::exercise[Ergänzen]
Der Test soll den Store der Favoriten ohne Komponente prüfen. Ergänze die drei Lücken.

```js
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, expect, it } from 'vitest'

import { useFavoritesStore } from '@/stores/favorites.js'

beforeEach(() => {
  ______________________________
})

it('schaltet einen Favoriten ein und aus', () => {
  const favorites = useFavoritesStore()
  favorites.toggle(6)
  expect(______________).toBe(1)
  favorites.toggle(6)
  expect(favorites.isFavorite(6)).toBe(_____)
})
```

:::solution[Lösung]
```js
beforeEach(() => {
  setActivePinia(createPinia())
})
```

In der ersten Erwartung steht `favorites.count`, in der zweiten `false`. `setActivePinia(createPinia())` legt vor jedem Test ein frisches Pinia an, und `useFavoritesStore()` liefert danach einen leeren Store. Ohne diese Zeile gäbe es kein aktives Pinia, und der Aufruf des Stores würde mit einem Fehler abbrechen. Ein Pinia für alle Tests würde den State von einem Test in den nächsten tragen.
:::
::::

::::exercise[Vorhersagen]
Das Programm baut drei Antworten von Hand, wie sie die Kurs-API schicken könnte, und bricht danach einen Aufruf von `fetch` ab. Was gibt es aus?

::code{file="examples/07-state/review/{lang}/answers.mjs" run="false"}

:::solution[Lösung]
```text
200 true 2 Dinge
401 false Melde dich zuerst an.
503 false Die Kurs-API antwortet mit dem Status 503.
AbortError
```

`fetch` erfüllt sein Promise bei jeder Antwort des Servers, auch bei 401 und 503. Ob es geklappt hat, sagt erst `response.ok`, das nur für einen Status von 200 bis 299 `true` ist. Abgelehnt wird nur ohne Antwort, und ein abgebrochener Aufruf lehnt mit einem Fehler namens `AbortError` ab, noch bevor eine Anfrage hinausgeht.
:::
::::

::::exercise[Fehler finden]
Jede Reservationsanfrage scheitert, trotzdem meldet die Seite Erfolg, und in «Meine Anfragen» erscheint ein Eintrag ohne Nummer und ohne Tage. Finde die zwei Fehler in der Action `send`.

```js
async function send(request) {
  const response = await fetch(`${API}/reservations`, {
    method: 'POST',
    body: JSON.stringify(request),
  })
  const body = await response.json()
  list.value.push(body)
  return { reservation: body, fields: {} }
}
```

:::solution[Lösung]
Der Header `Content-Type: application/json` fehlt. Ohne ihn schickt der Browser den Text als `text/plain`, und die Kurs-API antwortet mit 415 und der Meldung, dass sie nur JSON annimmt. Ausserdem prüft `send` den Status nicht und legt die Fehlermeldung als Anfrage in die Liste.

```js
async function send(request) {
  const response = await fetch(`${API}/reservations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  const body = await response.json()
  if (!response.ok) return { error: body.error, fields: body.fields ?? {} }
  list.value.push(body)
  return { reservation: body, fields: {} }
}
```
:::
::::

::::exercise[Begründen]
Die Projekte von Teil 7 sprechen die Kurs-API über den Proxy von Vite unter `/api/de` an und nicht direkt unter `http://localhost:3000/de`. Begründe diese Entscheidung.

:::solution[Lösung]
Für den Browser gehen alle Aufrufe an die Origin der App, erst Vite leitet sie an Port 3000 weiter. Darum braucht es kein CORS, und der Browser schickt vor einem `POST` mit JSON keine Vorabfrage mit `OPTIONS`. Das Cookie der Anmeldung geht ohne `credentials: 'include'` mit, und der Server muss die Origin nicht erlauben. Im Code steht nur die Adresse `/api/de`, die `VITE_API_URL` für eine andere Umgebung ersetzen kann.
:::
::::

::::exercise[Vorhersagen]
Martina Hostettler ist an der Theke angemeldet, hat einen Favoriten markiert und eine Reservationsanfrage angefangen. Was davon findet sie nach dem Neuladen des Tabs, in einem neuen Tab und am nächsten Morgen nach einem Neustart des Browsers, der keine Tabs wiederherstellt?

:::solution[Lösung]
| Zustand | Neuladen | neuer Tab | Neustart des Browsers |
|---|---|---|---|
| Favorit im `localStorage` | ja | ja | ja |
| Entwurf im `sessionStorage` | ja | nein | nein |
| Anmeldung im Session-Cookie | ja | ja | nein |

Der `localStorage` gilt für alle Tabs der Origin und übersteht das Schliessen des Browsers. Der `sessionStorage` gehört zu einem Tab. Das Session-Cookie gilt für den ganzen Browser, bis er schliesst. Nach dem Neuladen und im neuen Tab ist der Store der Anmeldung zwar leer, die App fragt aber mit `GET /session` nach und kennt das Mitglied danach wieder.
:::
::::

::::exercise[Ergänzen]
Nach dem Neuladen von `/team` soll ein angemeldetes Teammitglied im Bereich des Teams bleiben. Ergänze die Lücke im Store der Anmeldung und die Zeile im Guard.

```js
// src/stores/auth.js, inside the setup store
let restoring = null

function restore() {
  restoring ??= callApi('__________').then(({ ok, data }) => {
    if (ok) member.value = data
  })
  return restoring
}
```

```js
// src/router/index.js
router.beforeEach(async (to) => {
  if (!to.meta.requiresTeam) return
  const auth = useAuthStore()
  ______________________________
  if (!auth.isTeam) return { name: 'login', query: { redirect: to.fullPath } }
})
```

:::solution[Lösung]
Im Store steht `'/session'`, im Guard `await auth.restore()`. Nach dem Neuladen ist der Store leer, das Session-Cookie aber noch da, und `GET /session` fragt die Kurs-API, wer angemeldet ist. Ohne `await` prüft der Guard `isTeam`, bevor die Antwort da ist, und schickt das Teammitglied auf die Anmeldung. `??=` sorgt dafür, dass App und Guard dasselbe Promise bekommen und die App nur einmal fragt.
:::
::::

## Die App nach Teil 7

Was die Aufträge von Martina Hostettler in diesem Teil ergeben haben, steht im Kursrepo im Ordner `case/07-state/de`. Pinia hält Katalog, Anmeldung, Favoriten und Anfragen in Stores, und die Daten kommen von der Kurs-API. Mitglieder melden sich bei der API an, bleiben eine Sitzung lang angemeldet und sehen ihre Anfragen im Kopf und auf der Seite «Meine Anfragen». Das Team erfasst Rückgaben bei der API, die Favoriten sind in allen Tabs dieselben, und eine angefangene Anfrage bleibt in ihrem Tab erhalten. Die Tests im Ordner `tests` prüfen die Wünsche aus diesem Teil.

```bash
npm install
npm test
```

Für die App startest du die Kurs-API in einem Terminal im Kursrepo.

```bash
cd api
npm start
```

In einem zweiten Terminal startest du Vite im Ordner der App.

```bash
npm run dev
```

Hast du in Teil 7 nicht alles geschafft, startest du Teil 8 mit diesem Stand.
