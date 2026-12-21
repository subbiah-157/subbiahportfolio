# Environment Variables (`docs/ENVIRONMENT.md`)

## 1. Required Environment Variables

All environment variables are server-side only (none use `NEXT_PUBLIC_`).

| Variable | Required | Purpose | Where Used |
| :--- | :--- | :--- | :--- |
| `MONGO_URI` | Yes | MongoDB connection string (Atlas or local) | `src/lib/db.js`, `src/seed.js` |
| `JWT_SECRET` | Yes | Secret key for signing/verifying JWT auth cookies | `src/app/api/auth/*` |
| `EMAIL_USER` | Yes | Gmail address used by Nodemailer | `src/app/api/auth/send-otp/route.js`, `src/app/api/contact/route.js` |
| `EMAIL_PASS` | Yes | Gmail App Password for `EMAIL_USER` | `src/app/api/auth/send-otp/route.js`, `src/app/api/contact/route.js` |
| `GOOGLE_SHEET` | Recommended | Google Apps Script Web App URL for contact form logging | `src/app/api/contact/route.js` |

---

## 2. Files & Git Protection

- **`.env`**: Local secrets file. Ignored by Git via `.gitignore` (`.env*` and `.env`). **Never commit this file.**
- **`.env.example`**: Template with safe placeholder values. Safe to share/commit (note: `.gitignore` currently has `.env*`; add `!.env.example` if you want `.env.example` tracked in Git).

---

## 3. Environment-Specific Configuration

- **Local Development:** Populate `.env` in the project root. Next.js loads `.env` automatically; `src/seed.js` loads it via `dotenv.config()`.
- **Vercel Preview & Production:** Configure all 5 variables in **Vercel Dashboard → Project Settings → Environment Variables** for both **Preview** and **Production** scopes. Use a separate database/cluster or database name for Preview vs. Production where possible, and use a strong unique `JWT_SECRET` per environment.
