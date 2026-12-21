# Frontend Documentation (`docs/FRONTEND.md`)

## 1. Framework & Libraries

- **Next.js `16.2.2`** (App Router) & **React `19.2.4`**
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` in `src/app/globals.css`) combined with component-level CSS files.
- **Theme Tokens (`src/app/globals.css`):**
  - `--background`: `#020617` (Slate 950)
  - `--foreground`: `#f8fafc` (Slate 50)
  - `--accent`: `#6366f1` (Indigo 500)
- **Typography:** `Geist` and `Geist_Mono` loaded via `next/font/google` in `src/app/layout.js`.
- **Animations & UX:**
  - `lenis` (`SmoothScroll.jsx`) for smooth scrolling
  - `framer-motion` for transitions and interactive UI animations
  - `ogl` for WebGL visual effects
  - `react-icons`, `react-hot-toast`, and `sweetalert2` for icons, toasts, and confirmation dialogs

## 2. Pages & Routing

| Route | File | Purpose |
| :--- | :--- | :--- |
| `/` | `src/app/page.js` | Main portfolio (`PortfolioView`) |
| `/about`, `/experience`, `/skills`, `/projects`, `/services`, `/contact` | `src/app/*/page.js` | Section-focused routes rendering `PortfolioView` |
| `/resume` | `src/app/resume/page.js` | Public resume page |
| `/login` | `src/app/login/page.js` | Admin login (Password & Email OTP modes) |
| `/dashboard` | `src/app/dashboard/page.js` | Admin dashboard (Resume upload/delete + `ProjectManager`) |

## 3. Components (`src/components/`)

- **Layout & Navigation:** `Header.jsx`, `Footer.jsx`, `Movetotop.jsx`, `SmoothScroll.jsx`
- **Portfolio Sections:** `HeroSection.jsx`, `AboutMe.jsx`, `Experience.jsx`, `Skills.jsx`, `DevelopmentProcess.jsx`, `Projects.jsx`, `Services.jsx`, `Achievements.jsx`, `Contact.jsx`
- **UI & Admin:** `BorderGlow.jsx`, `ProjectManager.jsx`

## 4. SEO & Metadata

Configured in `src/app/layout.js`, `src/app/robots.js`, and `src/app/sitemap.js`:
- OpenGraph & Twitter card metadata targeting `https://subbiahportfolio.vercel.app`
- JSON-LD `Person` schema injected in `RootLayout`
- Dynamic `robots.txt` and `sitemap.xml`
