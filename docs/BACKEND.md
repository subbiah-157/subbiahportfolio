# Backend Documentation (`docs/BACKEND.md`)

## 1. Overview

The backend is implemented using **Next.js App Router Route Handlers** under `src/app/api/`, connecting to **MongoDB** via Mongoose (`src/lib/db.js`).

## 2. Database Connection (`src/lib/db.js`)

```js
export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGO_URI);
};
```

Every Route Handler that accesses MongoDB calls `await connectDB()` before querying models.

## 3. Authentication & Session Flow

1. **Password Login (`POST /api/auth/login`):**
   - Normalizes `email` (`trim().toLowerCase()`), finds `User`, verifies password with `bcryptjs.compare`.
   - Signs a 1-day JWT (`{ email, name }`) with `process.env.JWT_SECRET` and sets `token` cookie (`httpOnly: true`).
2. **OTP Login (`POST /api/auth/send-otp` & `POST /api/auth/verify-otp`):**
   - `send-otp` checks that `User` exists, generates a 6-digit OTP valid for 2 minutes in `otpStore` (`src/lib/otpStore.js`), and sends it via `nodemailer` (Gmail).
   - `verify-otp` validates the OTP, deletes it from `otpStore`, signs a 1-day JWT (`{ email }`), and sets the `token` cookie.
3. **Session Inspection (`GET /api/auth/me`):**
   - Reads `token` cookie, verifies with `jwt.verify`, fetches `User` (`.lean()`), checks if a `Resume` exists, and returns `{ user: { _id, name, email, hasResume } }`.
4. **Logout (`GET /api/auth/logout`):**
   - Clears the `token` cookie by expiring it immediately.

## 4. Middleware (`src/middleware.js`)

- Protects `/dashboard/:path*` by checking for the presence of the `token` cookie and redirecting unauthenticated requests to `/login`.

## 5. External Integrations

- **Nodemailer (Gmail):** Used in `/api/auth/send-otp` and `/api/contact` with `service: "gmail"` and `EMAIL_USER` / `EMAIL_PASS`.
- **Google Sheets:** `/api/contact` posts form submissions (`name`, `email`, `subject`, `service`, `message`) as JSON to `process.env.GOOGLE_SHEET`. Errors from the sheet webhook are caught so email delivery still proceeds.
