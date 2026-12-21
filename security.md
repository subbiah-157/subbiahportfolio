# Security Architecture & Posture (`security.md`)

This document describes the **actual implemented security controls** in `my-portfolio` alongside **recommended security improvements** identified from inspecting the source code. Unimplemented controls are explicitly marked as **Recommended / Not Yet Implemented**.

---

## 1. Security Architecture Overview

- **Public Surface:** Portfolio pages (`/`, `/about`, `/projects`, `/services`, `/skills`, `/experience`, `/contact`, `/resume`), public read endpoints (`/api/projects`, `/api/projects/[id]` GET, `/api/projects/image/[id]`, `/api/resume/view`), and contact submission (`POST /api/contact`).
- **Protected Surface:** Admin dashboard (`/dashboard`) and authenticated user/resume endpoints (`/api/auth/me`, `/api/auth/upload-resume`, `/api/auth/delete-resume`).
- **Authentication:** Two login modes on `/login`:
  1. Email + Password (`POST /api/auth/login`)
  2. Email + 6-digit OTP (`POST /api/auth/send-otp` → `POST /api/auth/verify-otp`)

---

## 2. Authentication & Authorization

### Implemented
- **Route Middleware (`src/middleware.js`):** Matches `/dashboard/:path*` and redirects to `/login` if the `token` cookie is missing.
- **Dashboard User Check (`src/app/dashboard/page.js`):** Calls `GET /api/auth/me` on mount and redirects to `/login` if the response is not `ok`.
- **Token-Protected Endpoints:**
  - `GET /api/auth/me` verifies `token` cookie with `jwt.verify(token, process.env.JWT_SECRET)` and looks up `User` by `decoded.email`.
  - `POST /api/auth/upload-resume` verifies `token` cookie and scopes the `Resume` document to `user._id`.
  - `DELETE /api/auth/delete-resume` verifies `token` cookie and deletes only the `Resume` belonging to `user._id`.

### Recommended / Gaps Identified
- **Unauthenticated Project Mutations:** `POST /api/projects` (`src/app/api/projects/route.js`), `PUT /api/projects/[id]`, and `DELETE /api/projects/[id]` (`src/app/api/projects/[id]/route.js`) do **not** currently verify the `token` cookie or `JWT_SECRET`. `POST /api/projects` trusts `userId` from `FormData` directly. **Recommendation:** Enforce `jwt.verify` on `POST`, `PUT`, and `DELETE` project routes and derive `userId` from the verified user rather than client `FormData`, plus verify `project.userId.equals(user._id)` before `PUT`/`DELETE`.
- **Middleware Signature Verification:** `src/middleware.js` only checks `req.cookies.get("token")?.value` for presence, not cryptographic validity. **Recommendation:** Verify JWT signature in middleware (using `jose`, which supports the Edge runtime) or rely on strict server-side verification on every API route.

---

## 3. JWT Implementation & Cookie Handling

### Implemented
- Tokens are signed with `jsonwebtoken` using `process.env.JWT_SECRET` and `{ expiresIn: "1d" }`.
- `POST /api/auth/login` sets `token` cookie with `{ httpOnly: true }`.
- `POST /api/auth/verify-otp` sets `token` cookie with `{ httpOnly: true, secure: false, sameSite: "lax" }`.
- `GET /api/auth/logout` clears `token` by setting `expires: new Date(0)`.

### Recommended
- Set `secure: process.env.NODE_ENV === "production"` and `sameSite: "lax"` consistently on **both** `/api/auth/login` and `/api/auth/verify-otp` (and `/api/auth/logout`). Currently `verify-otp` hardcodes `secure: false` and `login` omits `secure` and `sameSite`.
- Use a cryptographically strong `JWT_SECRET` (at least 32+ random bytes) and rotate it if compromised.

---

## 4. Password Hashing, OTP & Seed Script

### Implemented
- `POST /api/auth/login` compares plaintext password against `user.password` using `bcryptjs` (`bcrypt.compare`).
- `src/seed.js` hashes the initial password with `bcrypt.hash(..., 10)`.
- `POST /api/auth/send-otp` generates a 6-digit OTP (`Math.floor(100000 + Math.random() * 900000)`) with a 2-minute expiration (`Date.now() + 2 * 60 * 1000`), stored in `src/lib/otpStore.js` (an in-memory `Map`).
- `POST /api/auth/verify-otp` deletes the OTP on expiry or successful verification.

### Recommended
- **OTP Storage in Production:** `otpStore` is an in-memory `Map`. In serverless deployments (e.g., Vercel), `send-otp` and `verify-otp` may execute on different instances, causing OTP lookup failures. **Recommendation:** Store OTPs (hashed) in MongoDB with a TTL index or Redis.
- **OTP Generation & Brute-Force Protection:** Replace `Math.random()` with `crypto.randomInt(100000, 1000000)` and add maximum attempt limits (e.g., 5 failed attempts invalidates the OTP).

---

## 5. Environment Variable Protection

### Implemented
- `.env` and `.env*` are ignored in `.gitignore`.
- No `NEXT_PUBLIC_*` secrets are exposed in client components.
- `.env.example` provides safe placeholder values.

### Rules
- Never commit `.env` or `.env.local`.
- Never copy real credentials into Markdown docs, logs, or `.env.example`.

---

## 6. MongoDB Security

### Implemented
- Connection via `mongoose.connect(process.env.MONGO_URI)` in `src/lib/db.js`.
- `User` schema normalizes `email` (`lowercase: true, trim: true, unique: true`).

### Recommended
- Use a dedicated MongoDB Atlas database user with least-privilege permissions (`readWrite` on the portfolio database only).
- Restrict MongoDB Atlas Network Access (IP allowlist or VPC peering where applicable).
- Avoid `...body` mass-assignment in `PUT /api/projects/[id]` (`updateData = { ...body, ... }`); explicitly whitelist allowed fields (`title`, `description`, `techStack`, `githubUrl`, `liveUrl`, `status`, `categories`, `isActive`).

---

## 7. Input Validation, XSS, CSRF & Injection Prevention

### Implemented
- React automatically escapes JSX text content.
- `User` queries use parameterized Mongoose filters (`{ email: ... }`).

### Recommended
- **Schema Validation:** Add server-side validation (e.g., `zod`) for `/api/contact`, `/api/auth/login`, `/api/auth/send-otp`, `/api/auth/verify-otp`, and `/api/projects/**`.
- **HTML Email Injection:** `src/app/api/contact/route.js` interpolates `name`, `email`, `subject`, `service`, and `message` directly into HTML email templates. **Recommendation:** Escape HTML entities before interpolating user-supplied strings into Nodemailer `html` templates.
- **JSON-LD Script:** `src/app/layout.js` uses `dangerouslySetInnerHTML` only with a static `personSchema` object serialized via `JSON.stringify` (low risk, no user input).
- **CSRF:** Setting `sameSite: "lax"` on all auth cookies mitigates basic CSRF; for stricter protection on state-changing routes, validate `Origin` / `Referer` headers.

---

## 8. CORS, Rate Limiting & HTTP Security Headers

### Current State (Not Implemented)
- **CORS:** Default Next.js same-origin behavior; no custom CORS headers configured.
- **Rate Limiting:** No rate limiting is currently implemented on `/api/auth/login`, `/api/auth/send-otp`, `/api/auth/verify-otp`, or `/api/contact`.
- **HTTP Security Headers:** `next.config.mjs` is currently empty (`const nextConfig = {};`).

### Recommended
- Add rate limiting (e.g., Upstash Redis / Vercel WAF / IP-based throttling) on `/api/auth/*` and `/api/contact` to prevent brute-force attacks and email/sheet spam.
- Configure security headers in `next.config.mjs` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Content-Security-Policy`).

---

## 9. File Upload Security

### Implemented
- `POST /api/auth/upload-resume` and `POST /api/projects` / `PUT /api/projects/[id]` store uploaded files as `Buffer` in MongoDB (`Resume.data`, `Project.image.data`).
- `GET /api/projects/image/[id]` serves images with `Cache-Control: public, max-age=31536000`.
- `GET /api/resume/view` serves resumes with `Content-Disposition: inline; filename="..."`.

### Recommended
- **Validate File Type & Size:** Enforce strict MIME-type allowlists (e.g., `application/pdf` for resumes; `image/png`, `image/jpeg`, `image/webp` for project images) and maximum file size limits (well below MongoDB's 16 MB BSON limit, e.g., 5 MB).
- **Sanitize Filenames:** Sanitize `file.name` before using it in `Content-Disposition` headers to prevent header injection.
- **SVG Caution:** Avoid serving user-uploaded `image/svg+xml` inline, as SVGs can contain executable `<script>` tags.

---

## 10. Email & Google Apps Script Integration Security

### Implemented
- Gmail credentials (`EMAIL_USER`, `EMAIL_PASS`) and `GOOGLE_SHEET` webhook URL are read from `process.env` on the server only.
- Google Sheet errors in `POST /api/contact` are caught and logged without crashing the email flow.

### Recommended
- Use a dedicated Gmail App Password (with 2FA enabled on the Google account) or a transactional email provider (Resend / Postmark / SendGrid).
- Guard `fetch(process.env.GOOGLE_SHEET, ...)` with a check that `process.env.GOOGLE_SHEET` is defined, and consider adding a shared secret token in the Apps Script payload so unauthorized callers cannot post directly to the sheet endpoint if the URL leaks.

---

## 11. Dependency, Logging & Error Handling Security

### Implemented
- `npm` packages are tracked in `package-lock.json`.
- API routes catch errors and return generic JSON error messages (`"Server error"`, `"Upload failed"`, etc.) rather than raw stack traces.

### Recommended
- Run `npm audit` regularly and keep `next`, `mongoose`, `jsonwebtoken`, `bcryptjs`, and `nodemailer` updated.
- Avoid logging sensitive request bodies or tokens via `console.error` in production.

---

## 12. Security Testing Checklist & Incident Response

### Pre-Release Security Checklist
- [ ] `.env` is not tracked in Git (`git status` shows clean).
- [ ] `npm audit` has no unresolved critical/high vulnerabilities.
- [ ] All mutating API routes verify JWT + ownership.
- [ ] Auth cookies use `httpOnly: true`, `secure: true` (in production), `sameSite: "lax"`.
- [ ] File uploads validate MIME type and max size.
- [ ] Rate limiting is active on `/api/auth/*` and `/api/contact`.

### Incident Response & Credential Rotation
If any secret is suspected exposed:
1. **MongoDB (`MONGO_URI`):** Rotate the database user password in MongoDB Atlas immediately.
2. **JWT (`JWT_SECRET`):** Generate a new random secret and update Vercel environment variables (invalidates all active sessions).
3. **Gmail (`EMAIL_PASS`):** Revoke the compromised App Password in Google Account Security and generate a new one.
4. **Google Sheets (`GOOGLE_SHEET`):** Redeploy the Google Apps Script web app or disable the old deployment URL.
