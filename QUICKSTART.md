# Quick Start Guide - EcoSphere ESG Platform

## 🚀 Get Running in 5 Minutes

### Prerequisites
- Node.js 18+
- PostgreSQL database or Neon account
- Google OAuth credentials

### Step 1: Clone & Setup

```bash
# Install dependencies
npm install
# or
pnpm install
```

### Step 2: Environment Variables

Create `.env.local`:

```env
# PostgreSQL Database (Neon recommended)
DATABASE_URL=postgresql://user:password@host:5432/ecosphere

# Generate with: openssl rand -base64 32
BETTER_AUTH_SECRET=your-random-secret-here

# Google OAuth from Cloud Console
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret

# Local development
VERCEL_URL=localhost:3000
```

### Step 3: Database Setup

```bash
# Run migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate
```

### Step 4: Start Development Server

```bash
npm run dev
# or
pnpm dev
```

Visit: **http://localhost:3000**

## 🔐 Test Authentication

### Test Email/Password
1. Click "Create Account" (signup)
2. Enter: `test@example.com` / `password123` / `Test User`
3. Submit and redirect to dashboard

### Test Google OAuth
1. Click "Sign in with Google"
2. Complete Google authentication flow
3. Automatically logged in

## 📊 Test ESG APIs

### Create Carbon Record
```bash
curl -X POST http://localhost:3000/api/carbon \
  -H "Cookie: <your-session-cookie>" \
  -H "Content-Type: application/json" \
  -d '{
    "emissionType": "SCOPE2",
    "source": "Energy",
    "quantity": 1000,
    "unit": "kWh",
    "emissionFactor": 0.4,
    "recordedDate": "2024-07-12"
  }'
```

### Create ESG Goal
```bash
curl -X POST http://localhost:3000/api/goals \
  -H "Cookie: <your-session-cookie>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Reduce Carbon by 50%",
    "goalType": "ENVIRONMENTAL",
    "subCategory": "Emissions",
    "targetValue": 5000,
    "unit": "tCO2e",
    "startDate": "2024-01-01",
    "targetDate": "2025-12-31",
    "priority": "HIGH"
  }'
```

### Create Policy
```bash
curl -X POST http://localhost:3000/api/policies \
  -H "Cookie: <your-session-cookie>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "ESG Disclosure Policy",
    "category": "COMPLIANCE",
    "content": "Policy document content...",
    "effectiveDate": "2024-01-01"
  }'
```

## 📁 Project Structure

```
├── app/(auth)               # Login/Signup pages
├── app/(dashboard)          # Protected dashboard
├── app/api                  # REST APIs
├── lib/auth.ts              # Better Auth config
├── lib/db/schema.ts         # Database schema
└── prisma/schema.prisma     # Prisma schema
```

## 🔗 Useful Links

| Resource | URL |
|----------|-----|
| Neon Database | https://neon.tech |
| Google Cloud Console | https://console.cloud.google.com |
| Better Auth Docs | https://www.better-auth.com |
| Next.js 16 Docs | https://nextjs.org/docs |

## 🐛 Common Issues

### Issue: "DATABASE_URL is not set"
**Solution**: Check `.env.local` exists and has correct `DATABASE_URL`

### Issue: OAuth redirect error
**Solution**: Add `http://localhost:3000/api/auth/callback/google` to Google Cloud Console

### Issue: "BETTER_AUTH_SECRET is missing"
**Solution**: Generate with `openssl rand -base64 32` and add to `.env.local`

### Issue: Session not persisting
**Solution**: Ensure browser cookies are enabled and HTTPS is used in production

## 📚 Next Steps

1. ✅ Run dev server
2. ✅ Test authentication
3. ✅ Test ESG APIs
4. ✅ Review SETUP.md for detailed documentation
5. ✅ Merge to `develop` branch when ready
6. ✅ Deploy to production

## 🚢 Deploy to Production

```bash
# Push to GitHub
git push origin feature/esg-oauth-integration

# Create Pull Request
# Merge to develop branch
git checkout develop
git merge feature/esg-oauth-integration

# Deploy to Vercel
vercel deploy

# Set env vars in Vercel dashboard
# Run migrations in production
vercel env pull
npx prisma migrate deploy
```

---

**Happy Building! 🌱** 

For detailed information, see [SETUP.md](./SETUP.md) and [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
