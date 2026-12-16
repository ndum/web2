---
title: Einrichten
description: Node.js, npm, ein Editor mit der Vue-Erweiterung, Git und GitHub, die DevTools des Browsers und ein kleines Projekt, das prüft, ob alles bereit ist.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler möchte wissen, ob du loslegen kannst. «Mit welchen Werkzeugen arbeitest du? Läuft ein Projekt schon auf deinem Laptop?»
:::

:::goals
Nach diesem Kapitel kannst du:

- Node.js und npm installieren und ihre Versionen prüfen
- Einen Editor mit der Erweiterung für Vue einrichten
- Git konfigurieren und das Kursrepo herunterladen
- Die DevTools des Browsers öffnen und die Konsole lesen
- Ein Übungsprojekt installieren, starten und seine Tests ausführen
:::

## Werkzeuge für den Kurs

Für den Kurs brauchst du einen Laptop mit Windows, macOS oder Linux und Internet. Installieren wirst du diese Werkzeuge:

1. Node.js mit npm, um JavaScript ausserhalb des Browsers auszuführen und Pakete zu installieren
2. Ein Editor, empfohlen ist Visual Studio Code mit der Erweiterung «Vue (Official)»
3. Git und ein Konto auf GitHub, spätestens für dein Projekt
4. Ein aktueller Browser wie Firefox, Chrome oder Edge

## Node.js und npm

Node.js führt JavaScript ausserhalb des Browsers aus. Vite, die Tests und viele andere Werkzeuge des Kurses laufen damit. npm, der Paketmanager von Node.js, wird automatisch mitinstalliert.

Lade auf [nodejs.org](https://nodejs.org/) die LTS-Version herunter. LTS steht für «Long Term Support», diese Versionen bekommen über lange Zeit Fehlerkorrekturen. Unter Windows geht es auch im Terminal mit `winget install OpenJS.NodeJS.LTS`. Öffne danach ein neues Terminal und prüfe die Versionen.

```bash
node --version
npm --version
```

Empfohlen ist Node.js 26, die aktuelle LTS-Version. Die Werkzeuge des Kurses unterstützen auch Node.js 24 ab 24.12 und Node.js 22 ab 22.18, ältere Versionen nicht. Node.js 22 bekommt ab Mai 2027 keine Korrekturen mehr.

## Ein Editor für Vue

Visual Studio Code ist kostenlos und für Vue gut ausgerüstet. Installiere darin die Erweiterung «Vue (Official)». Sie färbt den Code in Vue-Dateien ein, ergänzt Namen und zeigt Fehler, während du tippst. Ältere Anleitungen nennen dafür die Erweiterung «Volar», das war ihr früherer Name. WebStorm unterstützt Vue ebenfalls, Studierende bekommen die Produkte von JetBrains kostenlos.

## Git und GitHub

Git verwaltet die Versionen deines Codes. Installiere es von [git-scm.com](https://git-scm.com/) oder mit `winget install Git.Git`. Prüfe danach in einem neuen Terminal mit `git --version`, ob Git bereit ist. Setze dann deinen Namen und deine E-Mail-Adresse.

```bash
git --version
git config --global user.name "Vorname Nachname"
git config --global user.email "name@example.com"
```

Für das Projekt brauchst du ein Konto auf [GitHub](https://github.com/). Das Kursrepo lädst du mit Git herunter. `git clone` legt dafür den Ordner `web2` an und mit `cd` wechselst du hinein. Die Übungsprojekte liegen darin im Ordner `exercises`.

```bash
git clone https://github.com/ndum/web2.git
cd web2
```

## Ohne Installation in Codespaces

Wenn du auf deinem Laptop nichts installieren darfst, arbeitest du im Browser mit GitHub Codespaces. Ein Codespace ist ein Computer in der Cloud mit Visual Studio Code im Browser. Das Kursrepo bringt eine Konfiguration mit, die Node.js 26 und die Erweiterung für Vue bereitstellt. Öffne dazu das [Kursrepo auf GitHub](https://github.com/ndum/web2), klicke auf «Code», wähle den Reiter «Codespaces» und erstelle einen Codespace auf `main`. Im Terminal des Codespace arbeitest du danach wie lokal, etwa mit `npm install` und `npm test`. Startest du `npm run dev`, öffnet Codespaces die Seite unter einer eigenen Adresse. GitHub gibt jedem Konto ein monatliches Kontingent für Codespaces, halte einen Codespace deshalb an, wenn du ihn nicht brauchst.

## Die DevTools des Browsers

Jeder aktuelle Browser hat Entwicklerwerkzeuge eingebaut, du öffnest sie mit F12, auf dem Mac mit Cmd+Option+I. Für den Kurs brauchst du vor allem drei Bereiche. Die Konsole zeigt Ausgaben und Fehlermeldungen von JavaScript. Du kannst dort auch selbst JavaScript eintippen und mit der Eingabetaste ausführen. Unter «Elemente» oder «Inspektor» siehst du das HTML, das gerade angezeigt wird. Der Bereich «Netzwerk» listet jede Anfrage an einen Server. Für Vue gibt es zusätzlich die Vue DevTools, die du in Teil 3 kennenlernst.

## Das Setup-Projekt

Ob alles bereit ist, prüfst du mit einem kleinen Projekt im Kursrepo. Vom Ordner `web2` aus wechselst du in den Ordner des Projekts, installierst die Pakete und startest die Tests.

```bash
cd exercises/00-start/setup/de
npm install
npm test
```

`npm install` lädt die Pakete, die in der Datei `package.json` stehen, in den Ordner `node_modules`. `npm test` führt zwei Tests aus. Der erste prüft die Version von Node.js, der zweite, ob die Startseite der App erscheint. Wenn beide grün sind, startest du die App.

```bash
npm run dev
```

Vite zeigt eine Adresse an, meist `http://localhost:5173/`. Öffne sie im Browser, dort steht «Alles bereit» und die Version von Vue. Beenden kannst du den Server im Terminal mit Ctrl+C.

## Aufgaben und Tests

Die Übungsprojekte der Kapitel funktionieren wie das Setup-Projekt. Du bearbeitest sie aber in einer Kopie neben dem Kursrepo. So bleibt das Kursrepo unverändert und `git pull` holt spätere Korrekturen des Kurses, ohne mit deinen Lösungen in Konflikt zu geraten. Steht das Terminal im Ordner `web2`, kopiert dieser Befehl das Übungsprojekt des Kapitels [Module und Pakete](../../javascript/modules/) in den Ordner `modules` neben dem Kursrepo. Er läuft in Git Bash und im Terminal von macOS und Linux.

```bash
cp -r exercises/01-javascript/modules/de ../modules
```

In der PowerShell von Windows heisst der Befehl `Copy-Item`.

```powershell
Copy-Item -Recurse exercises\01-javascript\modules\de ..\modules
```

Danach wechselst du in die Kopie und installierst dort die Pakete. Für die anderen Kapitel ersetzt du den Namen der Kopie durch einen eigenen und den Pfad durch den Ordner, den das Kapitel nennt.

```bash
cd ../modules
npm install
npm test
```

Für jede Stufe gibt es im Ordner `tests` eine eigene Datei, `level-1.test.js` für den Einstieg, `level-2.test.js` für die Vertiefung und `level-3.test.js` für die Knobelei. `npm test` führt alle aus und zeigt für jeden Test ein Häkchen oder ein Kreuz. Bei einem Kreuz steht darunter, was erwartet wurde und was herauskam.

Willst du nur eine Stufe prüfen, gibst du die Datei an, zum Beispiel `npx vitest run tests/level-1.test.js`. Mit `npx vitest` laufen die Tests bei jeder gespeicherten Änderung von selbst neu.

## Typische Fehler

| Fehler | Was hilft |
|---|---|
| Das Terminal kennt `node` nach der Installation nicht. | Das Terminal schliessen und neu öffnen, damit es den neuen Pfad kennt. |
| `npm install` bricht mit einem Fehler zum Netzwerk ab. | Ein anderes Netz versuchen, etwa den Hotspot des Handys. `npm config get proxy` zeigt, ob npm über einen Proxy-Server ins Internet geht, wie ihn manche Firmennetze verlangen. |
| PowerShell meldet, dass `npm.ps1` nicht geladen werden kann, weil Skripte deaktiviert sind. | `npm.cmd` statt `npm` eintippen oder die Eingabeaufforderung oder Git Bash verwenden. Dort laufen die Befehle gleich. |
| Die App läuft unter Port 5174 statt 5173. | Ein anderes Projekt belegt den Port noch und Vite hat den nächsten freien genommen. Das alte Projekt im anderen Terminal mit Ctrl+C beenden. |
| Ein KI-Assistent empfiehlt die Vue CLI mit `vue create`. | Die Vue CLI wird nicht mehr weiterentwickelt. Neue Projekte entstehen mit `npm create vue@latest`, wie in Teil 3. |

## Aufgaben

::::exercise[Einstieg]
Installiere das Setup-Projekt und führe die Tests aus, bis beide grün sind. Notiere dir die Versionen von Node.js und npm.

:::solution[Lösung]
`node --version` gibt eine Version aus, die mit `v` beginnt. Ab Node.js 26 passt jede Version, mit Node.js 24 muss es mindestens `v24.12.0` sein und mit Node.js 22 mindestens `v22.18.0`. `npm --version` gibt die Version von npm aus. `npm test` zeigt zwei grüne Tests. Schlägt der Test zur Version fehl, installierst du die aktuelle LTS-Version.
:::
::::

::::exercise[Vertiefung]
Starte das Projekt mit `npm run dev` und ändere in `src/App.vue` den Text «Alles bereit». Beobachte den Browser, während du speicherst.

:::solution[Lösung]
Der Browser zeigt den neuen Text, ohne dass du die Seite neu lädst. Vite tauscht beim Speichern nur das geänderte Modul aus, das heisst Hot Module Replacement. Mehr dazu kommt in Teil 2.
:::
::::

::::exercise[Knobelei]
Ändere in `src/App.vue` den Namen «Lorraine Commons» und führe `npm test` aus. Lies die Meldung des fehlgeschlagenen Tests und finde heraus, was der Test erwartet hat.

:::solution[Lösung]
Der Test «zeigt die Startseite» schlägt fehl. Die Meldung zeigt den Text, den die App jetzt anzeigt. Sie nennt auch den Teil, der darin fehlt, nämlich «Lorraine Commons». So liest du künftig jede fehlgeschlagene Aufgabe. Danach stellst du den Namen wieder her.
:::
::::

## Selbstcheck

::::selfcheck
1. Wozu brauchst du Node.js, obwohl die App am Ende im Browser läuft?
2. Was macht `npm install` und wohin kommen die Pakete?
3. In welchem Bereich der DevTools siehst du Fehlermeldungen von JavaScript?
4. Wie prüfst du nur die Aufgabe «Einstieg» eines Übungsprojekts?

:::solution[Antworten]
1. Die Werkzeuge der Entwicklung laufen mit Node.js, etwa Vite, die Tests und npm. Im Browser läuft später nur das Ergebnis.
2. `npm install` lädt die Pakete, die in `package.json` stehen, in den Ordner `node_modules` des Projekts.
3. In der Konsole.
4. Mit `npx vitest run tests/level-1.test.js`.
:::
::::

:::assignment
«Der Laptop läuft? Dann möchte ich noch wissen, wie du mit KI-Assistenten arbeitest», schreibt Martina Hostettler. Das [nächste Kapitel](../tools-and-ai/) zeigt alle Werkzeuge des Kurses und wie du KI einsetzt, ohne dir das Lernen abnehmen zu lassen.
:::
