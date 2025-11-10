# Course Manager — Interview Challenge (TypeScript Monorepo)

**Stack**: React + Vite (TypeScript) frontend, Express + Prisma (TypeScript) backend, PostgreSQL.

## Goal

Candidates should implement or extend this mini full-stack app to allow users to view courses and enroll in them. This template includes a working baseline implementation: API endpoints, Prisma schema, seed script, and a minimal React client.

## What I included

- Monorepo using pnpm workspaces (`client/` and `server/`) — recommended to run with pnpm.
- Prisma schema and seed script that creates two users (Alice, Bob) and three courses.
- Express REST API for courses and enrollments.
- React + Vite + TailwindCSS frontend with pages for listing courses and viewing the current user enrollments.

## Setup (local)

Prereqs: Node.js (v18+), pnpm, Docker or PostgreSQL running locally.

1. Clone repo, checkout to the specific branch if applicable, and `cd course-manager-challenge`
2. Copy `.env.example` to `server/.env` and adjust `DATABASE_URL` if necessary.
3. From repo root: `pnpm install`
4. Install [Docker](https://www.docker.com/products/docker-desktop) if necessary then start the PostgreSQL container:

```bash
docker compose up
```

5. Generate Prisma client & migrate DB:

```bash
cd server
pnpm prisma:generate
pnpm prisma:migrate
pnpm seed
```

6. Start servers from repo root:

```bash
pnpm dev
```

- Backend will run on `http://localhost:4000`
- Frontend will run on `http://localhost:5173`

## Candidate instructions (60 minutes after setup)

Build or extend the app to satisfy the following:

1. Ensure the existing endpoints work and are well-structured.
2. Implement server-side validation and improve error messages where necessary.
3. Update frontend to show a clear success/failure flow when enrolling.
4. (Optional) Add a minimal auth flow (bonus): simple login that switches current user.

### Rules:

- AI assistance must be disabled.
- Must share the full screen.
- Browsing the web for documentation or help is allowed.
- Installing any other dependency is allowed.
