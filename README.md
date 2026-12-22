# Star Wars Databank

React app to explore Star Wars characters, planets and vehicles, and keep a list of favourites. The interface is in Spanish.

[![CI](https://github.com/SashaGIT2904/BlogStarWars/actions/workflows/ci.yml/badge.svg)](https://github.com/SashaGIT2904/BlogStarWars/actions/workflows/ci.yml)

![Home page with a grid of character cards](docs/home.png)

**Built with:** React 18, React Router, React Bootstrap, Vite, Vitest and React Testing Library. Data comes from [swapi.tech](https://www.swapi.tech).

## Features

- Lists of characters, planets and vehicles, each with a detail page.
- Favourites that are still there after reloading.
- Clear loading, error and not-found states, with a retry button.
- Images with fallbacks: local file, remote file, then placeholder.

## Run it locally

You need Node.js 20 or later. No environment variables are required.

```bash
git clone https://github.com/SashaGIT2904/BlogStarWars.git
cd BlogStarWars
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
| :-- | :-- |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Creates the production build |

## Structure

```text
src/
  api/          the only code that knows the shape of SWAPI responses
  context/      favourites: reducer, persistence and hook
  components/   cards, lists, images and messages
  pages/        home, detail, favourites and not found
  test/         reducer and user flow tests
```

## Design decisions

- **Context with a reducer instead of Redux.** The only shared state is one list, so a library would add more code than it saves.
- **A favourite is identified by type and id together.** In SWAPI, character 1 and planet 1 are different things.
- **Saved data is checked when it loads.** If `localStorage` is blocked or damaged, the app starts with no favourites instead of crashing.
- **Requests are cancelled when you leave a page.** A slow response cannot replace the content of the next one.

## Known limits

Each list shows only the first page of results from the API. There is no search yet.

---

Started from the [4Geeks Academy React template](https://github.com/4GeeksAcademy/react-hello-webapp). Star Wars and its images belong to Lucasfilm; this is a non-commercial learning project.
