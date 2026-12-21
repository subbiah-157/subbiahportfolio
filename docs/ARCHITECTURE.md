# Architecture Overview (`docs/ARCHITECTURE.md`)

## 1. High-Level System Architecture

`my-portfolio` is a monolithic full-stack **Next.js 16 App Router** application deployed on **Vercel** (`https://subbiahportfolio.vercel.app`), backed by **MongoDB** (via Mongoose) and external integrations for **Gmail SMTP** (Nodemailer) and **Google Sheets** (Google Apps Script).

```text
Browser / Client
   │
   ├── Public Portfolio Pages (/, /about, /projects, /services, /skills, /experience, /contact, /resume)
   ├── Admin Login (/login) ──► POST /api/auth/login | send-otp | verify-otp
   └── Admin Dashboard (/dashboard) ◄── src/middleware.js (checks `token` cookie)
          │
          ▼
Next.js App Router API Routes (src/app/api/*)
   ├── MongoDB (Mongoose: User, Project, Resume)
   ├── Nodemailer (Gmail SMTP for OTP & Contact emails)
   └── Google Apps Script Webhook (Contact form logging)
```

## 2. Key Architectural Decisions

- **App Router (`src/app/`):** Uses Next.js App Router for both UI pages and backend Route Handlers (`route.js`).
- **Shared Portfolio View:** Multiple public routes (`/about`, `/projects`, `/services`, `/skills`, `/experience`, `/contact`) render `PortfolioView` (`src/app/page.js`) with an `initialSection` prop and smooth-scroll via `Lenis` (`SmoothScroll.jsx`) + `IntersectionObserver` URL hash syncing.
- **Binary Storage in MongoDB:** Project thumbnails (`Project.image.data`) and resumes (`Resume.data`) are stored directly as `Buffer` fields in MongoDB and streamed back through dedicated GET endpoints (`/api/projects/image/[id]` and `/api/resume/view`).
- **Stateless JWT Auth:** Authentication issues a 1-day JWT stored in an `httpOnly` cookie named `token`.
- **In-Memory OTP Store:** `src/lib/otpStore.js` uses a global `Map` singleton to survive Next.js hot reloads in development.

## 3. Directory Map

- `src/app/` — App Router pages, layouts, SEO routes (`robots.js`, `sitemap.js`), and `api/` handlers.
- `src/components/` — Reusable UI and dashboard components (`*.jsx` + `*.css`).
- `src/lib/` — Database connection (`db.js`) and OTP store (`otpStore.js`).
- `src/models/` — Mongoose schemas (`User.js`, `Project.js`, `Resume.js`).
- `src/middleware.js` — Edge/Next.js middleware guarding `/dashboard/:path*`.
- `src/seed.js` — Standalone CLI script to seed an admin user.
- `public/images/` — Static images, certificates, and icons.
