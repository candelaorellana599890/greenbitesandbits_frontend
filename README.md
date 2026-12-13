# GreenBites and Bits – Frontend

Team 03: Candela Orellana, Luisa Scharfschwerdt

## Deutsch

### Projektbeschreibung
GreenBites and Bits ist eine Web-Plattform, auf der Studierende schnelle und gesunde Rezepte teilen können.
Dieses Repository enthält das Frontend, gebaut mit Vue.js und Vite.

### Milestone 2 (M2)
- Vue.js-App
- Eigene Komponente `RecipeList` (`src/components/RecipeList.vue`), die eine Liste von Beispiel-Rezepten mit `v-for` rendert

### Projekt starten
```sh
npm install
npm run dev
```
Danach im Browser `http://localhost:5173` öffnen.

### Tests & CI
- Tests mit Vitest und Vue Test Utils: `src/components/__tests__/RecipeList.spec.ts`
- Tests lokal ausführen: `npm test`
- GitHub Actions (`.github/workflows/frontend-tests.yml`) führt die Tests bei jedem Push und Pull Request auf `main` automatisch aus.

## English

### Project Description
GreenBites and Bits is a web platform where students can share quick and healthy recipes.
This repository contains the frontend, built with Vue.js and Vite.

### Milestone 2 (M2)
- Vue.js app
- Custom component `RecipeList` (`src/components/RecipeList.vue`) that renders a list of example recipes with `v-for`

### Run the project
```sh
npm install
npm run dev
```
Then open `http://localhost:5173` in the browser.

### Tests & CI
- Tests with Vitest and Vue Test Utils: `src/components/__tests__/RecipeList.spec.ts`
- Run tests locally: `npm test`
- GitHub Actions (`.github/workflows/frontend-tests.yml`) runs the tests automatically on every push and pull request to `main`.
