# Smart Campus Room Availability Checker (Week 13)

A small React + TypeScript page (Vite) that checks whether the fictional Room A-101 is free for a
requested start time and duration. The rules live in `src/contract/` (validation.ts, rules.ts,
data.ts); the page is `src/contract/AvailabilityChecker.tsx`. Fictional data only; a check never
changes the bookings B1 (10:00-11:00) and B2 (14:00-15:00).

## Setup

Requirements: Node.js 18 or newer and npm.

```bash
cd week-13/app
npm install
```

## Run the tests

```bash
cd week-13/app
npm test            # runs: vitest run
```

## Run the page

```bash
npm run dev         # then open the address Vite prints, e.g. http://localhost:5173
```

## Other commands

```bash
npm run typecheck   # TypeScript check
npm run build       # production build into dist/ (ignored by git)
```
