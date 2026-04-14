# FlatOS — Your Residential Operating System

Full-stack Next.js 14 app: asset tracking, maintenance reminders, expenses, notices, complaints, documents.

## Quick Start

### 1. Install
```bash
npm install
```

### 2. Set up .env.local
```
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/flatos
JWT_SECRET=any-long-random-string
NEXTAUTH_URL=http://localhost:3000
RESEND_API_KEY=re_xxxx        # optional, for emails
```

### 3. Run
```bash
npm run dev
```

## Deploy
```bash
npx vercel
```
Add env vars in Vercel dashboard. Cron job runs daily at 8am IST automatically.

## First-time Flow
1. Sign up → Create or join a society (get invite code)
2. Claim your flat in Community
3. Add assets (AC, geyser, etc.)
4. Get automatic email reminders before service is due

## Stack
Next.js 14 · MongoDB Atlas · JWT · Resend · Tailwind CSS · Vercel

## API Routes
POST /api/auth/signup|login, GET/PATCH /api/auth/me
POST /api/societies/create|join
GET/POST /api/flats, POST /api/flats/assign
GET/POST /api/assets, PATCH/DELETE /api/assets/:id
GET/POST /api/expenses, DELETE /api/expenses/:id
GET/POST /api/notices, POST /api/notices/:id/read
GET/POST /api/complaints, PATCH /api/complaints/:id
GET/POST /api/documents
GET /api/cron/asset-reminders
