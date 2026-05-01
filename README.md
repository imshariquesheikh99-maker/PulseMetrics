# PulseMetrics — Real-Time Crypto Market Dashboard

A high-performance, responsive React web application that serves as a real-time cryptocurrency price tracker. Built with Vite, React 18, and Tailwind CSS v4, powered by the CoinGecko API.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app runs at `http://localhost:5173` by default.

## 📸 Features

### Core
- **Top 50 Cryptocurrencies** — Fetched from CoinGecko, sorted by market cap
- **Live Metrics** — Name, symbol, logo, current price (USD), 24h/7d price changes, market cap, volume
- **Color-coded Changes** — Green (▲) for profit, Red (▼) for loss with tinted badge backgrounds
- **Client-side Search** — Filter by name or symbol in real-time with debounced input (300ms)
- **Sortable Columns** — Click any column header to sort ascending/descending
- **Sparkline Charts** — Inline 7-day price history using Recharts

### Bonus
- **Dark/Light Mode** — Toggle with sun/moon button; persists to `localStorage`
- **Auto-Polling** — Data refreshes every 60 seconds with a pulsing "Live" indicator
- **Detail Drawer** — Click any asset to open a slide-in panel with deep metrics
- **Skeleton Loaders** — Animated shimmer placeholders during loading
- **Error Resilience** — Rate-limit detection with automatic fallback to demo data
- **Responsive Design** — Full table (desktop) → cards (mobile)

## 🏗️ Architecture

```
src/
├── components/          # UI components (all memoized)
│   ├── Header.jsx       # Logo, theme toggle, live indicator
│   ├── SearchBar.jsx    # Filter input with clear button
│   ├── StatsBar.jsx     # Global market stat cards
│   ├── CryptoTable.jsx  # Sortable table + mobile card grid
│   ├── CryptoRow.jsx    # Desktop table row (React.memo)
│   ├── CryptoCard.jsx   # Mobile card (React.memo)
│   ├── DetailDrawer.jsx # Slide-in deep metrics panel
│   ├── Sparkline.jsx    # Mini area chart
│   ├── SkeletonLoader.jsx # Loading placeholders
│   └── ErrorState.jsx   # Error display with retry
├── context/
│   └── ThemeContext.jsx  # Dark/light mode + localStorage
├── hooks/
│   ├── useCryptoData.js  # Data fetching, polling, caching
│   └── useDebounce.js    # Debounced search
├── utils/
│   ├── api.js            # CoinGecko API helpers + retry
│   ├── formatters.js     # Currency, number, % formatters
│   └── mockData.js       # Fallback data for rate limits
├── App.jsx               # Root composition
├── main.jsx              # Entry point with ThemeProvider
└── index.css             # Tailwind + custom animations
```

## 🧠 Technical Decisions

### Why Vite?
Vite provides near-instant HMR and modern ESM-first build pipeline. Significantly faster than CRA for development.

### Why Tailwind CSS v4?
The `class` strategy for dark mode allows JavaScript-controlled toggling with `localStorage` persistence. Custom theme tokens in `@theme` provide a consistent design system.

### State Management
Pure React — `useState`, `useEffect`, `useCallback`, `useMemo`, and Context API. No external state library needed for this scope. The `useCryptoData` custom hook encapsulates all data-fetching logic cleanly.

### Performance Optimizations
- **`React.memo`** on `CryptoRow` and `CryptoCard` — prevents unnecessary re-renders
- **`useMemo`** for filtering and sorting
- **`useCallback`** for event handlers passed to memoized children
- **Debounced search** (300ms) prevents excessive filtering during typing
- **Lazy detail fetching** — DetailDrawer only fetches deep metrics when opened

### API Resilience
CoinGecko's free API has strict rate limits (~10-30 req/min). The app handles this:
1. Retry logic with exponential backoff
2. Graceful fallback to realistic mock data
3. Demo banner when mock data is active
4. Auto-recovery on next successful poll
5. API key support in `src/utils/api.js` for higher limits

### Responsive Strategy
| Viewport | Layout |
|----------|--------|
| `≥1024px` (xl) | Full table with all columns + sparklines |
| `768-1023px` (md-lg) | Condensed table (fewer columns) |
| `<768px` | Card grid layout |

## 🎨 Design System

- **Font**: Inter (Google Fonts)
- **Dark mode**: Rich navy (`#06060e`) with glassmorphic card surfaces
- **Light mode**: Clean white/gray with subtle shadows
- **Accents**: Purple-to-cyan gradient (`#6c5ce7` → `#00cec9`)
- **Positive**: Teal-green (`#00d4aa`) · **Negative**: Coral-red (`#ff4757`)
- **Animations**: Theme transitions, row hover, drawer slide, skeleton shimmer, price flash

## 📡 API

**Base URL**: `https://api.coingecko.com/api/v3`

| Endpoint | Purpose |
|----------|---------|
| `/coins/markets` | Top coins by market cap with sparklines |
| `/global` | Total market cap, volume, BTC dominance |
| `/coins/{id}` | Deep metrics for detail drawer |

**API Key** (optional): Get a free key at [coingecko.com/api/pricing](https://www.coingecko.com/en/api/pricing), then set it in `src/utils/api.js`.

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18 | UI library |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | 4 | Utility-first styling |
| Recharts | 2 | Charts |
| Lucide React | latest | Icons |
