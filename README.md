# Food For All

A full-stack web application connecting food donors with local shelters, food banks, and community organizations — reducing food waste and addressing food insecurity.

## Features

- Donor dashboard to list available food items with pickup windows
- Organization portal to browse, claim, and schedule pickups
- Real-time availability updates via Supabase Realtime
- Map view of nearby donations using Google Maps API
- Email notifications for pickup confirmations

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL (Supabase)
- **Auth**: NextAuth.js
- **Maps**: Google Maps JavaScript API
- **Deployment**: Vercel + Supabase

## Getting Started

```bash
npm install
cp .env.example .env.local
npx prisma migrate dev
npm run dev
```

## Environment Variables

```
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
GOOGLE_MAPS_API_KEY=
```

## Database Schema

- `User` — donors and org accounts
- `Donation` — food listings with quantity, expiry, location
- `Claim` — links orgs to donations with pickup status
- `Organization` — verified shelter/food bank profiles


## Impact

Connects donors with 20+ registered food banks in the Tampa Bay area.


## Screenshots

Dashboard, donation listing, and map views available in `/public`.
