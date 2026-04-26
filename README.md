# Revive

Multi-tenant SaaS for service businesses: re-engage dormant customers with AI-drafted SMS, campaign review before send, Twilio delivery, and an inbox for replies (with warm-lead highlighting).

Stack: **Next.js 14 (App Router)**, **Prisma** + **PostgreSQL**, **Clerk**, **Stripe**, **Twilio**, **Anthropic**.

## Local setup

1. **Node** 18+

2. Copy environment file and fill values (see `.env.example`):

   ```bash
   cp .env.example .env.local
   ```

   For Prisma CLI only, you can also set `DATABASE_URL` in a root `.env` (see Prisma docs).

3. **Install and migrate**

   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   ```

4. **Run**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Security

- Never commit `.env` or `.env.local` (see `.gitignore`).
- Run `npx next build` only with the dev server stopped, or delete `.next` before `npm run dev` again, to avoid a stale cache.

## License

Proprietary — all rights reserved unless you add a license.
