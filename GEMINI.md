# GEMINI.md — Gemini Coding Agent Instructions

This file provides guidance for **Gemini CLI** and **Gemini coding agents** operating in this repository.

> **Primary Reference:** Always read and follow [AGENTS.md](./AGENTS.md) as the universal source of truth for project architecture, coding standards, and security rules.

---

## Architecture Summary

- **Framework:** Next.js `16.2.2` App Router (`src/app/`) with React `19.2.4` and Tailwind CSS v4.
- **Database:** MongoDB via Mongoose (`src/lib/db.js`, `src/models/User.js`, `User`, `Project`, `Resume`).
- **Authentication:** `httpOnly` JWT cookie (`token`) issued by `/api/auth/login` and `/api/auth/verify-otp`, guarded on `/dashboard/:path*` by `src/middleware.js`.
- **Integrations:** Gmail SMTP (`nodemailer`) for OTP & contact emails; Google Apps Script webhook (`GOOGLE_SHEET`) for contact form logging.

---

## Coding & Development Guidelines

- Write clean, modular JavaScript/JSX matching existing conventions (`@/` path alias, PascalCase components, `NextResponse.json` in Route Handlers).
- Keep Server Components as the default; use `"use client"` only when client interactivity or browser APIs are required.
- Always `await connectDB()` in API routes and `await context.params` in dynamic `[id]` routes.
- Preserve existing comments, SEO metadata (`src/app/layout.js`), and smooth-scroll behavior (`SmoothScroll.jsx`).

---

## Testing & Verification Standards

- Run `npm run lint` after every code change.
- Run `npm run build` after modifying routes, layouts, middleware, or `next.config.mjs`.
- Verify API changes against actual Mongoose schemas (`src/models/`) and never report checks as passing unless executed after the final edit.

---

## Security Guidelines

- Treat `.env` as strictly confidential; never copy real secrets into `.env.example`, docs, or responses.
- Enforce server-side JWT verification and ownership checks on all protected/mutating endpoints.
- Use `security.md` as the reference for implemented controls vs. open security hardening items.
- Leverage installed skills in `.gemini/skills/` / `.agents/skills/` for React, Next.js, MongoDB, and security audits.
