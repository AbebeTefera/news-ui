# News Platform – Complete Documentation

## 1. Project Overview

The Afrolink News platform is a full‑stack web application where authors publish articles and readers consume them. A built‑in analytics engine tracks daily views via a job queue. The platform consists of two separate repositories:

- **Backend**: RESTful API (Node.js + TypeScript + Express + Prisma + PostgreSQL + Redis)
- **Frontend**: Single‑Page Application (React + Vite + Tailwind CSS)

Both are production‑ready, follow best practices (RBAC, soft deletion, rate limiting, async logging), and fully satisfy the assessment user stories.

---

## 2. Architecture Diagram
[Browser] ──► [Frontend: Vite/React] ──► [Backend API: Express]
│ │
│ ▼
│ [PostgreSQL + Redis]
│ │
└──────────────┬───────────────┘
▼
[Bull Queue + Cron]
(Daily analytics aggregation)

text

- **PostgreSQL** stores users, articles, read logs, daily analytics.
- **Redis** powers rate limiting (spam protection) and Bull queue.
- **Bull** processes the analytics job asynchronously (does not block the main response).
- **node‑cron** triggers the job daily at 00:00 GMT.

---

## 3. Technology Stack

### Backend
| Area | Technology | Version |
|------|------------|---------|
| Runtime | Node.js | 18.20.8 LTS |
| Language | TypeScript | 5.x |
| Web Framework | Express | 4.18 |
| ORM | Prisma | 6.x |
| Database | PostgreSQL | 14 |
| Cache/Queue | Redis + Bull | 7.x |
| Auth | JWT + bcrypt | - |
| Validation | Zod | 3.x |
| Scheduler | node-cron | 3.x |
| Dev Tools | nodemon, ts-node | - |

### Frontend
| Area | Technology | Version |
|------|------------|---------|
| Build tool | Vite | 5.x |
| UI Library | React | 18 |
| Styling | Tailwind CSS | 3 |
| Routing | React Router DOM | 6 |
| HTTP Client | Axios | 1.x |
| State (Auth) | Context API | - |

---

## 4. Database Schema (Prisma)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  author
  reader
}

enum ArticleStatus {
  Draft
  Published
}

model User {
  id        String   @id @default(uuid())
  name      String
  email     String   @unique
  password  String
  role      Role
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  articles  Article[]
  readLogs  ReadLog[]
}

model Article {
  id          String        @id @default(uuid())
  title       String        @db.VarChar(150)
  content     String        @db.Text
  category    String
  status      ArticleStatus @default(Draft)
  authorId    String
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt
  deletedAt   DateTime?
  author      User          @relation(fields: [authorId], references: [id])
  readLogs    ReadLog[]
  dailyStats  DailyAnalytics[]

  @@index([authorId])
  @@index([status, deletedAt])
}

model ReadLog {
  id        String   @id @default(uuid())
  articleId String
  readerId  String?
  readAt    DateTime @default(now())
  article   Article  @relation(fields: [articleId], references: [id])
  reader    User?    @relation(fields: [readerId], references: [id])

  @@index([articleId])
  @@index([readAt])
}

model DailyAnalytics {
  id         String   @id @default(uuid())
  articleId  String
  viewCount  Int      @default(0)
  date       DateTime @db.Date
  article    Article  @relation(fields: [articleId], references: [id])

  @@unique([articleId, date])
  @@index([date])
}
5. Step‑by‑Step Installation (Beginner Friendly)
Prerequisites
Git installed

Node.js (v18 for backend, v22 for frontend – use nvm to switch)

Docker Desktop (for PostgreSQL and Redis)

A GitHub account (to clone repositories)

5.1 Backend Setup (Windows PowerShell / Git Bash)
bash
# 1. Clone the backend repository
git clone https://github.com/AbebeTefera/news-api.git
cd news-api

# 2. Use the correct Node version (18.20.8)
nvm use 18.20.8   # or install via nvm install 18.20.8

# 3. Install dependencies
npm install

# 4. Create .env file
echo PORT=3000 > .env
echo DATABASE_URL="postgresql://postgres:password@localhost:5432/afrolink_db" >> .env
echo JWT_SECRET="your-super-secret-key" >> .env
echo BCRYPT_ROUNDS=10 >> .env
echo REDIS_URL="redis://localhost:6379" >> .env

# 5. Start PostgreSQL and Redis with Docker
docker run -d --name afrolink-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=afrolink_db -p 5432:5432 postgres:14
docker run -d --name afrolink-redis -p 6379:6379 redis:alpine

# 6. Run Prisma migrations
npx prisma migrate dev --name init
npx prisma generate

# 7. Start the backend services (two terminals)
# Terminal 1: API server
npm run dev

# Terminal 2: Bull worker (for analytics)
npm run worker
The backend will run on http://localhost:3000.

5.2 Frontend Setup
bash
# 1. Clone the frontend repository
git clone https://github.com/AbebeTefera/news-ui.git
cd news-ui

# 2. Use Node 22
nvm use 22.22.3

# 3. Install dependencies
npm install

# 4. Create .env file
echo VITE_API_BASE_URL=http://localhost:3000/api > .env

# 5. Start the development server
npm run dev
The frontend will run on http://localhost:5173.

5.3 Test the Integration
Open http://localhost:5173 in your browser.

Sign up as an author.

Log in, create a published article.

Sign up as a reader (or use another browser).

Read the article (this creates a ReadLog).

To see view counts, run the manual analytics script (in backend folder):

bash
node src/scripts/force-analytics.js
Log in as author again and visit the dashboard – you’ll see totalViews.

6. API Endpoints Summary
Method	Endpoint	Access	Description
POST	/api/auth/signup	Public	Register user (strong password, role validation)
POST	/api/auth/login	Public	Login → JWT (expires 24h)
POST	/api/articles	Author	Create article (title 1‑150, content ≥50)
GET	/api/articles/me	Author	List my articles (paginated, includes drafts)
GET	/api/articles/:id	Author	Fetch a single article (for editing)
PUT	/api/articles/:id	Author	Update my article
DELETE	/api/articles/:id	Author	Soft delete my article
GET	/api/feed	Public	Published articles, filter by category, author (partial), keyword, pagination
GET	/api/feed/:id	Authenticated	Read article (creates ReadLog, rate‑limited)
GET	/api/author/dashboard	Author	Paginated articles + total views (from DailyAnalytics)
7. Key Features Implementation Details
7.1 Authentication & RBAC
Passwords hashed with bcrypt (10 rounds).

JWT contains sub (userId) and role.

Middleware authMiddleware verifies token; requireRole restricts endpoints.

7.2 Soft Delete
Articles have a deletedAt timestamp.

Public feed automatically excludes deletedAt IS NOT NULL.

Authors can still see their own soft‑deleted articles via /articles/me?includeDeleted=true (bonus feature).

7.3 Read Tracking & Spam Protection
Every successful GET /api/feed/:id creates a ReadLog asynchronously (non‑blocking).

Rate limiter (Redis) allows max 5 reads per 10 seconds per (user + article) combination. Returns 429 after limit.

7.4 Analytics Engine
Raw ReadLog entries are aggregated daily at midnight GMT via cron job.

A Bull queue processes the aggregation: sums reads per article per day, upserts into DailyAnalytics.

Author dashboard sums viewCount from DailyAnalytics for each article.

7.5 Frontend Role‑Aware UI
Navbar shows different links based on user.role (author sees Dashboard, Create Article).

Private routes protect author‑only pages.

Dashboard uses the dedicated endpoint to show total views.

8. Troubleshooting Common Issues (Beginner)
Problem	Likely Cause	Solution
ECONNREFUSED localhost:5432	PostgreSQL not running	Run docker start afrolink-postgres
Prisma Client errors	Missing node_modules/.prisma	Run npx prisma generate
Frontend calls localhost:5173	.env not loaded or wrong variable	Ensure VITE_API_BASE_URL is set and restart dev server
Edit form blank	Backend missing GET /articles/:id	Add route/controller (provided in docs)
Total views = 0	Analytics not aggregated yet	Run node src/scripts/force-analytics.js
429 Too Many Requests	Rate limiter triggered	Wait 10 seconds or use different user/IP
9. Deployment Notes
Backend (Render / Railway / AWS)
Set environment variables in production.

Use a managed PostgreSQL (e.g., Neon, AWS RDS) and Redis (e.g., Upstash).

Run npm run build then npm start. The worker and cron need separate processes (or use a process manager like PM2).

Frontend (Vercel / Netlify)
Build command: npm run build

Output directory: dist

Set environment variable VITE_API_BASE_URL to the production backend URL.

10. Screenshots
Placeholder – insert actual screenshots here

Feed Page
https://./screenshots/feed.png

Article Detail
https://./screenshots/article.png

Author Dashboard
https://./screenshots/dashboard.png

Edit Article (pre‑filled)
https://./screenshots/edit.png

Rate Limiting Response
https://./screenshots/rate-limit.png

11. Conclusion
This documentation covers everything from architecture to step‑by‑step setup for beginners. The Afrolink News platform meets all assessment requirements and is ready for submission.

Repositories:

Backend: https://github.com/AbebeTefera/news-api

Frontend: https://github.com/AbebeTefera/news-ui