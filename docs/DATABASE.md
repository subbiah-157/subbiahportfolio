# Database Documentation (`docs/DATABASE.md`)

## 1. Database Engine & ODM

- **Database:** MongoDB
- **ODM:** Mongoose `^9.4.1`
- **Connection Helper:** `src/lib/db.js` (`connectDB()`)

## 2. Mongoose Models (`src/models/`)

### `User` (`src/models/User.js`)
| Field | Type | Constraints / Options |
| :--- | :--- | :--- |
| `name` | `String` | `required: true` |
| `email` | `String` | `unique: true`, `lowercase: true`, `trim: true` |
| `password` | `String` | Hashed via `bcryptjs` |

### `Project` (`src/models/Project.js`)
Timestamps enabled (`{ timestamps: true }`).

| Field | Type | Constraints / Default |
| :--- | :--- | :--- |
| `userId` | `ObjectId` (`ref: "User"`) | `required: true` |
| `title` | `String` | `required: true` |
| `description` | `String` | Optional |
| `techStack` | `[String]` | Array of technology names |
| `githubUrl` | `String` | Optional |
| `liveUrl` | `String` | Optional |
| `image` | `{ data: Buffer, contentType: String, fileName: String }` | Binary image storage |
| `status` | `String` | `enum: ["completed", "ongoing", "not_started"]`, default `"not_started"` |
| `categories` | `[String]` | `enum: ["web", "mobile", "software"]`, default `["web"]` |
| `isActive` | `Boolean` | Default `true` |

### `Resume` (`src/models/Resume.js`)
Timestamps enabled (`{ timestamps: true }`).

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `userId` | `ObjectId` (`ref: "User"`) | `required: true` |
| `fileName` | `String` | Original uploaded filename |
| `contentType` | `String` | MIME type (e.g., `application/pdf`) |
| `data` | `Buffer` | Binary file data |

## 3. Seeding (`src/seed.js`)

`src/seed.js` is a standalone script (`dotenv.config()`) that connects to `MONGO_URI`, hashes a password with `bcryptjs`, and creates an initial `User` if one does not already exist for that email.

## 4. Performance & Indexing Notes

- Binary buffers (`Project.image.data`, `Resume.data`) are stored inside MongoDB documents (subject to MongoDB's 16 MB BSON document limit).
- `GET /api/auth/me` uses `.lean()` on `User` and `.select("_id")` on `Resume` to avoid loading binary buffers unnecessarily.
- Recommended indexes for scale: index `Project.userId` and `Resume.userId`, and exclude `image.data` when listing projects in `GET /api/projects` (serve images via `/api/projects/image/[id]`).
