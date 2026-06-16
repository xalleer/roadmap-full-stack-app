# Personal Roadmap Tracker

Simple personal fullstack learning tracker built with Next.js 15 App Router, TypeScript, Tailwind CSS, Prisma, PostgreSQL and NextAuth v5 credentials auth.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy env values:

```bash
cp .env.example .env
```

3. Set `DATABASE_URL`, then generate Prisma client and migrate:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Seed the roadmap:

```bash
npm run seed
```

5. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`, register the first account, then use the tracker. Registration is locked after the first user.

## Deployment: Vercel + Neon or Supabase

1. Create a free PostgreSQL database in Neon or Supabase.
2. Copy the pooled PostgreSQL connection string into Vercel as `DATABASE_URL`.
3. Add `AUTH_SECRET` in Vercel. Generate it with:

```bash
openssl rand -base64 32
```

4. Add `AUTH_URL` with your production URL, for example `https://your-app.vercel.app`.
5. Deploy to Vercel from GitHub.
6. Run migrations against production:

```bash
npx prisma migrate deploy
```

7. Seed production once:

```bash
npm run seed
```

If you want the seed to also create starter projects for an existing owner, set `SEED_USER_EMAIL` before running `npm run seed`.
