# Development Workflow (`docs/DEVELOPMENT_WORKFLOW.md`)

## 1. Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   - Copy `.env.example` to `.env` (if `.env` does not exist) and fill in valid credentials.
3. (Optional) Seed an initial admin user:
   - Temporarily set `name`, `email`, and password in `src/seed.js`, run `node src/seed.js`, then clear the credentials from `src/seed.js` before committing.
4. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

---

## 2. Quality & Verification Commands

Run these before committing or opening a PR:

```bash
npm run lint
npm run build
```

---

## 3. Git Workflow

- Keep `.env`, `.env.local`, `node_modules/`, and `.next/` untracked.
- Keep commits focused by feature or fix.
- Update `docs/*.md`, `AGENTS.md`, or `security.md` whenever you modify API routes, database models, environment variables, or authentication logic.

---

## 4. Working with AI Coding Agents

- **Universal Rules:** `AGENTS.md`
- **Agent Entrypoints:** `CLAUDE.md`, `GEMINI.md`, `OPENCODE.md`
- **Installed Skills (`.agents/skills/`):**
  - Frontend & UI: `vercel-react-best-practices`, `vercel-composition-patterns`, `web-design-guidelines`
  - Deployment: `deploy-to-vercel`
  - Database: `mongodb-schema-design`, `mongodb-query-optimizer`, `mongodb-connection`
  - Security: `security-audit`
