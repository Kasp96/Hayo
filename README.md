# Hayo

**Match. Meet. Repeat.**

Hayo is a mobile-first web app for finding people to train with. You create a profile, pick the sports you play and your level, discover other athletes by swiping through profiles, chat in real time, and publish your availability so others can see when you are free to train.

This repository contains the **frontend** (React + TypeScript). The backend API is a separate service and is not included here (see [Backend requirements](#backend-requirements)).

## Features

- **Onboarding** – email/password or social (OAuth2) sign-in, email verification, password reset, and a step-by-step profile setup (personal info, location, photos, sports).
- **Discover** – swipeable profile cards with a *Popular* tab and a *Search* tab filtered by age, distance, gender and sports. Send a chat invitation or open a full profile from a card.
- **Chats** – real-time messaging over SignalR with text, emoji, images and voice messages, typing indicator and read receipts.
- **Calendar** – publish availability as weekly or one-time slots, set session length and minimum notice, pause a calendar, review bookings per slot, and browse another user's availability from their profile.
- **Trophies** – keep a gallery of achievements per sport, with photos.
- **Profile** – edit photos (up to 6), bio, languages, location and sport tags with skill level (Beginner / Intermediate / Advanced); privacy and distance settings.
- **Notifications** – live updates through server-sent events.
- **Premium subscriptions** – plan comparison and card payment through the PayU secure form (sandbox).

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript 5, Vite 7 |
| Routing | React Router 7 |
| Server state | TanStack Query 5 |
| Client state | Zustand 5 |
| Forms & validation | React Hook Form 7, Zod 4 |
| Real-time | `@microsoft/signalr` (chat), Server-Sent Events (notifications) |
| UI | CSS Modules, Framer Motion, FullCalendar 7, Keen Slider, Font Awesome, react-hot-toast, Day.js |
| Testing | Jest 30, ts-jest, Testing Library, jsdom |

## Getting started

### Prerequisites

- Node.js **20.19 or newer** (required by Vite 7) and npm
- A running Hayo backend (see below)

### Install and run

```bash
git clone https://github.com/Kasp96/Hayo.git
cd Hayo/WEB.Planner
npm install
npm run dev
```

The app starts on <http://localhost:5173>.

### Backend requirements

The frontend talks to a separate .NET API and expects these services to be available locally:

| Service | Default address | Used for |
| --- | --- | --- |
| REST API | `https://localhost:7178` | all data endpoints and authentication |
| SignalR hub | `https://localhost:7178/hubs/chat` | real-time chat |
| Notifications stream | `https://localhost:7178/notifications/stream` | server-sent events |
| S3-compatible storage (e.g. MinIO) | `localhost:9000` | profile photos, trophy photos, chat images and voice messages |
| PayU sandbox | `secure.snd.payu.com` (loaded in `index.html`) | card tokenization for subscriptions |

Local notes:

- The API uses the ASP.NET dev certificate. Trust it once (`dotnet dev-certs https --trust`) and open `https://localhost:7178` in the browser so the app can reach it.
- Presigned storage URLs are rewritten from `https://` to `http://` (`src/utils/convertHttpsToHttp.ts`) because local MinIO runs without TLS.

### Configuration

The backend address is currently hardcoded. If your API runs somewhere else, change it in these three places:

- `src/constants/api.ts` – `BACK_END_URL`
- `src/components/main/MainChats/useMainChatsLogic.ts` – SignalR hub URL
- `src/components/main/MainSingleChat/useSingleChatSocket.ts` – SignalR hub URL

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` (Vite does not type-check) |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the Jest test suite |
| `npx tsc --noEmit` | Full TypeScript type check |

## Project structure

```
WEB.Planner/
├── src/
│   ├── api/           # fetch wrappers for every backend endpoint
│   ├── queries/       # TanStack Query option factories
│   ├── store/         # Zustand stores (auth, profile setup, filters, ...)
│   ├── hooks/         # app-wide hooks (token refresh, SSE notifications)
│   ├── components/
│   │   ├── main/      # feature sections: Discover, Chats, Calendar, Trophies,
│   │   │              #   Profile, EditProfile, AppSettings, Subscriptions
│   │   ├── auth/      # sign-in / sign-up form pieces
│   │   ├── profileSetup/   # onboarding steps
│   │   ├── payments/  # PayU secure form
│   │   ├── tagsPicker/     # sports tags picker
│   │   └── ui/        # shared UI components
│   ├── views/         # route-level screens (auth, main menu, profile setup)
│   ├── layouts/       # layout wrappers
│   ├── constants/     # endpoints, steps, option lists
│   ├── types/         # shared TypeScript types
│   └── utils/         # pure helpers (formatting, error handling, ...)
├── jest.config.cjs
└── vite.config.ts
```

## Architecture notes

- **Logic lives in hooks, rendering in components.** Most features follow the same split: a `use<Feature>Logic` hook owns state, queries and mutations, and the component tree stays presentational.
- **Server state vs client state.** Data from the API goes through TanStack Query (with `queryOptions` factories and invalidation after mutations); local, cross-component state lives in Zustand stores.
- **Forms** use React Hook Form with Zod schemas, including cross-field rules (for example, a calendar session cannot be longer than its availability window).
- **Styling** uses CSS Modules with shared design tokens in `src/styles/theme.css`.

## Status and limitations

- The backend is not part of this repository, so the app cannot be used end-to-end without it.
- The backend URL is hardcoded (see [Configuration](#configuration)); there is no `.env` support yet.
- Some settings screens are UI-only placeholders: notification preferences, contact and policy links, travel mode, account deletion, and the *Report* action on discover cards.
- No deployment configuration is included.
