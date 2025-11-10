# Course Manager — Ready-to-clone Monorepo (TypeScript, Prisma, PostgreSQL, Express, React + Vite)

This repository is a **ready-to-run interview challenge** (mid-level) implementing the "Course Manager" described in the prompt. It uses **PostgreSQL via Prisma**, **Express REST API** in TypeScript, and a **React + Vite + TypeScript** frontend. Auth is left as an optional bonus in the README.

---

## File tree

```
course-manager-challenge/
├── README.md
├── .env.example
├── package.json            # workspace root (monorepo)
├── pnpm-workspace.yaml
├── client/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── pages/
│       │   ├── Courses.tsx
│       │   └── MyEnrollments.tsx
│       ├── components/
│       │   └── Header.tsx
│       └── api.ts
└── server/
    ├── package.json
    ├── tsconfig.json
    ├── prisma/
    │   ├── schema.prisma
    │   └── seed.ts
    └── src/
        ├── index.ts
        ├── app.ts
        ├── routes/
        │   ├── courses.ts
        │   └── enrollments.ts
        └── prismaClient.ts
```

---

> **Note:** The full contents of each file are included below. You can copy the repository into a folder named `course-manager-challenge` and run the setup instructions in the README.

---

## Root `package.json`

```json
{
  "name": "course-manager-challenge",
  "private": true,
  "version": "1.0.0",
  "workspaces": [
    "client",
    "server"
  ],
  "scripts": {
    "dev": "concurrently \"pnpm --filter server dev\" \"pnpm --filter client dev\"",
    "install-all": "pnpm install"
  },
  "devDependencies": {
    "concurrently": "^8.2.1",
    "pnpm": "^8.6.0"
  }
}
```

---

## `pnpm-workspace.yaml`

```yaml
packages:
  - 'client'
  - 'server'
```

---

## `.env.example` (place at repo root and copy to `.env` inside `server/`)

```
# Postgres connection
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/course_manager?schema=public"
PORT=4000
```

---

# Server

### `server/package.json`

```json
{
  "name": "cm-server",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc -p .",
    "start": "node dist/index.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev --name init",
    "seed": "ts-node --transpile-only prisma/seed.ts"
  },
  "dependencies": {
    "express": "^4.18.2",
    "prisma": "^5.6.0",
    "@prisma/client": "^5.6.0",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "ts-node": "^10.9.1",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.4.2"
  }
}
```

---

### `server/tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src", "prisma"]
}
```

---

### `server/prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id          Int          @id @default(autoincrement())
  name        String
  enrollments Enrollment[]
}

model Course {
  id          Int          @id @default(autoincrement())
  title       String
  description String?
  enrollments Enrollment[]
}

model Enrollment {
  id       Int   @id @default(autoincrement())
  userId   Int
  courseId Int

  user   User   @relation(fields: [userId], references: [id])
  course Course @relation(fields: [courseId], references: [id])

  @@unique([userId, courseId])
}
```

---

### `server/prisma/seed.ts`

```ts
import { PrismaClient } from '@prisma/client'
import dotenv from 'dotenv'
dotenv.config()

const prisma = new PrismaClient()

async function main() {
  await prisma.enrollment.deleteMany()
  await prisma.course.deleteMany()
  await prisma.user.deleteMany()

  const alice = await prisma.user.create({ data: { name: 'Alice' } })
  const bob = await prisma.user.create({ data: { name: 'Bob' } })

  const courses = await prisma.course.createMany({
    data: [
      { title: 'Math 101', description: 'Basic algebra and problem solving' },
      { title: 'History 202', description: 'Modern world history' },
      { title: 'Biology 303', description: 'Cell biology basics' }
    ]
  })

  console.log({ alice, bob, courses })
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
```

---

### `server/src/prismaClient.ts`

```ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default prisma
```

---

### `server/src/app.ts`

```ts
import express from 'express'
import cors from 'cors'
import coursesRouter from './routes/courses'
import enrollmentsRouter from './routes/enrollments'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/courses', coursesRouter)
app.use('/api/enroll', enrollmentsRouter)

app.get('/', (req, res) => res.json({ ok: true }))

export default app
```

---

### `server/src/index.ts`

```ts
import dotenv from 'dotenv'
dotenv.config()

import app from './app'

const port = process.env.PORT || 4000

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})
```

---

### `server/src/routes/courses.ts`

```ts
import { Router } from 'express'
import prisma from '../prismaClient'

const router = Router()

// GET /api/courses
router.get('/', async (req, res) => {
  try {
    const courses = await prisma.course.findMany()
    res.json(courses)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to fetch courses' })
  }
})

export default router
```

---

### `server/src/routes/enrollments.ts`

```ts
import { Router } from 'express'
import prisma from '../prismaClient'

const router = Router()

// POST /api/enroll  { userId, courseId }
router.post('/', async (req, res) => {
  const { userId, courseId } = req.body
  if (!userId || !courseId) return res.status(400).json({ error: 'userId and courseId required' })

  try {
    const enrollment = await prisma.enrollment.create({
      data: { userId: Number(userId), courseId: Number(courseId) }
    })
    res.status(201).json(enrollment)
  } catch (err: any) {
    console.error(err)
    if (err.code === 'P2002') {
      return res.status(409).json({ error: 'User already enrolled in this course' })
    }
    res.status(500).json({ error: 'Failed to enroll' })
  }
})

// GET /api/enroll/user/:id -> enrolled courses for a user
router.get('/user/:id', async (req, res) => {
  const userId = Number(req.params.id)
  try {
    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      include: { course: true }
    })
    res.json(enrollments)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to fetch enrollments' })
  }
})

export default router
```

---

# Client

### `client/package.json`

```json
{
  "name": "cm-client",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.14.1"
  },
  "devDependencies": {
    "@types/react": "^18.2.21",
    "@types/react-dom": "^18.2.7",
    "typescript": "^5.4.2",
    "vite": "^5.3.0",
    "@vitejs/plugin-react": "^4.0.0"
  }
}
```

---

### `client/tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "ESNext"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

---

### `client/vite.config.ts`

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})
```

---

### `client/src/api.ts`

```ts
const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:4000/api'

export async function fetchCourses() {
  const res = await fetch(`${API_BASE}/courses`)
  if (!res.ok) throw new Error('Failed to fetch courses')
  return res.json()
}

export async function enroll(userId: number, courseId: number) {
  const res = await fetch(`${API_BASE}/enroll`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, courseId })
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to enroll')
  }
  return res.json()
}

export async function fetchEnrollments(userId: number) {
  const res = await fetch(`${API_BASE}/enroll/user/${userId}`)
  if (!res.ok) throw new Error('Failed to fetch enrollments')
  return res.json()
}
```

---

### `client/src/main.tsx`

```tsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import App from './App'
import Courses from './pages/Courses'
import MyEnrollments from './pages/MyEnrollments'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
```

---

### `client/src/App.tsx`

```tsx
import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Courses from './pages/Courses'
import MyEnrollments from './pages/MyEnrollments'
import Header from './components/Header'

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
      <Header />
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/my-enrollments" element={<MyEnrollments />} />
      </Routes>
    </div>
  )
}
```

---

### `client/src/components/Header.tsx`

```tsx
import React from 'react'
import { Link } from 'react-router-dom'

// Simple header — toggling user is done via local state for this challenge
export default function Header() {
  const currentUserId = Number(localStorage.getItem('userId') ?? '1')

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
      <h1>Course Manager</h1>
      <nav>
        <Link to="/">Courses</Link> | <Link to="/my-enrollments">My Enrollments</Link>
      </nav>
      <div>
        <label style={{ marginRight: 8 }}>User:</label>
        <select
          value={currentUserId}
          onChange={(e) => localStorage.setItem('userId', e.target.value)}
        >
          <option value={1}>Alice (1)</option>
          <option value={2}>Bob (2)</option>
        </select>
      </div>
    </header>
  )
}
```

---

### `client/src/pages/Courses.tsx`

```tsx
import React, { useEffect, useState } from 'react'
import { fetchCourses, enroll } from '../api'

type Course = { id: number; title: string; description?: string }

export default function Courses() {
  const [courses, setCourses] = useState<Course[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    fetchCourses()
      .then((c) => setCourses(c))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false))
  }, [])

  const handleEnroll = async (courseId: number) => {
    setError(null)
    const userId = Number(localStorage.getItem('userId') ?? '1')
    try {
      await enroll(userId, courseId)
      alert('Enrolled successfully — check My Enrollments')
    } catch (e: any) {
      setError(e.message)
    }
  }

  if (loading) return <p>Loading courses...</p>
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>
  if (!courses) return null

  return (
    <div>
      <h2>Courses</h2>
      <ul>
        {courses.map((c) => (
          <li key={c.id} style={{ marginBottom: 12 }}>
            <strong>{c.title}</strong>
            <p>{c.description}</p>
            <button onClick={() => handleEnroll(c.id)}>Enroll</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
```

---

### `client/src/pages/MyEnrollments.tsx`

```tsx
import React, { useEffect, useState } from 'react'
import { fetchEnrollments } from '../api'

type Enrollment = { id: number; course: { id: number; title: string; description?: string } }

export default function MyEnrollments() {
  const [enrollments, setEnrollments] = useState<Enrollment[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    const userId = Number(localStorage.getItem('userId') ?? '1')
    try {
      const data = await fetchEnrollments(userId)
      setEnrollments(data)
    } catch (e: any) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  if (loading) return <p>Loading enrollments...</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>
  if (!enrollments) return null

  return (
    <div>
      <h2>My Enrollments</h2>
      {enrollments.length === 0 ? (
        <p>You have no enrollments yet.</p>
      ) : (
        <ul>
          {enrollments.map(e => (
            <li key={e.id}>{e.course.title} — {e.course.description}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

---

# README.md (Top-level)

```md
# Course Manager — Interview Challenge (TypeScript Monorepo)

**Stack**: React + Vite (TypeScript) frontend, Express + Prisma (TypeScript) backend, PostgreSQL.

## Goal
Candidates should implement or extend this mini full-stack app to allow users to view courses and enroll in them. This template includes a working baseline implementation: API endpoints, Prisma schema, seed script, and a minimal React client.

## What I included
- Monorepo using pnpm workspaces (`client/` and `server/`) — recommended to run with pnpm.
- Prisma schema and seed script that creates two users (Alice, Bob) and three courses.
- Express REST API for courses and enrollments.
- React + Vite frontend with pages for listing courses and viewing the current user enrollments.

## Setup (local)

Prereqs: Node.js (v18+), pnpm, PostgreSQL running locally.

1. Clone repo and `cd course-manager-challenge`
2. Copy `.env.example` to `server/.env` and adjust `DATABASE_URL` if necessary.
3. From repo root: `pnpm install`
4. Generate Prisma client & migrate DB:

```bash
cd server
pnpm prisma:generate
pnpm prisma:migrate
pnpm seed
```

5. Start servers from repo root:

```bash
pnpm dev
```

- Backend will run on `http://localhost:4000`
- Frontend will run on `http://localhost:5173`

## Candidate instructions (90–120 minutes)

Build or extend the app to satisfy the following:
1. Ensure the existing endpoints work and are well-structured.
2. Implement server-side validation and improve error messages where necessary.
3. Update frontend to show a clear success/failure flow when enrolling.
4. (Optional) Add a minimal auth flow (bonus): simple login that switches current user (no need for JWT unless the candidate wants the extra credit).

Deliverables:
- A GitHub repo (or zip) with `client/` and `server/` folders
- README with setup steps and any notes
- Bonus: tests and/or Dockerfile to make local setup easier

## Evaluation rubric (example)
- Backend correctness & structure (25%)
- Frontend correctness & UX (25%)
- Integration & error handling (20%)
- Code quality and readability (15%)
- Bonus features (15%)

## Notes for interviewers
- This template is intentionally minimal so candidates spend time implementing features, not bootstrapping.
- You can pre-seed the DB and instruct candidates to work from a specific branch if you want to enforce time limits.
```

---

# Final notes

This document contains the full ready-to-clone template. Open the canvas document to copy files into your filesystem or to export. If you want, I can also:

- Produce a zip archive of the repo you can download
- Add Docker Compose to simplify Postgres setup
- Add automated tests (Jest) and an example test
- Add minimal JWT auth (bonus)

Which of those should I add next?