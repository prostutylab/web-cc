# BUP Career Club — Codebase Guide for Claude

This file is the authoritative reference for every Claude session working in this repo.
Read it fully before making any changes.

---

## 1. Project Overview

**BUP Career Club** is the official website of Bangladesh University of Professionals' Career Club.
It is a public-facing marketing + admin portal that:
- Showcases club events, members, and alumni
- Publishes job listings (stored in our own database)
- Accepts event registrations and Board-In (membership) applications
- Provides a protected admin panel for content management

**Live domain:** `https://bupcareerclub.com`

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 — App Router |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 (PostCSS, no config file) |
| ORM | Prisma 7 with `@prisma/adapter-pg` (PostgreSQL) |
| Auth | Supabase Auth via `@supabase/ssr` |
| Image CDN | ImageKit (`ik.imagekit.io/byifopar1n/...`) |
| Icons | `lucide-react` + `react-icons/fa6` |
| Package manager | npm |

---

## 3. Repository Structure

```
cc-web/
├── prisma/
│   ├── schema.prisma          # DB models: Member, Job, Registration, Coupon, BoardInRegistration
│   └── migrations/
├── public/
│   ├── affiliations/          # Partner logos (SVG/PNG)
│   │   └── signature/         # bmtf.png, fit-elegance.png, study-in.png
│   ├── homepage/              # cc-image.jpg, hero.png
│   └── logo.png, favicon.svg
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── layout.tsx         # Root layout — MotionProvider, Navbar, Footer (footer hidden on /admin)
│   │   ├── globals.css        # ⚑ DESIGN SYSTEM — single source of truth
│   │   ├── page.tsx           # Homepage: HeroSection + EventsSection + Affiliation
│   │   ├── api/
│   │   │   ├── members/       # GET — paginated, filterable member list
│   │   │   ├── alumni/        # GET — paginated alumni
│   │   │   ├── register/      # POST — event registration
│   │   │   ├── validate-coupon/ # POST — coupon code lookup
│   │   │   └── boardin/       # POST /register, POST /upload-cv
│   │   ├── admin/             # Protected admin panel (Supabase auth gate)
│   │   ├── events/            # career-fest, career-edge, board-in, mic
│   │   ├── jobs/              # Job listings + detail pages
│   │   ├── members/           # Public members page
│   │   ├── alumni/            # Public alumni page
│   │   └── about/
│   ├── components/            # Shared/reusable components
│   │   ├── Navbar.tsx         # ⚑ Floating dark glass navbar + accessible mobile menu (client)
│   │   ├── Footer.tsx         # Server component, columns + contact + copyright
│   │   ├── HideOnPaths.tsx    # Client wrapper that hides children under given path prefixes
│   │   ├── MotionProvider.tsx # Framer Motion reduced-motion config
│   │   ├── ui/                # Design-system components (Button, Badge, Card, Chip, ...)
│   │   ├── MemberCard.tsx
│   │   ├── EventCard.tsx
│   │   ├── JobList.tsx
│   │   ├── Pagination.tsx
│   │   ├── ScrollingRow.tsx   # Infinite scroll animation row
│   │   ├── LogoCard.tsx       # Logo card inside ScrollingRow
│   │   ├── InputField.tsx
│   │   └── MembersPage.tsx    # Client component for /members
│   ├── content/
│   │   └── educationFest.ts   # ALL text/data for the Education Fest page (days, sessions, sponsors, recap, gallery)
│   ├── sections/
│   │   ├── home/
│   │   │   ├── hero.tsx       # Dark hero: headline + "For Students" / "For Recruiters" buttons
│   │   │   ├── offers.tsx     # Three student cards overlapping the hero
│   │   │   ├── featuredEvent.tsx # Upcoming/latest event, from lib/events.ts
│   │   │   ├── cvBankPromo.tsx   # Talent Hub promo + stat tiles (CountUp)
│   │   │   ├── events.tsx     # Homepage events grid
│   │   │   ├── affiliation.tsx # Signature partners + scrolling partner logos
│   │   │   └── partnerCta.tsx  # "Partner with us" block (id="partner")
│   │   └── fests/             # education-fest/ sections (live). career-fest/ is old 2025 code, unused.
│   ├── lib/
│   │   ├── events.ts          # EVENTS list + status/date helpers: single source for event names, text, images, status badges
│   │   ├── departments.ts     # BUP_DEPARTMENTS (CV form options) and DEPARTMENT_COUNT (home stat)
│   │   ├── jobs.ts            # Job rules: open/closed, New/Closing soon badges, deadlines, URL filters, apply-link check, similar jobs
│   │   ├── site.ts            # NAV_LINKS, CONTACT, SOCIAL_LINKS, primary/secondary actions: single source for nav + footer
│   │   ├── cn.ts              # class-name joiner
│   │   ├── rateLimit.ts       # best-effort in-memory per-IP rate limit for public API routes
│   │   ├── uploads.ts         # file-type detection by bytes, server-chosen storage names
│   │   ├── prisma.ts          # Prisma singleton with PrismaPg adapter
│   │   └── members.ts         # Member/alumni queries + sorting (source of truth), getCurrentPresident
│   ├── utils/
│   │   ├── jobs.ts            # formatWorkMode, formatJobType
│   │   └── supabase/          # client.ts, server.ts, admin.ts, middleware.ts
│   └── generated/
│       └── prisma/            # Auto-generated Prisma client — DO NOT EDIT
├── CLAUDE.md                  # This file
├── next.config.ts
├── prisma.config.ts
└── middleware.ts              # Supabase session refresh + admin route protection
```

---

## 4. Design System

**`src/app/globals.css` is the single source of truth.** Never hard-code raw hex values or arbitrary CSS outside of it unless you have a specific reason.

### 4.1 Fonts

| Variable / Class | Font | Use |
|---|---|---|
| `font-sans` (default) | Geist | Body text, UI labels, nav, captions |
| `font-heading` / applied to h1–h6 | Montserrat | All headings, card titles, section titles |
| `font-display` (CSS class) | Raleway | Hero display text, large decorative headings |

**Rule:** Never import or reference any font not in this list.

### 4.2 Color Tokens

| Token | Value | Usage |
|---|---|---|
| `--primary` / `text-primary` / `bg-primary` | `#1565d8` | Buttons, links, accents (white text on it is 5.4:1, AA) |
| `--primary-hover` / `bg-primary-hover` | `#104fb0` | Hover state for primary |
| `--color-primary-bright` | `#1877f2` | Original bright blue. Decoration only, never behind text (4.2:1 with white fails AA) |
| `--accent` / `bg-accent` | `#1c9090` | Logo teal. Fills and large decoration only |
| `--accent-strong` / `text-accent-strong` | `#137373` | Teal safe for text and buttons |
| `bg-ink` | `#020c2b` | Very dark navy sections (event pages) |
| `text-on-dark-muted` | `#94a3b8` | Secondary text on `ink` / `secondary` backgrounds. NEVER use `text-muted` or `text-subtle` on dark backgrounds (they are dark greys for white backgrounds) |
| `--primary-light` | `#4a9eff` | Light accents, dark-section borders |
| `--secondary` / `bg-secondary` | `#0b2630` | Dark backgrounds, secondary buttons |
| `--secondary-light` | `#0d2040` | Hero background base |
| `--surface` | `#ffffff` | Cards, panels |
| `--surface-muted` | `#f8fafc` | Alternate row backgrounds |
| `--surface-subtle` | `#f1f5f9` | Light section backgrounds |
| `--text-heading` / `text-heading` | `#0f172a` | All h1–h6 text |
| `--text-body` / `text-body` | `#334155` | Body paragraphs |
| `--text-muted` / `text-muted` | `#475569` | Secondary descriptions |
| `--text-subtle` / `text-subtle` | `#5b6b82` | Hints and captions (5.4:1 on white) |
| `--border` | `#e2e8f0` | Default borders |
| `--success` | `#166534` | Success states |
| `--error` | `#b91c1c` | Error states |
| `--warning` | `#92400e` | Warning states |

### 4.2a How tokens are defined

Colors live ONCE in `@theme static { --color-* }` in `globals.css`; the `:root` variables (`--primary`, ...) are aliases. Change a color only there. Never write `bg-[#1877f2]` style arbitrary hex classes for brand colors: use `bg-primary`, `bg-secondary`, `text-primary-light`, etc. Every text/background pair must meet WCAG AA (4.5:1). Never put text on `primary-bright` or `accent`.

Headings inside a `.text-white` or `.on-dark` ancestor inherit its color (base-layer rule). Use `.on-dark` on any navy or blue section whose text is light.

Type scale: `text-micro` (11px, smallest allowed), `text-display`, `text-h1`..`text-h4` (fluid), or the classes `.heading-display`, `.heading-1`..`.heading-4`. Do not add one-off sizes like `text-[13px]`.

Shared components are in `src/components/ui/`: Button, Badge, Card, Chip, Container, SectionHeading, Skeleton, EmptyState, PageHero. Use them for new work. All interactive ones are at least 44px tall. In development, `/styleguide` shows them all.

Motion: `globals.css` turns off CSS animation under `prefers-reduced-motion`, and `MotionProvider` (root layout) does the same for Framer Motion. Any new JS-driven animation or counter must check `useReducedMotion()`.

### 4.3 Shadows

Use CSS variable shadows, not raw Tailwind `shadow-*`:

| Variable | Use case |
|---|---|
| `var(--shadow-sm)` | Card at rest |
| `var(--shadow-md)` | Card hover / elevated |
| `var(--shadow-lg)` | Modals, dropdowns |
| `var(--shadow-xl)` | Hero cards, popovers |
| `var(--shadow-primary)` | Blue-glowing primary emphasis |

### 4.4 Radii

| Variable | px | Use |
|---|---|---|
| `--radius-sm` | 6px | Badges, tags |
| `--radius-md` | 10px | Inputs, small cards |
| `--radius-lg` | 14px | Standard cards |
| `--radius-xl` | 20px | Featured cards, sections |
| `--radius-2xl` | 28px | Hero cards, large containers |
| `--radius-full` | 9999px | Pills, avatars |

### 4.5 Transitions

| Variable | Duration | Use |
|---|---|---|
| `--transition-fast` | 150ms ease | Hover color changes |
| `--transition-base` | 250ms ease | Layout shifts, transforms |
| `--transition-slow` | 350ms ease | Page transitions |

### 4.6 Utility Classes

Defined in globals.css. Use these in components:

- `.section` — `py-[5rem] lg:py-[7rem]`
- `.container-content` — `max-w-[1280px] mx-auto px-4 sm:px-8`
- `.section-label` — small uppercase eyebrow label (Geist, 11px, primary color)
- `.card` — standard white card with border + hover lift
- `.card-glass` — frosted glass card for dark sections
- `.btn-primary` — primary pill button
- `.btn-outline` — outlined pill button

---

## 5. Key Architecture Decisions

### Navbar and Footer
- The global `Navbar` (in layout.tsx) shows on every page including `/`, and returns `null` only under `/admin`. The home hero has no navbar of its own.
- Talent Hub is the primary button, Job Portal the outline one. Each shows once: in the bar from `sm` up, inside the menu below `sm`.
- The mobile menu has a backdrop, Escape to close, a focus trap, `aria-expanded`, and closes on route change. Keep those when editing it.
- Nav links, contact details and social links live in `src/lib/site.ts`. Do not hard-code them elsewhere.
- The `Footer` is a server component. `HideOnPaths` hides it on `/admin`.
- Loading states use `PageSkeleton` / `Skeleton` in `loading.tsx` files. They fade in after 150ms. Do not add full-screen "Loading..." overlays.

### Auth
- **Supabase Auth** protects `/admin/*` routes via `middleware.ts`.
- Use `createClient()` from `@/utils/supabase/server` in Server Components.
- Use `createClient()` from `@/utils/supabase/client` in Client Components.

### Data Fetching
- Admin pages fetch directly from Prisma (Server Components — no API round-trip).
- Public pages fetch from API routes (`/api/members`, `/api/alumni`).
- Jobs are read from our own database with Prisma (`src/app/jobs/page.tsx`, `/api/jobs`). The old external server is no longer used.

### Home page rules
- `src/app/page.tsx` is rebuilt every 5 minutes (`revalidate = 300`) so the featured event status stays fresh. It reads no database data (the old "Latest jobs" strip was removed on request).
- Event names, descriptions, images, dates and status come from `src/lib/events.ts`. Add a status or date there only when it is real. The badge appears only when data supports it.
- Stats must be real. The department number comes from `DEPARTMENT_COUNT`. Do not hard-code new numbers. "2000+ students placed" is unverified and awaits confirmation from the club.
- Counters use `CountUp`, which respects reduced motion. The real number is always in the HTML.
- Job and company logos use `CompanyLogo` (falls back to an initial; non-SVG logos go through Next's image proxy so visitors' browsers do not contact third-party sites).
- `/styleguide` is a dev-only page; `next.config.ts` rewrites it to a real 404 in production.
- Dev tip: if CSS changes do not show up, stop `next dev`, delete `.next/dev/cache`, and start it again (a stale Turbopack cache once served old colors).

### Event pages (no database; events are typed files)
- The list of events, their canonical names, text, images, dates and status live in `src/lib/events.ts`. **Always use `event.name`** (never type "Career and Education Fest" or "Career Edge" by hand). Canonical: "BUP Career & Education Fest", "BUP Career Edge", "Board-In", "MIC: Make It Count".
- Status (`upcoming`, `ongoing`, `completed`, `registration-open`, `registration-closed`) is computed from real dates or a registration flag. No data means no badge, and the event goes under "More events", never guessed.
- The Education Fest page reads everything from `src/content/educationFest.ts`. When the fest is `completed` the page shows a recap (no countdown, past tense); before the end it shows the countdown and future-tense text. An empty `gallery`, `speakers` or schedule day hides that part instead of showing a placeholder. For the next edition, copy that file.
- The fest page is rebuilt hourly (`revalidate = 3600`) so it switches state by itself. `/events` and `/events/mic` rebuild every 5 minutes.
- MIC price and early-bird deadline come from `src/lib/mic.ts` (same source as the register form and API).
- Facts marked `UNVERIFIED` in `educationFest.ts` (40+ organisations, 2000+ students) need the club to confirm real numbers; the word is never shown on the page.
- Dark event sections use `bg-ink` and `text-on-dark-muted`, never `text-muted` / `text-subtle`.
- `overflow-x: clip` on `body` stops sideways scrolling caused by off-screen animation start positions.
- Unused old code: `src/sections/home/upcomingEvent.tsx` and `src/sections/fests/career-fest/`.

### Jobs
- All job rules live in `src/lib/jobs.ts`. Do not re-implement them in pages. `activeJobWhere()` is the filter for "still open" and must be used by every public query (list, home strip, similar jobs, `/api/jobs`).
- **Open** means no deadline, or a deadline that has not passed (deadlines exist only if the optional column does; today no job is ever closed). Closed jobs disappear from lists but their own page still opens and says "This job is closed" (and is `noindex`). A job with no deadline is never hidden automatically; if it is older than 90 days its page warns it may be closed.
- **Badges** come from real dates only: New (added within 7 days), Closing soon (deadline within 3 days), Closed.
- `/jobs` filters (`?q=&type=&mode=&location=&page=`) are read on the server by `parseJobsQuery`, applied by `buildJobsWhere`, and built into links by `jobsHref`. Chips are plain links, search is a GET form, so it all works without JavaScript and every view has a shareable URL. Filtered pages are `noindex`.
- The Apply button text comes from `parseApplyLink`: it names the real destination ("Apply with Google Form", "Apply on LinkedIn", "Apply on <host>"). Never write copy that calls a link "the official portal". A scheme-less link gets `https://`; anything that is not http(s) is rejected.
- Job type and work mode are Prisma enums (`JobType`, `WorkMode`); labels come from `src/utils/jobs.ts`.
- Admin job form: the logo is uploaded (ImageKit, `/cc-web/company-logos`) so new logos are self-hosted, and the save actions validate every field on the server.
- **Database rule (important): do not change the database.** The MIC registration is live and the owner has said the database must not change. `prisma/schema.prisma` must match production exactly. Never add columns, tables, indexes, migrations or `db push`, and never write scripts that alter the schema. If a feature needs new data, store it in code (typed files like `src/lib/events.ts`) or leave it off.
- Three optional features use columns that do not exist today: `Job.deadline`, `Member.currentCompany` / `currentRole`, `AffiliatedCompany.tier`. They are NOT in `schema.prisma`. `src/lib/optionalColumns.ts` reads and writes them with raw SQL only after checking (via `information_schema`, read-only) that the column exists; otherwise every function there returns "nothing" and the feature is off, with no errors. Use those helpers (`getClosedJobIds`, `withDeadlines`, `setJobDeadline`, `getMemberWork`, `getAffiliationTiers`, ...) and never add those fields to Prisma queries. The SQL files in `prisma/sql/optional/` are not needed and must not be run unless the owner decides to.
- One-off data scripts are in `scripts/jobs/` (see its README). They are dry runs unless `--apply --confirm-host=<host>` is passed.
- To test against a database that is not production, set `DATABASE_URL` for that shell only (a throwaway Postgres or PGlite). Never point tests at the live database.

### Board-In: Express 2026 (`/events/board-in/register`)
- Three platforms: Ticket (basics), Route (32 shuffled swipe cards, then a cluster suggestion and the preferred-cluster choice), Baggage (PDF CV under 1 MB, skills, links, a fact, the word EXPRESS). Ends with a boarding pass and a confirmation email (`src/lib/boardInExpressEmail.ts`, sent with `after()`; `emailSentAt` records success).
- Card text, clusters, departments, skills and the open/closed flag live in `src/content/boardInExpress.ts` (browser-safe, NO points). Points and scoring live ONLY in `src/lib/boardInExpressScoring.ts`; never import it (except `import type`) from a client component. A test checks this. Applicants never see scores: the suggest API returns cluster names only.
- Data is in the `BoardInExpressRegistration` table (created with `prisma/sql/2026-11-boardin-express.sql`). Admin: `/admin/boardin-express` (scores per cluster, zones, sort, CSV) and `/admin/boardin-express/[id]` (every swipe with its points). The old 2025 Board-In form/table stay as they are.
- Gmail sending is shared in `src/lib/mailer.ts`.
- Registration closes by itself at `BOARDIN_EXPRESS_CLOSES_AT` (`isBoardInExpressOpen()`, used by the page, the API and `events.ts`). The page is dynamic and shows a live countdown (`RegistrationGate`) that swaps the form for the closed panel at zero.
- The Board-In entry in `src/lib/events.ts` uses `BOARDIN_EXPRESS_REGISTRATION_OPEN`, so while it is `true` Board-In is the featured home event and the hero shows a "Registration open · Register now" link. Set it to `false` to close the form and remove both.

### Members, alumni, affiliations (Phase 7)
- `/members`, `/alumni` and `/affiliations` are server components: the people and companies are in the HTML. Tabs, batches, categories, search and page numbers are in the URL (`?panel=`, `?batch=`, `?category=`, `?q=`, `?page=`) and are plain links or GET forms.
- Queries and sorting live in `src/lib/members.ts` (`getCurrentMembers`, `getAlumni`, `getAlumniBatches`, `getCurrentPresident`, `paginate`, and the designation/panel priority helpers). The API routes and the pages both use them. Never duplicate the sorting. This file imports Prisma, so never import it from a client component.
- Alumni batch buttons come from the data. `Member.currentCompany` and `currentRole` show on an alumni card only when filled in, and only fill them in for alumni who agreed.
- `MemberCard` / `MemberPhoto`: every photo is a 4:5 box cropped from the top, social links sit in a bar under the photo (never over it), broken photos fall back to initials.
- Affiliations: `AffiliatedCompany.tier` is `title`, `signature` or `partner` (empty counts as partner). Rules for categories (spellings merged), short descriptions (falls back to the profile text) and search are in `src/lib/affiliations.ts`. The company logo is `CompanyLogo variant="box"`: the logo sits whole inside its own box, nothing is drawn over it.
- About: "years since founding" is computed from `CLUB_FOUNDED` in `src/lib/site.ts`. Never type a number of years. The current President is read from the members table (exact designation "President"); the founder text is typed on the page.
- Alumni company/role and affiliation tier need columns the database does not have. They stay off until the columns exist (see the "Database rule" under Jobs).

### SEO, sharing, structured data and errors (Phase 8)
- Site address, name and default description are in `src/lib/seo.ts` (`SITE_URL`, `absoluteUrl()`). Do not type the domain elsewhere.
- Every page needs a `title` and `description` (the root layout adds the "BUP Career Club | " prefix). **Never set a plain `title` in an intermediate layout**: it replaces the title template for every page below it (this removed the prefix on all event pages once). Never set `openGraph.title/description/url` site-wide: share cards use each page's own title and description.
- Canonical address: the root layout sets `alternates.canonical = "./"`, so each page points to its own path and query strings (filters, page numbers) are dropped.
- Pages that must stay out of search results get `robots: { index: false }` (admin, login, success, registration forms, filtered or later list pages, closed jobs).
- Share images (1200x630) are generated: `src/app/opengraph-image.tsx` (default, also used for X/Twitter), and per page `jobs/[id]`, `companies/[slug]` and each `events/*` folder. They use `renderOg()` in `src/lib/ogImage.tsx`. A page that defines its own `openGraph` object must name its image, or the share image disappears.
- `src/app/sitemap.ts` (open jobs, companies, events and main pages; refreshed hourly) and `src/app/robots.ts` replace the old hand-written routes. Do not add `robot.txt` or `sitemap.xml` route files back.
- Structured data: build it in `src/lib/jsonLd.ts` and print it with `<JsonLd>` (it escapes `<`, so database text cannot break out of the script tag). Organization is site-wide. JobPosting only for OPEN jobs, and `validThrough` only when a deadline exists. Event data only for events with real dates (the Education Fest); MIC has none, so none is output. Never invent a date to satisfy a schema.
- Errors: `src/app/error.tsx` and `global-error.tsx` never show the technical message (only a reference code); `not-found.tsx` is the designed 404. Keep it that way.
- Accessibility: a "Skip to main content" link is the first thing in the body (target `#main-content`). Every form control needs a label tied to it (`htmlFor`/`id`); `InputField` and the CV form's `Field` do this. Lists need real `<li>` children and definition lists need `<dt>`/`<dd>` directly inside the group (no wrapper `<div>` from `FadeIn` between them).
- Tests: `npm test` runs Vitest (dev dependency only). Tests live next to the code (`*.test.ts`) and cover the rules in `src/lib` and the input checks of the API routes (with the database and storage mocked). Add a test when you add a rule. Keep date-dependent tests on fixed dates.

### Types
- The old `src/types/index.ts` (client member types) was removed in Phase 7. Use `MemberRow` from `src/lib/members.ts`.

---

## 6. Database Schema (Prisma)

### Models

**Member**
```
id, name, designation?, facebookUrl, linkedinUrl, imageUrl,
batch, createdAt, status (current|alumni), panel (executive|sub_executive|executive_member|general_member|advisory)
```

**Job**
```
id, company, position, location, type (full_time|part_time|internship|contract),
salary, vacancy, workMode (remote|hybrid|onsite), description, responsibilities,
requirements, skills, recruitingUrl, recruiterMail, companyImage, Timestamp,
deadline? (last moment to apply, UTC; the admin form saves the chosen day as 23:59:59 Bangladesh time)
```

**Registration**
```
id, fullName, email, phone, institution, departmenet (⚠ typo in DB — do not "fix"),
segment (data|creative), paymentMethod, amount, coupon?, reference?,
transactionId?, paymentNumber?, verified (default false), createdAt
```

**Coupon**
```
id, code (unique, uppercase), discount, type (percentage|amount)
```

**BoardInRegistration**
```
id, name, email, department, batch, universityId, whyJoinClub,
interestedCluster, whyInterestedCluster, strengthsWeaknesses,
movieCharacter, softwareSkills (String[]), facebookUrl, linkedinUrl, cvUrl
```

### ⚠ Known Schema Issues (do not fix without a migration)
- `departmenet` is a typo for `department` in the Registration model — it is in production, leave it.
- `Timestamp` field on Job uses PascalCase (inconsistent with other models).

---

## 7. API Routes

| Route | Method | Auth | Description |
|---|---|---|---|
| `/api/members` | GET | None | Paginated members (same queries as the page). Params: `page`, `limit` (max 50), `status`, `panel`, `batch` |
| `/api/alumni` | GET | None | Paginated alumni. Params: `page`, `limit`, `batch` |
| `/api/register` | POST | None | Create Registration record |
| `/api/validate-coupon` | POST | None | Validate coupon code |
| `/api/boardin/register` | POST | None | Create BoardInRegistration |
| `/api/boardin/upload-cv` | POST | None | Upload CV file |

---

## 8. Environment Variables

Required in `.env`:
```
DATABASE_URL          # Neon PostgreSQL connection string (use pooled URL)
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY   # Server-only — never expose to client
```

---

## 9. Conventions

### File naming
- Components: `PascalCase.tsx`
- Pages: `page.tsx`, `layout.tsx` (Next.js convention)
- Utilities: `camelCase.ts`
- Sections: `camelCase.tsx` inside `sections/`

### Import paths
- Always use `@/` alias. Never use relative `../../../`.

### Tailwind
- Use design token utilities (`text-primary`, `bg-secondary`, `font-heading`) before raw Tailwind classes.
- Use `clamp()` for responsive font sizes when the value needs to scale fluidly: `text-[clamp(2rem,5vw,4rem)]`.
- Max content width is always `max-w-[1280px]` (matches `--container-max`).

### Images
- Use plain `<img>` tags for background/decorative images.
- Use `next/image` (`<Image>`) only when you need Next.js optimization (e.g., member photos, logos).
- ImageKit CDN is used for event images.

### Server vs Client Components
- Default to Server Components.
- Add `"use client"` only when you need: `useState`, `useEffect`, `useRef`, event handlers, or browser APIs.

---

## 10. Common Gotchas

1. **Navbar** — The global Navbar appears on every public page, including `/`. New pages get it automatically. It is the only navbar.

2. **`departmenet` typo** — Registration.departmenet is a real column in production PostgreSQL. Do not rename it without a Prisma migration.

3. **Prisma adapter** — Uses `PrismaPg` from `@prisma/adapter-pg` with `{ connectionString }`. Do not switch to the standard Prisma client without the adapter.

4. **Supabase PKCE flow** — Auth uses PKCE (SSR-safe). Never use the old Supabase JS v1 client.

5. **Admin layout** — `/admin` is wrapped in its own layout (`app/admin/layout.tsx`) that includes `AdminSidebar`. Auth check is in middleware, not on individual pages.

6. **ScrollingRow** — Requires exactly 3 copies of the logos array to achieve a seamless infinite loop. Do not reduce to 2.

7. **Tailwind v4** — There is no `tailwind.config.js`. All theme configuration lives in `@theme {}` inside `globals.css`.
