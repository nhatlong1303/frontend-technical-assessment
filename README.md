# User Dashboard

A frontend technical assessment project — a simple **User Dashboard** built with Next.js and React.

## Features

- **User List** — displays Name, Email, and Company fetched from JSONPlaceholder API
- **Search** — real-time search across name with 300ms debounce
- **User Detail** — click any user to open a modal with full information
- **Pagination** — desktop view with page-based navigation
- **Load More** — mobile view with progressive card list
- **Loading & Error States** — skeleton placeholders while fetching, graceful error display
- **Data Caching** — in-memory cache with 5 minute stale time, no redundant refetches
- **AbortController** — in-flight requests cancelled on component unmount

## Tech Stack

- [Next.js 16](https://nextjs.org) — App Router
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com) — mock API

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
├── components/           # Shared UI components (InputSearch, Pagination)
├── features/
│   └── dashboard/        # Dashboard feature (UserContainer, UserTable, UserList, UserModal)
├── hooks/                # Custom hooks (useFetchAPI, useDebounce)
├── lib/                  # Utilities (cache)
├── services/             # API layer (userService)
└── types/                # TypeScript types
```

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **yarn** (or npm / pnpm)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd preview-frontent-technical

# Install dependencies
yarn install
```

### Running locally

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

```bash
yarn build      # Production build
yarn start      # Start production server
yarn lint       # Run ESLint
yarn test       # Run unit tests
```

## API

Data is fetched from the public [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) API — no authentication or `.env` setup required.
