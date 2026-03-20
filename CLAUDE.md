# WARMAP LIVE — Project Context

## What this is
A real-time global conflict/war news intelligence platform inspired by liveuamap.com.
Shows live war news as colored map pins on an interactive Leaflet map, with a
scrollable sidebar news feed that auto-refreshes every 20 seconds via the Anthropic
Claude API with web search.

## Tech Stack
- **Frontend**: React 18 + Vite, react-leaflet (OpenStreetMap tiles)
- **Backend**: Node.js + Express proxy (`server/`) — holds the API key securely
- **AI**: claude-sonnet-4-6 with `web_search_20250305` tool
- **Styling**: Plain CSS with dark military theme (CSS variables in `src/App.css`)

## Project Structure
```
warmap-live/
├── index.html
├── vite.config.js          # Proxies /api → localhost:3001
├── package.json            # Frontend deps
├── src/
│   ├── main.jsx
│   ├── App.jsx             # Root layout: TopBar + Sidebar + Map + Ticker
│   ├── App.css             # All styles
│   ├── constants/
│   │   ├── regions.js      # 8 conflict regions with center coords and queries
│   │   └── colors.js       # TYPE_COLOR, TYPE_BG, FILTERS, FILTER_LABELS
│   ├── utils/
│   │   └── parseJson.js    # 3-strategy JSON parser for Claude responses
│   ├── hooks/
│   │   └── useWarNews.js   # All state: fetch, countdown, filter, select, fly
│   └── components/
│       ├── TopBar.jsx      # 44px header with region tabs and LIVE/countdown
│       ├── Sidebar.jsx     # 320px left panel with filters, search, feed
│       ├── FeedItem.jsx    # Individual news card in the feed
│       ├── WarMap.jsx      # Full-screen Leaflet map with colored circle markers
│       ├── Ticker.jsx      # Bottom 26px red scrolling headline bar
│       └── ErrorBanner.jsx # Floating error overlay on the map
└── server/
    ├── package.json        # Backend deps (express, cors, dotenv, node-fetch)
    └── index.js            # Express proxy: POST /api/claude → Anthropic API
```

## How to Run

### 1. Add your API key
Copy `.env.example` to `.env` and fill in your Anthropic API key:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```
Get it from: https://console.anthropic.com

### 2. Install dependencies
```bash
npm install                   # Frontend deps
cd server && npm install      # Backend deps
```

### 3. Start both servers
Terminal 1 (backend):
```bash
cd server && npm start
```
Terminal 2 (frontend):
```bash
npm run dev
```

Then open: http://localhost:5173

## Key Design Decisions

### Security
- The Anthropic API key NEVER appears in browser/frontend code
- All Claude API calls go through the Express proxy at `/api/claude`
- `.env` is git-ignored

### API Call
- Model: `claude-sonnet-4-6`
- Tool: `web_search_20250305` (requires `anthropic-beta: web-search-2025-03-05` header)
- Returns 8-10 war events as a JSON array per region fetch

### Auto-refresh
- 20-second countdown in topbar
- New events appear in a "SHOW ↑" banner (not instantly replacing feed)
- Keeps up to 40 events total in memory

### Bidirectional map↔feed sync
- Clicking a feed item flies the map to that event's coordinates
- Clicking a map pin selects it in the feed and scrolls to it

## Event Types & Colors
| Type | Color | Hex |
|------|-------|-----|
| airstrike | orange | #d4700a |
| explosion | yellow | #c49520 |
| military | blue | #2d7fd4 |
| political | green | #2d9455 |
| casualties | red | #e03030 |
| other | gray | #607080 |
