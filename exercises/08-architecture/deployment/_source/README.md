# [%Aufgaben zu «Build und Deployment»|Exercises on build and deployment%]

[%Die Aufgaben stehen im Kurs im Kapitel «Build und Deployment». So startest du das Projekt und die Tests:|The exercises are in the course, in the chapter on build and deployment. This is how you start the project and the tests:%]

```bash
npm install
npm run dev
npm test
```

[%Die Tests der ersten beiden Stufen bauen das Projekt mit Vite in einen temporären Ordner, das dauert ein paar Sekunden. Der Workflow in `.github/workflows/deploy.yml` läuft erst, wenn das Projekt in einem eigenen Repository auf GitHub liegt. Die Tests der Knobelei lesen nur seine Datei.|The tests of the first two levels build the project with Vite into a temporary folder, which takes a few seconds. The workflow in `.github/workflows/deploy.yml` only runs once the project lives in a repository of its own on GitHub. The tests of the challenge only read its file.%]
