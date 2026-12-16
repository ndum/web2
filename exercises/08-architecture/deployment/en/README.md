# Exercises on build and deployment

The exercises are in the course, in the chapter on build and deployment. This is how you start the project and the tests:

```bash
npm install
npm run dev
npm test
```

The tests of the first two levels build the project with Vite into a temporary folder, which takes a few seconds. The workflow in `.github/workflows/deploy.yml` only runs once the project lives in a repository of its own on GitHub. The tests of the challenge only read its file.
