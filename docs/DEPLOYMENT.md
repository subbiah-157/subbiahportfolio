# Deployment Guide (`docs/DEPLOYMENT.md`)

## 1. Target Platform

This application is configured for **Vercel** (`https://subbiahportfolio.vercel.app`), as reflected in `src/app/layout.js`, `src/app/robots.js`, and `src/app/sitemap.js`.

## 2. Build & Start Commands

Defined in `package.json`:
- **Install:** `npm install`
- **Lint:** `npm run lint`
- **Production Build:** `npm run build` (`next build`)
- **Start:** `npm run start` (`next start`)

## 3. Pre-Deployment Checklist

1. **Environment Variables:** Ensure `MONGO_URI`, `JWT_SECRET`, `EMAIL_USER`, `EMAIL_PASS`, and `GOOGLE_SHEET` are set in Vercel Project Settings.
2. **MongoDB Atlas Network Access:** Allow connections from Vercel's dynamic IPs (or configure VPC/private networking if on an Enterprise plan).
3. **Admin User Seeding:** Ensure the admin user exists in the target MongoDB database (via `node src/seed.js` run locally against the target DB, with credentials populated temporarily and cleared afterward).
4. **Verification:** Run `npm run lint` and `npm run build` locally before pushing.

## 4. Production Caveats

- **OTP Store (`src/lib/otpStore.js`):** Currently uses an in-memory `Map`. In Vercel serverless functions, `send-otp` and `verify-otp` may run in separate function instances. For reliable production OTP login, migrate `otpStore` to MongoDB (with a TTL index) or Redis.
- **Auth Cookie `secure` Flag:** Update `/api/auth/login` and `/api/auth/verify-otp` to set `secure: process.env.NODE_ENV === "production"` so cookies are only transmitted over HTTPS in production.
