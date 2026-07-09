# Aurora — Premium Job Board (Frontend)

A polished, animated React frontend for a job board. Dark-first design with a
light theme, glassmorphism, aurora gradients, and scroll-reveal animations.
This is **phase 1 (frontend only)** using mock data — ready to connect to a
Node.js + MongoDB backend later.

## ✨ Highlights

- **Dark / light theme** with a toggle (remembers your choice, respects the OS)
- **Aurora hero** — animated gradient blobs, faint grid, rotating headline word
- **Animated counters** that count up when scrolled into view
- **Scroll-reveal** entrance animations (Intersection Observer, no libraries)
- **Glass cards** with gradient-border glow on hover
- **Infinite logo marquee**, category grid, animated CTA band
- **Smooth page transitions** between routes
- Fully **responsive** with a mobile slide-in menu
- Respects **`prefers-reduced-motion`**

## Pages

- **Home** (`/`) — hero + search, stats, categories, featured jobs, how-it-works, CTA
- **Browse Jobs** (`/jobs`) — search + filters (category, location, type), animated grid
- **Job Detail** (`/jobs/:id`) — banner, full description, sticky apply card, similar roles
- **Post a Job** (`/post-job`) — form that publishes a new listing instantly
- **Companies** (`/companies`) — every hiring company with an open-role count, linking into filtered results
- **Saved Jobs** (`/saved`) — jobs you've hearted, from the job cards or the job detail page

## Working actions

- **Post a Job** — the navbar button and homepage CTA open a real form (`/post-job`). Submitting
  validates the required fields, generates a new listing, and takes you straight to it.
- **Apply** — the "Apply now" button on a job's detail page opens a modal with a real form
  (name, email, resume link, note). Submissions are stored locally and confirmed on screen.
- **Save** — the heart icon on any job card, or the "Save job" button on the detail page,
  toggles a job in and out of your saved list. Saved jobs live at `/saved` and the count shows
  in the navbar.
- **Companies** — the navbar link now goes to a real `/companies` page listing every company
  with open roles; clicking one filters `/jobs` down to that company.

All of the above is powered by `src/context/JobsContext.jsx` and persisted to
`localStorage` in the browser — there's no backend yet, so posted jobs, saved jobs, and
applications are per-browser and reset if storage is cleared.

## Tech

React 18 · React Router 6 · Vite · pure modern CSS (custom properties,
`backdrop-filter`, gradient masks, keyframes) — **no CSS framework, no animation library.**

## Run it

You need [Node.js](https://nodejs.org) v18+.

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

### Production build

```bash
npm run build
npm run preview
```

## Structure

```
job-board-pro/
├─ index.html
├─ package.json
├─ vite.config.js
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ styles/global.css        # the whole design system
   ├─ context/
   │  ├─ ThemeContext.jsx      # dark/light theme
   │  └─ JobsContext.jsx       # jobs, saved jobs, applications (localStorage)
   ├─ hooks/
   │  ├─ useReveal.js          # scroll-reveal
   │  └─ useCountUp.js         # animated counters
   ├─ data/jobs.js             # mock data — 28 seeded roles (swap for API later)
   ├─ components/              # Navbar, Footer, JobCard, Reveal, ThemeToggle, Marquee, ScrollToTop, ApplyModal
   └─ pages/                   # Home, Jobs, JobDetail, PostJob, Companies, SavedJobs, NotFound
```

## Connecting a backend later

Replace the import in the pages:

```js
// import { jobs } from '../data/jobs.js'
const res = await fetch('http://localhost:5000/api/jobs')
const jobs = await res.json()
```

Suggested routes: `GET /api/jobs`, `GET /api/jobs/:id`, `POST /api/jobs`,
`POST /api/jobs/:id/apply`.