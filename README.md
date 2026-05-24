# LexForge frontend

Vue 3 + Vite + TypeScript port of the static UI mocks in `../UI/`.

Routes:
- `/` — landing page (NorthCorp Labs). Projects grid is loaded from `public/data.json`.
- `/projects/lexforge` — LexForge project page. Wired to the FastAPI backend.

## Setup

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

The dev server proxies `/api/*` → `http://localhost:8000/*` (your FastAPI backend),
so the frontend just calls `/api/document/query/stream`, `/api/analysis/business_model/q_gen`,
etc. To change the target, edit `vite.config.ts` or set `VITE_API_URL` in a `.env.local`.

## Environments

Three modes are supported via Vite's `--mode` flag, each with a matching env file:

| Mode | File | `VITE_API_URL` |
| --- | --- | --- |
| `development` | `.env.development` | `/api` (proxied to `localhost:8000`) |
| `staging` | `.env.staging` | `https://api.ncorplabs.com` |
| `production` | `.env.production` | `https://api.ncorplabs.com` |

Build scripts:

```bash
npm run build           # production
npm run build:staging   # staging
npm run build:dev       # development
```

In code, branch on environment via `src/config.ts`:

```ts
import { APP_ENV, API_URL, isStaging } from './config'
```

## Docker

Build (production by default):

```bash
docker build -t lexforge-frontend .
docker run -p 8080:80 lexforge-frontend
```

Override the API URL or build mode at build time:

```bash
docker build --build-arg VITE_API_URL=https://api.ncorplabs.com .
docker build --build-arg BUILD_MODE=staging --build-arg VITE_API_URL=https://api.ncorplabs.com .
```

Note: Vite inlines env vars at build time, so the URL is baked into the bundle —
you must rebuild the image to change it.

## Backend

Make sure the FastAPI app is running first:

```bash
cd ..
uvicorn app.api.main:app --reload --host 0.0.0.0 --port 8000
```

## Data

- `public/data.json` — projects list + LexForge static metadata (RAGAS metrics,
  fallback risk items, suggested questions). Edit this to change the visible content.
- The LexForge `documentId` in `data.json` must match a document already processed
  through the ingestion pipeline (so `output/{documentId}/processed/structured.json`
  and Qdrant chunks exist). Otherwise chat / risk endpoints return 404.

## What's wired to the backend

| UI element | Endpoint |
| --- | --- |
| Chat (token-by-token streaming + `thinking…` blinker) | `POST /document/query/stream` |
| Risk Analysis pane (questions + paths + retrieved citations) | `POST /analysis/business_model/q_gen` |
| Everything else (header, metrics, PDF mock, summary numbers) | static, from `data.json` |
# lexforge-frontend
