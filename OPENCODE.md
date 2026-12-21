# OPENCODE.md — OpenCode Agent Instructions

This file defines execution, tooling, and verification rules for **OpenCode** agents working in this repository.

> **Primary Reference:** Always read and follow [AGENTS.md](./AGENTS.md) as the universal source of truth for project architecture, coding standards, and security policies.

---

## Agent Responsibilities

- Understand the existing Next.js 16 App Router + MongoDB/Mongoose + JWT architecture before proposing or applying edits.
- Keep changes minimal, localized, and consistent with existing JavaScript/JSX patterns (`@/` imports, component + CSS pairs).
- Protect application security, environment variables, and existing working configurations.

---

## Tool & Skills Usage

- **Codebase Inspection:** Search and read only the relevant files (`src/app/`, `src/components/`, `src/models/`, `src/lib/`) before editing.
- **Skills Discovery:** Use the installed skills in `.opencode/skills/` and `.agents/skills/` (including `vercel-react-best-practices`, `vercel-composition-patterns`, `web-design-guidelines`, `deploy-to-vercel`, `mongodb-schema-design`, `mongodb-query-optimizer`, `mongodb-connection`, and `security-audit`) whenever tasks touch those domains.
- **Shell Execution:** Prefer `npm run lint` and `npm run build` for verification; never run destructive commands or install unneeded packages.

---

## Task Execution Workflow

1. **Analyze:** Inspect target files, models, and API contracts.
2. **Plan:** Identify exact files to change without breaking existing public or dashboard routes.
3. **Implement:** Apply clean, lint-compliant edits.
4. **Verify:** Run `npm run lint` and/or `npm run build`, and confirm `.env` remains untouched and untracked.

---

## Security Rules

- Never expose secrets from `.env` in code, logs, or documentation.
- Never bypass `src/middleware.js` or weaken JWT/bcrypt/OTP validation.
- Never store or return unvalidated user input or stack traces in API responses.
