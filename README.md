# Revgen CRM

Ett enkelt CRM (likt HubSpot/Salesforce) med företag, kontakter och deals.

- **Företag** (companies) — grunduppgifter, kopplade kontakter och deals
- **Kontakter** (contacts) — kopplade till ett företag
- **Deals** — kopplade till ett företag och till en eller flera kontaktpersoner, med pipeline/kanban-vy per stadie (Lead → Kvalificerad → Offert → Förhandling → Vunnen/Förlorad)
- Inloggning för flera användare (e-post + lösenord)

## Teknikstack

- Next.js 16 (App Router, Server Actions, Turbopack)
- TypeScript, Tailwind CSS v4
- Prisma 7 (driver adapter `@prisma/adapter-pg`) mot PostgreSQL
- Egen autentisering: JWT-session i en httpOnly-cookie (`jose` + `bcryptjs`), skyddad av `proxy.ts`

## Kom igång lokalt

1. Skapa en Postgres-databas och sätt `DATABASE_URL` i `.env` (se `.env` för exempel). `AUTH_SECRET` måste också vara satt.
2. Installera beroenden och kör migreringar:

   ```bash
   npm install
   npx prisma migrate dev
   npx prisma db seed   # skapar demo@revgen.se / password123 + exempeldata
   ```

3. Starta dev-servern:

   ```bash
   npm run dev
   ```

4. Öppna [http://localhost:3000](http://localhost:3000).

## Struktur

- `prisma/schema.prisma` — datamodell (User, Company, Contact, Deal, DealContact)
- `src/lib/auth.ts` — sessionshantering och lösenordshashning
- `src/app/(auth)` — inloggning/registrering
- `src/app/(app)` — huvudappen (dashboard, företag, kontakter, deals) bakom inloggning
- `proxy.ts` — skyddar inloggningskrävande sidor (Next.js 16:s efterträdare till `middleware.ts`)
