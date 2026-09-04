# Fennel & Love — Prompt to Game

A prompt-to-game ecosystem where Fennel (Lisp→Lua) meets Löve2D. Write a prompt, grow a playable game.

## Tech Stack

- **Nuxt 3** — Vue.js framework with SSR/SSG
- **Tailwind CSS** — utility-first styling
- **TypeScript** — strict mode enabled

## Prerequisites

- **Node.js** >= 20.0.0
- **npm** (comes with Node.js)

## Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd fennel-love-prompt-to-game-web-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

## Available Scripts

| Command            | Description                                |
| ------------------ | ------------------------------------------ |
| `npm run dev`      | Start dev server with hot module reload    |
| `npm run build`    | Build for production                       |
| `npm run preview`  | Preview the production build locally       |
| `npm run generate` | Static site generation (SSG)               |
| `npm run typecheck`| Run TypeScript type checking               |
| `npm run lint`     | Run ESLint                                 |
| `npm run deploy`   | Build and deploy to Vercel (production)    |

## Project Structure

```
├── app.vue              # Root component
├── components/          # Vue components (SiteNav, GameCard, PlayableGame, etc.)
├── composables/         # Vue composables (useCatalog, useGameGenerator)
├── data/                # Static data (games catalog)
├── pages/               # File-based routing (index, create)
├── plugins/             # Nuxt plugins (design system)
├── assets/              # Static assets
├── nuxt.config.ts       # Nuxt configuration
├── tailwind.config.ts   # Tailwind configuration
└── package.json         # Dependencies & scripts
```

## Deployment

The app is configured for deployment on Vercel with static pre-rendered routes (`/`, `/store`, `/create`).

```bash
npm run deploy
```

## License

Private
