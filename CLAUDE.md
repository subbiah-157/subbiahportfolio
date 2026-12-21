# CLAUDE.md — Claude Code Instructions

This file provides project-specific guidance for **Claude Code** working in this repository.

> **Primary Reference:** Always read and follow [AGENTS.md](./AGENTS.md) as the universal source of truth for project architecture, coding standards, database rules, environment management, and security requirements.

---

## Project Context

- **Stack:** Next.js `16.2.2` (App Router, `src/`), React `19.2.4`, Tailwind CSS v4, Mongoose `^9.4.1` (MongoDB), JWT (`jsonwebtoken`), `bcryptjs`, `nodemailer`, `framer-motion`, `lenis`.
- **Language:** JavaScript / JSX (`@/*` mapped to `./src/*` in `jsconfig.json`).
- **Key Areas:**
  - Public portfolio pages & components (`src/app/`, `src/components/`)
  - Admin dashboard & login (`src/app/dashboard/`, `src/app/login/`, `src/middleware.js`)
  - API Route Handlers (`src/app/api/`)
  - Mongoose models & DB connection (`src/models/`, `src/lib/db.js`)

---

## Required Workflows

1. **Before Editing:** Inspect the target file(s) and related API/model contracts. Do not assume unverified behavior.
2. **After Editing:** Run `npm run lint` (and `npm run build` for structural/route changes) to confirm zero regressions.
3. **Skills Integration:** Check `.claude/skills/` or `.agents/skills/` for installed domain skills (`vercel-react-best-practices`, `vercel-composition-patterns`, `web-design-guidelines`, `mongodb-schema-design`, `mongodb-query-optimizer`, `mongodb-connection`, `security-audit`, `deploy-to-vercel`).
4. **Documentation:** Update `docs/` and `security.md` whenever routes, schemas, or auth flows change.

---

## Security Restrictions

- Never read or output real secrets from `.env` into code, logs, or Markdown files.
- Never remove or weaken JWT authentication checks on `/api/auth/*` or `/dashboard/:path*`.
- Never trust client-supplied `userId` without verifying the authenticated JWT session.
- Always sanitize and validate `FormData` and JSON inputs on the server.
