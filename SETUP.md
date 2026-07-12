# EcoSphere ESG Management Platform - Setup Guide

## Overview

EcoSphere is a comprehensive ESG (Environmental, Social, Governance) management platform built with Next.js 16, TypeScript, Tailwind CSS, Prisma ORM, and Better Auth with Google OAuth integration.

## Project Structure

```
├── app/
│   ├── (auth)/                 # Authentication routes
│   │   ├── login/
│   │   ├── signup/
│   │   └── forgot-password/
│   ├── (dashboard)/            # Protected dashboard routes
│   │   ├── overview/           # Main dashboard
│   │   ├── environmental/      # Carbon & environmental tracking
│   │   ├── social/             # CSR activities & diversity
│   │   ├── governance/         # Policies & compliance
│   │   └── reports/            # ESG reporting
│   ├── api/
│   │   ├── auth/[...all]/      # Better Auth API handler
│   │   ├── carbon/             # Carbon records API
│   │   ├── goals/              # ESG goals API
│   │   └── policies/           # Governance policies API
│   └── layout.tsx
├── lib/
│   ├── auth.ts                 # Better Auth configuration with Google OAuth
│   ├── auth-client.ts          # Client-side auth utilities
│   └── db/
│       ├── index.ts            # Drizzle ORM setup
│       └── schema.ts           # Database schema with ESG modules
├── prisma/
│   └── schema.prisma           # Prisma ORM schema
└── components/                 # Reusable UI components
```

## Prerequisites

- Node.js 18+ or npm/pnpm
- PostgreSQL database (Neon recommended)
- Google OAuth credentials (for social login)

## Installation & Setup

### 1. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL=postgresql://username:password@host:5432/database_name

# Better Auth
BETTER_AUTH_SECRET=<generate with: openssl rand -base64 32>
BETTER_AUTH_URL=http://localhost:3000  # Optional, auto-detected in production

# Google OAuth (from Google Cloud Console)
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Vercel (auto-set in production)
VERCEL_URL=localhost:3000
VERCEL_PROJECT_PRODUCTION_URL=your-production-url.com
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Database Setup

#### Using Neon (Recommended)

1. Create a Neon project at [neon.tech](https://neon.tech)
2. Copy the connection string to `DATABASE_URL`
3. Generate Prisma migrations:

```bash
npx prisma migrate dev --name init
```

#### Using Local PostgreSQL

```bash
# Create database
createdb ecosphere

# Update DATABASE_URL in .env.local
DATABASE_URL=postgresql://user:password@localhost:5432/ecosphere

# Run migrations
npx prisma migrate dev --name init
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web application)
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://your-production-url.com/api/auth/callback/google`
6. Copy Client ID and Client Secret to `.env.local`

### 6. Run Development Server

```bash
npm run dev
# or
pnpm dev
```

Visit `http://localhost:3000` to see the app running.

## Features

### Authentication
- ✅ Email/Password authentication with Better Auth
- ✅ Google OAuth 2.0 integration
- ✅ Secure session management with 7-day expiration
- ✅ Role-based access control

### ESG Modules

#### Environmental Tracking
- Energy, water, and waste monitoring
- Carbon emission tracking (Scope 1, 2, 3)
- Environmental metrics and KPIs
- Renewable energy tracking

#### Carbon Management
- Emission source tracking (travel, energy, manufacturing)
- Emission factor database
- Carbon offset recording
- Verification workflows

#### ESG Goals
- Goal setting and tracking
- Progress percentage monitoring
- Multiple goal types (Environmental, Social, Governance)
- Priority and status management

#### Governance & Compliance
- Policy document management
- Compliance tracking
- Audit scheduling and results
- Regulatory requirement tracking

#### Social Compliance
- Labor rights monitoring
- Diversity and inclusion tracking
- Health & safety compliance
- Community engagement

#### Sustainability Reporting
- Quarterly and annual reports
- ESG scoring
- Historical trend analysis
- Custom report generation

## API Endpoints

### Carbon Records
- `GET /api/carbon` - Get user's carbon records
- `POST /api/carbon` - Create new carbon record

### ESG Goals
- `GET /api/goals` - Get user's ESG goals
- `POST /api/goals` - Create new ESG goal

### Governance Policies
- `GET /api/policies` - Get policies
- `POST /api/policies` - Create new policy

## Database Schema

### Core Tables
- `user` - Better Auth user model
- `session` - User sessions
- `account` - OAuth accounts
- `verification` - Email verification

### ESG Tables
- `carbon_record` - Carbon emissions data
- `esg_goal` - ESG goals and targets
- `governance_policy` - Policy documents
- `environmental_metric` - Environmental KPIs
- `social_compliance` - Social compliance tracking
- `sustainability_report` - ESG reports

## Development Workflow

### Authentication Patterns

Using Better Auth in Server Actions:
```typescript
'use server'

import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

async function getSession() {
  return auth.api.getSession({ headers: await headers() })
}

export async function getUserCarbonRecords() {
  const session = await getSession()
  if (!session?.user) throw new Error('Unauthorized')
  // Fetch records for session.user.id
}
```

Using Auth Client in Client Components:
```typescript
'use client'

import { useSession } from '@/lib/auth-client'

export function UserProfile() {
  const { data: session } = useSession()
  return <div>{session?.user?.name}</div>
}
```

### Database Queries with Drizzle

```typescript
import { db } from '@/lib/db'
import { carbonRecord, esgGoal } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

// Get user's carbon records
const records = await db
  .select()
  .from(carbonRecord)
  .where(eq(carbonRecord.userId, userId))

// Create new goal
await db.insert(esgGoal).values({
  id: crypto.randomUUID(),
  userId,
  title: 'Reduce Carbon Emissions',
  goalType: 'ENVIRONMENTAL',
  // ... other fields
})
```

## Deployment

### Deploy to Vercel

```bash
# Connect GitHub repository
vercel link

# Deploy
vercel deploy

# Set environment variables in Vercel dashboard
```

### Database Migrations in Production

```bash
# Run migrations before deployment
npx prisma migrate deploy
```

## Troubleshooting

### Issue: Session not persisting in dev

**Solution**: Ensure `BETTER_AUTH_SECRET` is set and development cookie attributes are configured correctly.

### Issue: OAuth callback not working

**Solution**: Verify redirect URLs are registered in Google Cloud Console and match your deployment URL exactly.

### Issue: Database connection errors

**Solution**: Check `DATABASE_URL` format, ensure database is running, and verify network connectivity for cloud databases.

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'feat: add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Create Pull Request to `develop` branch

## License

MIT

## Support

For issues and questions, please refer to:
- [Better Auth Documentation](https://www.better-auth.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
