# AGENTS.md — Universal AI Agent Instructions

This is the primary shared instruction file for all AI coding agents working in this repository. Agent-specific files (`CLAUDE.md`, `GEMINI.md`, `OPENCODE.md`) extend this document with tool-specific guidance and must not contradict the rules defined here.

---

## 1. Project Overview & Objectives

- **Project Name:** `my-portfolio` (Subbiah Muthu M — Personal Portfolio & Admin Dashboard)
- **Purpose:** A full-stack Next.js App Router portfolio website showcasing projects, skills, experience, services, achievements, and resume, paired with an authenticated admin dashboard (`/dashboard`) for managing projects and resume uploads, and a contact form backed by Nodemailer (Gmail) and Google Apps Script (Google Sheets).
- **Production URL:** `https://subbiahportfolio.vercel.app` (deployed on Vercel).
- **Primary Objectives:**
  - Maintain a fast, responsive, accessible, SEO-optimized public portfolio.
  - Keep the admin dashboard (`/dashboard`) and mutating APIs secure.
  - Preserve existing functionality and visual design while improving code quality, security, and maintainability.

---

## 2. Technology Stack

Verified against `package.json` and `src/`:

- **Framework:** Next.js `16.2.2` (App Router, `src/` directory, JavaScript / JSX — no TypeScript)
- **UI Library:** React `19.2.4`, React DOM `19.2.4`
- **Styling:** Tailwind CSS `^4` (`@tailwindcss/postcss`), plus component-scoped CSS files (`*.css`)
- **Animations & UX:** `framer-motion` `^12.38.0`, `lenis` `^1.3.25` (smooth scrolling), `ogl` `^1.0.11`, `react-icons` `^5.6.0`, `react-hot-toast` `^2.6.0`, `sweetalert2` `^11.26.24`
- **Database & ODM:** MongoDB with Mongoose `^9.4.1`
- **Authentication:** JWT (`jsonwebtoken` `^9.0.3`, `jwt-decode` `^4.0.0`), password hashing with `bcryptjs` `^3.0.3`, OTP via `nodemailer` `^8.0.5`
- **Integrations:** Gmail SMTP via `nodemailer`; Google Sheets via Google Apps Script webhook (`GOOGLE_SHEET`)
- **Linting:** ESLint `^9` with `eslint-config-next/core-web-vitals` `16.2.2`
- **Path Alias:** `@/*` → `./src/*` (`jsconfig.json`)

---

## 3. Project Architecture & Folder Structure

```text
e:\Pixora\Portfolio\
├── AGENTS.md                 # Universal AI agent instructions (this file)
├── CLAUDE.md                 # Claude Code instructions
├── GEMINI.md                 # Gemini CLI / coding agent instructions
├── OPENCODE.md               # OpenCode agent instructions
├── security.md               # Application security architecture & posture
├── docs/                     # Detailed technical documentation
├── .agents/skills/           # Installed skills.sh agent skills
├── .env / .env.example       # Environment variables (never commit .env)
├── public/images/            # Static portfolio assets & certificates
└── src/
    ├── middleware.js         # Route protection for /dashboard/:path*
    ├── seed.js               # Standalone admin user seed script
    ├── lib/
    │   ├── db.js             # Mongoose connection singleton (connectDB)
    │   └── otpStore.js       # In-memory Map for 2-minute OTPs
    ├── models/
    │   ├── User.js           # Admin user schema (name, email, password)
    │   ├── Project.js        # Project schema (binary image Buffer, status, categories)
    │   └── Resume.js         # Resume schema (binary PDF/doc Buffer)
    └── app/
        ├── layout.js         # Root layout, Geist fonts, SEO metadata, JSON-LD
        ├── globals.css       # Tailwind v4 import, theme tokens, Lenis styles
        ├── robots.js         # Robots.txt generator
        ├── sitemap.js        # Sitemap.xml generator
        ├── page.js           # Home view (PortfolioView)
        ├── (public routes)/  # about, contact, experience, projects, resume, services, skills
        ├── login/            # Password & OTP login page + Login.css
        ├── dashboard/        # Protected admin dashboard + Dashboard.css
        ├── components/       # UI & feature components (*.jsx + *.css)
        └── api/              # Next.js App Router Route Handlers
            ├── auth/         # login, logout, me, send-otp, verify-otp, upload-resume, delete-resume
            ├── contact/      # Contact form email + Google Sheets webhook
            ├── projects/     # CRUD + binary image serving (/image/[id])
            └── resume/view/  # Public resume binary viewer
```

---

## 4. Coding Standards & Naming Conventions

- **Language:** Modern ES Modules JavaScript (`.js` / `.jsx`). Do not introduce TypeScript unless explicitly requested.
- **Imports:** Use the `@/` alias for imports from `src/` (e.g., `@/lib/db`, `@/models/Project`).
- **Components:** PascalCase filenames (`HeroSection.jsx`, `ProjectManager.jsx`) paired with matching CSS files (`HeroSection.css`) when component-specific styles are used.
- **App Router Pages & Routes:** Lowercase directory names with `page.js` or `route.js` (`src/app/api/auth/login/route.js`).
- **Models:** Singular PascalCase filenames (`User.js`, `Project.js`, `Resume.js`) exporting `mongoose.models.<Name> || mongoose.model(...)`.
- **Linting:** All changes must pass `npm run lint` (`eslint`).
- **Comments & Docstrings:** Preserve existing comments unless they become inaccurate due to your change. Add concise comments explaining *why* for non-obvious logic.

---

## 5. Frontend Development Rules

- Default to Server Components where possible; add `"use client"` only when hooks, browser APIs, event handlers, or client animation libraries (`framer-motion`, `lenis`, `ogl`) are required.
- Keep `src/app/layout.js` SEO metadata, OpenGraph, Twitter cards, and JSON-LD `personSchema` intact unless explicitly updating SEO.
- Use Tailwind CSS v4 utility classes and existing CSS custom properties (`--background`, `--foreground`, `--accent` in `src/app/globals.css`) consistently.
- Ensure responsive behavior across mobile (`<= 768px`) and desktop viewports, and preserve keyboard accessibility and semantic HTML.
- Optimize images (`next/image` where appropriate) and avoid blocking the main thread during smooth scrolling (`Lenis`).

---

## 6. Backend & API Development Rules

- Use Next.js App Router Route Handlers (`export async function GET/POST/PUT/DELETE(req, context)`).
- Always `await connectDB()` from `@/lib/db` before any Mongoose query.
- In dynamic route handlers (`[id]`), always `await context.params` (required in Next.js 15+/16).
- Return `NextResponse.json(...)` with explicit, accurate HTTP status codes (`200`, `400`, `401`, `404`, `500`).
- Validate all incoming JSON and `FormData` payloads on the server before database operations.
- Never return raw stack traces, internal database errors, or sensitive fields (`password`) in API responses.

---

## 7. Database Development Rules

- Always use Mongoose models in `src/models/` with the `mongoose.models.X || mongoose.model(...)` guard to prevent model recompilation errors during Next.js hot reloads.
- Keep binary payloads (`Project.image.data`, `Resume.data`) bounded (MongoDB 16 MB document limit); validate file size and MIME type before storing.
- Exclude heavy binary fields (`.select("-image.data")` or `.select("-data")`) when listing records if the binary buffer is not needed.
- Never embed raw user input into query operators without sanitization/type checking.

---

## 8. Authentication, Authorization & Security Requirements

- **Session Mechanism:** JWT signed with `process.env.JWT_SECRET` (`1d` expiry) stored in an `httpOnly` cookie named `token`.
- **Middleware (`src/middleware.js`):** Currently checks cookie presence on `/dashboard/:path*`. Note that API routes must **independently** verify the JWT signature and user existence on the server.
- **Authorization Rule:** Every mutating or private API endpoint (`POST`, `PUT`, `DELETE` on `/api/projects/**`, `/api/auth/upload-resume`, `/api/auth/delete-resume`, `/api/auth/me`) must verify `req.cookies.get("token")?.value` via `jwt.verify(token, process.env.JWT_SECRET)` and enforce ownership (`userId`).
- **Password & OTP Security:** Passwords must be hashed with `bcryptjs` (salt rounds >= 10). OTPs are 6-digit codes with a 2-minute TTL (`otpStore`).
- **Cookie Flags:** In production (`process.env.NODE_ENV === "production"`), auth cookies must set `httpOnly: true`, `secure: true`, and `sameSite: "lax"`.
- **Secrets:** Never hardcode credentials, API keys, JWT secrets, or connection strings. Read all secrets from `process.env.*`.
- See `security.md` for full security architecture and remediation priorities.

---

## 9. Environment Variable Management

- Required variables: `MONGO_URI`, `JWT_SECRET`, `EMAIL_USER`, `EMAIL_PASS`, `GOOGLE_SHEET`.
- `.env` holds local secrets and is ignored by Git (`.gitignore`).
- `.env.example` holds safe, non-secret placeholder values and documents required keys.
- Never expose `process.env` secrets to client components (no `NEXT_PUBLIC_*` prefix for any sensitive key).
- See `docs/ENVIRONMENT.md` for full details.

---

## 10. Testing, Git Workflow & Deployment

- **Verification:** Run `npm run lint` and `npm run build` after code changes to verify there are no lint or Next.js build errors.
- **Git Workflow:** Never commit `.env`, `.env.local`, `node_modules/`, or `.next/`. Keep commits focused and descriptive.
- **Deployment:** Hosted on Vercel (`https://subbiahportfolio.vercel.app`). All environment variables must be configured in Vercel Project Settings for Production and Preview environments.

---

## 11. Rules for AI Agents & Things Agents Must Never Do

### Required Behavior
1. Read relevant files before editing; verify symbol names, paths, and API contracts directly in source code.
2. Keep documentation (`AGENTS.md`, `security.md`, `docs/*.md`) synchronized with actual code changes.
3. Consult installed skills in `.agents/skills/` when working on React/Next.js, MongoDB, Vercel deployment, UI/UX, or security reviews.
4. Distinguish clearly between *implemented* behavior and *recommended* improvements.

### Things Agents Must NEVER Do
- **Never** print, log, commit, or copy real secrets from `.env` into documentation, `.env.example`, or code.
- **Never** overwrite existing `.env` credentials.
- **Never** expose `password` hashes, `JWT_SECRET`, `MONGO_URI`, or `EMAIL_PASS` in API responses or client bundles.
- **Never** claim a security control, test, or build passed without running and observing it.
- **Never** install unnecessary dependencies or break existing working configurations.
