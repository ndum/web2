---
title: Kompetenzraster für Teil 6
description: Was du nach Teil 6 kannst und wie du es selbst prüfst, dazu der Stand der App nach Teil 6.
sidebar:
  label: Kompetenzraster
  order: 6
---

Mit diesem Raster schätzt du ein, ob du für Teil 7 bereit bist. Lies jede Zeile und löse die Prüfaufgabe daneben, ohne nachzuschauen. Fällt sie dir leicht, hast du das Ziel erreicht. Wenn nicht, führt dich der Link in der letzten Spalte zur passenden Stelle.

| Ich kann … | Prüfaufgabe | Nachschlagen |
|---|---|---|
| eine App mit Vue Router einrichten | Richte in einem neuen Projekt zwei Routen ein und zeig sie mit `RouterView`. | [Vue Router](../vue-router/#den-router-einrichten) |
| Seiten mit `RouterLink` verlinken und aktive Links gestalten | Hebe in einer Navigation den Link zur aktuellen Seite mit dem Selektor für `aria-current` hervor. | [Vue Router](../vue-router/#links-und-aktive-links) |
| Routen benennen und mit Namen verlinken | Ändere den Pfad einer benannten Route, ohne einen Link anzupassen. | [Vue Router](../vue-router/#benannte-routen) |
| History- und Hash-Modus unterscheiden | Erkläre, warum nach dem Neuladen von `/favorites` ein Server mit 404 antworten kann und was dagegen hilft. | [Vue Router](../vue-router/#history-und-hash) |
| Routen mit Parametern festlegen | Leg eine Route für ein Ding mit seiner Nummer an und verlinke sie mit dem Namen. | [Parameter und Query](../params-and-query/#routen-mit-parametern) |
| Parameter als Props übergeben | Gib einer Komponente die Nummer aus der Adresse als Zahl. | [Parameter und Query](../params-and-query/#parameter-als-props) |
| auf neue Parameter in derselben Komponente reagieren | Erkläre, warum `setup` beim Wechsel von `/items/1` zu `/items/2` nicht noch einmal läuft. | [Parameter und Query](../params-and-query/#dieselbe-komponente-neue-parameter) |
| die Query lesen und schreiben | Bind ein Suchfeld an `q` in der Query, ohne dass jeder Buchstabe einen Eintrag in der History anlegt. | [Parameter und Query](../params-and-query/#die-query) |
| im Code navigieren | Führ nach dem Senden eines Formulars mit `router.push` zur Seite eines Dings. | [Parameter und Query](../params-and-query/#navigieren-im-code) |
| Kindrouten und Layouts bauen | Bau einen Bereich mit zwei Kindseiten und einer gemeinsamen Überschrift. | [Verschachtelte Routen und Layouts](../nested-routes/#kindrouten) |
| aktive und genau aktive Links unterscheiden | Erkläre, warum der Link zur Startseite eines Bereichs auf allen seinen Seiten aktiv ist. | [Verschachtelte Routen und Layouts](../nested-routes/#aktive-und-genau-aktive-links) |
| benannte Views einsetzen | Zeig neben einer Seite eine zweite Komponente in einer benannten `RouterView`. | [Verschachtelte Routen und Layouts](../nested-routes/#benannte-views) |
| einen globalen Guard mit `meta` schreiben | Schick alle ohne Anmeldung von markierten Routen auf die Anmeldung. | [Navigation Guards](../navigation-guards/#globale-guards-mit-beforeeach) |
| nach der Anmeldung sicher zum Ziel zurückführen | Erkläre, warum die Anmeldung das Ziel aus der Adresse prüft. | [Navigation Guards](../navigation-guards/#zurück-zum-ziel) |
| vor dem Verlassen einer Seite warnen | Frag vor dem Verlassen eines halb ausgefüllten Formulars nach. | [Navigation Guards](../navigation-guards/#warnen-vor-dem-verlassen) |
| die Grenzen eines Guards benennen | Erkläre, warum ein Guard im Browser keine Daten schützt. | [Navigation Guards](../navigation-guards/#grenzen-eines-guards) |
| eine Seite für unbekannte Adressen anlegen | Leg eine Route an, die jede unbekannte Adresse fängt, auch über mehrere Abschnitte. | [Lazy Loading und 404](../lazy-loading-and-404/#eine-seite-für-unbekannte-adressen) |
| Routen bei Bedarf laden | Lade eine Seite erst beim ersten Besuch und zeig die eigene Datei im Build. | [Lazy Loading und 404](../lazy-loading-and-404/#routen-bei-bedarf-laden) |
| Titel und Fokus nach einer Navigation setzen | Setz nach jedem Wechsel den Titel des Tabs und den Fokus auf die Überschrift. | [Lazy Loading und 404](../lazy-loading-and-404/#titel-und-fokus-nach-der-navigation) |

Für Teil 7 brauchst du vor allem `provide` und `inject`, Composables und asynchrones JavaScript aus Teil 1, denn dort kommen die Daten vom Server und der gemeinsame Zustand in einen Store.

## Repetitionsaufgaben

Diese Aufgaben wiederholen Teil 6. Löse sie ohne Editor und ohne nachzuschauen, bevor du die Lösung aufklappst.

::::exercise[Begründen]
Ein Mitglied öffnet `/favorites` direkt oder lädt die Seite neu, und die App läuft im History-Modus auf GitHub Pages. Ohne weitere Vorkehrung antwortet der Server mit 404. Begründe, warum das passiert und warum eine Kopie von `index.html` unter dem Namen `404.html` hilft.

:::solution[Lösung]
Im History-Modus geht die ganze Adresse an den Server, und eine Datei `favorites` gibt es dort nicht. Erst wenn `index.html` ankommt, startet die App, und der Router zeigt die Seite zur Adresse. GitHub Pages kennt keine Rückfallregel, liefert für unbekannte Adressen aber `404.html` aus, wenn das Projekt eine hat. Ist diese Datei eine Kopie von `index.html`, startet auch dort die App, und der Router liest die Adresse wie sonst. Im Hash-Modus gäbe es das Problem nicht, denn der Teil hinter der Raute erreicht den Server nie.
:::
::::

::::exercise[Fehler finden]
Ein Klick auf «Nächstes Ding» führt nicht zum nächsten Ding, sondern auf eine leere Seite unter `/items`. Ein Link von `/items/1` nach `/items/2` ändert zwar die Adresse, die Überschrift bleibt aber bei der Bohrmaschine. Die Route lautet `{ path: '/items/:id', name: 'item', component: ItemView, props: (route) => ({ id: Number(route.params.id) }) }`. Finde die zwei Fehler in `ItemView` und korrigiere sie.

```vue
<script setup>
import { useRouter } from 'vue-router'

import { things } from '@/things.js'

const props = defineProps({ id: { type: Number, required: true } })
const router = useRouter()

const thing = things.find((entry) => entry.id === props.id)

function showNext() {
  router.push({ path: '/items', params: { id: props.id + 1 } })
}
</script>

<template>
  <h1>{{ thing.name }}</h1>
  <button type="button" @click="showNext">Nächstes Ding</button>
</template>
```

:::solution[Lösung]
`thing` sucht das Ding einmal, als die Komponente entsteht. Beim Wechsel von `/items/1` zu `/items/2` behält der Router die Komponente und gibt ihr nur eine neue Prop, und die Kopie bleibt stehen. Ein Ziel mit `path` übergeht `params`, und Vue Router meldet in der Konsole, dass die Parameter ignoriert werden. Darum landet `push` auf `/items`, wofür es keine Route gibt.

```js
const thing = computed(() => things.find((entry) => entry.id === props.id))

function showNext() {
  router.push({ name: 'item', params: { id: props.id + 1 } })
}
```

Dazu kommt der Import von `computed` aus `vue`. Das Template kann `thing.name` weiter so schreiben, denn es packt den berechneten Wert selbst aus.
:::
::::

::::exercise[Begründen]
Die Fallbeispiel-App hält Suchtext, Kategorie und Sortierung seit Teil 6 in der Query und nicht mehr im Speicher des Browsers. Die Nummer eines Dings steht dagegen als Parameter im Pfad. Begründe beide Entscheidungen.

:::solution[Lösung]
Was in der Adresse steht, reist mit einem Link mit, übersteht ein Neuladen, und der Zurück-Knopf stellt frühere Stände wieder her. Genau das wollte Martina Hostettler mit dem Link auf alle Sägen im Werkzeug. Der Speicher des Browsers hält dagegen nur einen Stand pro Browser und lässt sich nicht verschicken. Die Query passt zu Werten, die eine Seite verändern, ohne eine andere Seite zu sein. Die Nummer eines Dings bestimmt dagegen, welche Seite überhaupt erscheint, darum gehört sie als Parameter in den Pfad, `/items/6`, und die Route verlangt sie.
:::
::::

::::exercise[Fehler finden]
Unter `/team` erscheinen nur die Überschrift und die Navigation des Bereichs, die Liste der Ausleihen fehlt. Ein Klick auf «Rückgaben» lässt auch Überschrift und Navigation verschwinden, und die Konsole meldet `No match found for location`. Finde die zwei Fehler.

```js
const routes = [
  { path: '/', component: CatalogView },
  {
    path: '/team',
    component: TeamLayout,
    children: [
      { path: '', component: TeamLoansView },
      { path: '/returns', component: TeamReturnsView },
    ],
  },
]
```

`TeamLayout.vue`:

```vue
<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <h1>Team an der Theke</h1>
  <nav>
    <RouterLink to="/team">Ausleihen</RouterLink>
    <RouterLink to="/team/returns">Rückgaben</RouterLink>
  </nav>
</template>
```

:::solution[Lösung]
Im Layout fehlt `<RouterView />` unter der Navigation. Die Kindroute passt zwar, aber ihre Komponente hat keinen Platz, an dem sie erscheinen kann. Der Kindpfad `/returns` beginnt mit einem Schrägstrich und gilt darum ab der Wurzel. Die Rückgaben liegen unter `/returns`, und für `/team/returns` gibt es keine Route. Richtig ist `{ path: 'returns', component: TeamReturnsView }`, und das Layout importiert `RouterView` neben `RouterLink`.
:::
::::

::::exercise[Vorhersagen]
Wo landet die App in jedem der drei Fälle? Jeder Fall beginnt mit diesem Router.

```js
const member = ref(null)

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'catalog', component: CatalogView },
    { path: '/favorites', name: 'favorites', component: FavoritesView },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      beforeEnter: () => (member.value?.team ? { name: 'team' } : true),
    },
    { path: '/team', name: 'team', component: TeamView, meta: { requiresTeam: true } },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresTeam && !member.value?.team) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})
```

1. Niemand ist angemeldet, die App zeigt `/`. Der Code ruft `router.push('/team')` auf.
2. `member.value` ist `{ number: 'M-117', team: true }`, die App zeigt `/`. Der Code ruft `router.push('/login')` auf.
3. Die App zeigt `/login?redirect=/team`. Jetzt meldet sich M-117 an, `member.value` wird `{ number: 'M-117', team: true }`, und der Code ruft `router.push({ name: 'login', query: { redirect: '/favorites' } })` auf.

:::solution[Lösung]
1. Auf `/login?redirect=/team`. `beforeEach` gibt eine Route zurück und leitet um, `beforeEnter` der Anmeldung gibt `true` zurück.
2. Auf `/team`. `beforeEnter` der Anmeldung leitet ein Mitglied mit Konto des Teams weiter, und `beforeEach` lässt die Navigation danach durch.
3. Auf `/login?redirect=/favorites`. Die Route bleibt dieselbe, nur die Query ändert sich, und dann läuft `beforeEnter` nicht.
:::
::::

::::exercise[Vorhersagen]
Die Anmeldung der Fallbeispiel-App prüft das Ziel aus der Query mit der Funktion `target`. Was gibt das Programm aus?

::code{file="examples/06-routing/review/{lang}/redirect-target.mjs" run="false"}

:::solution[Lösung]
```text
/team/returns
/items/6?from=mail
/
/
/
/
```

Nur die ersten beiden Werte sind Pfade der App, auch mit einer Query. `//example.org/login` beginnt zwar mit einem Schrägstrich, ist aber eine Adresse ohne Protokoll auf einem anderen Host. Eine Adresse mit `https:` beginnt nicht mit `/`. Zwei Werte mit demselben Schlüssel kommen als Array an, und ein fehlender Wert ist `undefined`, beides ist kein Text.
:::
::::

::::exercise[Ergänzen]
`/items/6` soll die Seite des Dings zeigen. `/items/abc` und jede andere unbekannte Adresse sollen auf die Seite «Seite nicht gefunden» führen, auch über mehrere Abschnitte wie `/verein/2026/fest`. Ergänze die beiden Pfade.

```js
const routes = [
  { path: '/', name: 'catalog', component: CatalogView },
  { path: '/items/__________', name: 'item', component: ItemView },
  { path: '__________________', name: 'not-found', component: NotFoundView },
]
```

:::solution[Lösung]
```js
  { path: '/items/:id(\\d+)', name: 'item', component: ItemView },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
```

`(\\d+)` lässt den Parameter nur auf Ziffern passen, die doppelten Backslashes braucht der String von JavaScript. `(.*)` passt auf jeden Text, und das Sternchen danach macht den Parameter wiederholbar, sodass auch mehrere Abschnitte passen. Wo die Route in der Liste steht, spielt keine Rolle.
:::
::::

::::exercise[Ergänzen]
Bei Zurück und Vorwärts soll eine Seite an ihre alte Scrollposition zurückkehren, jede andere Seite beginnt oben. Ergänze `scrollBehavior`.

```js
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    ______________________________
  },
})
```

:::solution[Lösung]
```js
    return savedPosition ?? { top: 0 }
```

`savedPosition` gibt es nur bei Zurück und Vorwärts in der History des Browsers, sonst ist es `null`. Ohne `scrollBehavior` bliebe die Scrollposition beim Wechsel der Seite, wo sie war, denn der Browser lädt keine neue Seite.
:::
::::

## Die App nach Teil 6

Was die Aufträge von Martina Hostettler in diesem Teil ergeben haben, steht im Kursrepo im Ordner `case/06-routing/de`. Vue Router zeigt die Seiten für Katalog, Dinge, Favoriten und Verein, und Suche, Kategorie und Sortierung stehen in der Adresse. Das Team an der Theke meldet sich mit der Mitgliedernummer an und erfasst Rückgaben in seinem eigenen Bereich, der erst bei Bedarf lädt. Unbekannte Adressen bekommen eine eigene Seite, und nach jedem Wechsel stimmen Titel und Fokus. Die Tests im Ordner `tests` prüfen die Wünsche aus diesem Teil.

```bash
npm install
npm test
```

Für die App startest du wie bisher den kleinen Server in einem Terminal und Vite in einem zweiten. Den Katalog holt die App jetzt unter `/api/items`.

```bash
npm run server
npm run dev
```

Hast du in Teil 6 nicht alles geschafft, startest du Teil 7 mit diesem Stand.
