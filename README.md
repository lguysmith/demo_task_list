# Demo Task List

A full-stack task list demo with:

- **API**: Node.js + Express
- **Web**: React + Vite
- **Testing**:
  - API integration tests with Jest + Supertest
  - Web unit/integration tests with Vitest + Testing Library + MSW

## Project structure

```text
.
├── api/    # Express API for task CRUD
└── web/    # React frontend
```

## Prerequisites

- Node.js 18+ (Node.js 20+ recommended)
- npm

## Quick start

Install dependencies for both projects:

```bash
cd api && npm install
cd ../web && npm install
```

Run both apps in separate terminals:

### Terminal 1 (API)

```bash
cd api
node src/server.js
```

API runs at: `http://localhost:3000`

### Terminal 2 (Web)

```bash
cd web
npm run dev
```

Web runs at: `http://localhost:5173`

> Vite proxies `/tasks` requests to `http://localhost:3000`, so run API and Web together in development.

## Available scripts

### API (`api/package.json`)

No start script is currently defined. Use:

```bash
node src/server.js
```

For tests:

```bash
npx jest
```

### Web (`web/package.json`)

```bash
npm run dev       # start Vite dev server
npm run build     # production build
npm run preview   # preview production build
npm run lint      # run ESLint
npm run test      # run Vitest
npm run test:ui   # run Vitest UI
```

## API endpoints

Base URL: `http://localhost:3000`

- `GET /tasks` — list tasks
- `POST /tasks` — create task
- `PATCH /tasks/:id` — update task fields (`text`, `done`)
- `DELETE /tasks/:id` — delete task

### Example payloads

Create:

```json
{ "text": "Buy milk" }
```

Update:

```json
{ "done": true }
```

## Running tests

### API integration tests

```bash
cd api
npx jest
```

### Web tests

```bash
cd web
npm run test
```

## Notes

- The API currently uses in-memory storage (`api/src/db.js`), so data resets when the server restarts.
- This project is suited for learning/demo use rather than persistent production use.
