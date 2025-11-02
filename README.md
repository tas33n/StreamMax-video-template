# Video Streaming App (React + TypeScript + Vite + Tailwind)

A lightweight movie/video browsing template built with React, TypeScript, Vite and Tailwind CSS. It demonstrates local JSON-backed data, simple search/filters, movie detail modals, and a video/trailer player. The project includes optional TMDB integration if you provide an API key.

## Quick features

- Browse movies and videos (uses local JSON in `public/data/` by default)
- Search suggestions and category filters
- Movie detail modal and trailer player
- Responsive layout using Tailwind CSS
- Components split under `src/components/` for easy customization

## Project structure (high level)

- `src/` — application source
  - `components/` — UI pieces (MovieGrid, MovieCard, VideoPlayer, Navigation, etc.)
  - `services/` — API helpers (e.g. `tmdbService.ts`)
  - `config/tmdb.ts` — TMDB-related config
  - `hooks/` — small React hooks used by UI
- `public/data/` — local JSON datasets used by the demo (`movies.json`, `videos.json`, ...)

## Requirements

- Node.js (recommended v18+)
- pnpm (project uses pnpm lockfile; npm/yarn may also work but pnpm is preferred)

## Setup & run (development)

Open a terminal (PowerShell on Windows):

```powershell
pnpm install
pnpm dev
```

This starts Vite's dev server (hot reload). Open the URL shown in the terminal (usually http://localhost:5173).

## Build & preview

```powershell
pnpm build
pnpm preview
```

## Local data

The app ships with local JSON files in `public/data/` used for demo browsing. You can edit those files to change the content shown in the UI:

- `public/data/movies.json` — main movies dataset
- `public/data/videos.json` — video entries

If you enable TMDB features (API-based searching / fetching), the code expects an environment variable named `VITE_TMDB_API_KEY` (see `src/config/tmdb.ts` and `src/services/tmdbService.ts`). Create a `.env` or `.env.local` file in the project root with:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

Restart the dev server after setting the env value.

## Where to look in code

- `src/components/` — main UI components (MovieGrid, MovieCard, VideoPlayer, TrailerPlayer, MovieDetailModal)
- `src/services/tmdbService.ts` — API helper for TMDB calls
- `src/config/tmdb.ts` — central place for TMDB-related config
- `src/lib/utils.ts` — utility helpers

## Notes & next steps

- To connect a real backend or CMS, swap the local `public/data` reads with fetch calls in the services layer.
- Add your TMDB API key to enable dynamic searches and full movie metadata.
- Tests are not included — consider adding simple unit tests for critical components.

## License

This project is provided as-is for demo and learning purposes.

---
