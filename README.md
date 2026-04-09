## Next AI Suite

Next.js + Tailwind demo with:

- Chatbot
- AI Search (Wikipedia + AI summary)
- AI Recommendation (TVMaze catalog + AI ranking)
- AI Text Generator

All integrations use **free/public APIs** (no API keys required).

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Routes

- `/chatbot`
- `/ai-search`
- `/recommend`
- `/text-generator`

## APIs used (free)

- DevToolBox AI: `https://devtoolbox-api.devtoolbox-api.workers.dev/`
- Wikipedia Opensearch: `https://en.wikipedia.org/w/api.php?action=opensearch...`
- TVMaze: `https://api.tvmaze.com/`

## Notes

API calls are made from Next.js **server routes** under `src/app/api/*` to avoid browser CORS issues.
