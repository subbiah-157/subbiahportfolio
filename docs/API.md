# API Reference (`docs/API.md`)

All endpoints are Next.js App Router Route Handlers under `src/app/api/`.

---

## 1. Authentication & Resume Admin Endpoints

### `POST /api/auth/login`
Authenticates an admin user with email and password.
- **Request Body (JSON):** `{ "email": string, "password": string }`
- **Responses:**
  - `200`: `{ "message": "Login success" }` + sets `httpOnly` `token` cookie (1d expiry)
  - `400`: `{ "error": "User not found" }` or `{ "error": "Wrong password" }`

### `POST /api/auth/send-otp`
Sends a 6-digit OTP (valid 2 minutes) to an existing user's email.
- **Request Body (JSON):** `{ "email": string }`
- **Responses:**
  - `200`: `{ "message": "OTP sent to email 📧" }`
  - `400`: `{ "error": "User not found" }`
  - `500`: `{ "error": "Failed to send OTP" }`

### `POST /api/auth/verify-otp`
Verifies the OTP and issues a JWT session cookie.
- **Request Body (JSON):** `{ "email": string, "otp": string }`
- **Responses:**
  - `200`: `{ "message": "Login success" }` + sets `httpOnly` `token` cookie
  - `400`: `{ "error": "OTP not found" | "OTP expired" | "Invalid OTP" }`

### `GET /api/auth/me` *(Protected: JWT cookie)*
Returns the authenticated user profile and resume presence flag.
- **Responses:**
  - `200`: `{ "user": { "_id": string, "name": string, "email": string, "hasResume": boolean } }`
  - `401`: `{ "error": "Unauthorized" | "Invalid token" }`
  - `404`: `{ "error": "User not found" }`
  - `500`: `{ "error": "Server error" }`

### `GET /api/auth/logout`
Clears the `token` cookie.
- **Responses:** `200`: `{ "message": "Logged out" }`

### `POST /api/auth/upload-resume` *(Protected: JWT cookie)*
Replaces the authenticated user's stored resume in MongoDB.
- **Request Body (`multipart/form-data`):** `file` (binary file)
- **Responses:**
  - `200`: `{ "message": "Resume uploaded" }`
  - `400`: `{ "error": "No file uploaded" }`
  - `401`: `{ "error": "Unauthorized" }`
  - `404`: `{ "error": "User not found" }`

### `DELETE /api/auth/delete-resume` *(Protected: JWT cookie)*
Deletes the authenticated user's stored resume.
- **Responses:**
  - `200`: `{ "message": "Resume deleted successfully ✅" }`
  - `401`: `{ "error": "Unauthorized" }`
  - `404`: `{ "error": "User not found" | "No resume to delete" }`
  - `500`: `{ "error": "Server error" }`

---

## 2. Public Resume Endpoint

### `GET /api/resume/view`
Streams the most recently uploaded resume inline.
- **Responses:**
  - `200`: Binary file stream with `Content-Type` and `Content-Disposition: inline; filename="..."`
  - `404`: `"No resume found"`
  - `500`: `"Server error"`

---

## 3. Projects Endpoints

### `GET /api/projects`
Returns all projects sorted by `createdAt` ascending.
- **Responses:**
  - `200`: JSON array of `Project` documents
  - `500`: `{ "error": "Failed to fetch projects" }`

### `POST /api/projects`
Creates a new project with a binary image upload. *(Note: See `security.md` regarding adding JWT enforcement here.)*
- **Request Body (`multipart/form-data`):** `userId`, `image` (file), `title`, `description`, `techStack` (comma-separated), `githubUrl`, `liveUrl`, `status`, `isActive`, `categories` (comma-separated)
- **Responses:**
  - `200`: `{ "message": "Project created successfully", "project": ... }`
  - `400`: `{ "error": "User ID is required" | "Image required" }`
  - `500`: `{ "error": "Upload failed" }`

### `GET /api/projects/[id]`
Fetches a single project by MongoDB `_id`.
- **Responses:** `200` (Project JSON), `404` (`{ "error": "Project not found" }`), `500`

### `PUT /api/projects/[id]`
Updates a project via either `application/json` (metadata only) or `multipart/form-data` (metadata + optional `image`). *(Note: See `security.md` regarding adding JWT enforcement here.)*
- **Responses:** `200` (`{ "message": "Project updated successfully", "project": ... }`), `404`, `500`

### `DELETE /api/projects/[id]`
Deletes a project by `_id`. *(Note: See `security.md` regarding adding JWT enforcement here.)*
- **Responses:** `200` (`{ "message": "Deleted successfully" }`), `500`

### `GET /api/projects/image/[id]`
Streams a project's binary image (`Buffer`) with `Cache-Control: public, max-age=31536000`.
- **Responses:** `200` (binary image), `404` (`"Image not found"`), `500` (`"Server Error"`)

---

## 4. Contact Endpoint

### `POST /api/contact`
Logs a contact submission to Google Sheets (`GOOGLE_SHEET`) and sends notification + auto-reply emails via Gmail (`EMAIL_USER`, `EMAIL_PASS`).
- **Request Body (JSON):** `{ "name": string, "email": string, "subject": string, "service": string, "message": string }`
- **Responses:**
  - `200`: JSON success response
  - `500`: JSON error response on mail failure
