# UWA Frontend — Technical Handover

**Product:** UWA — gig & job marketplace (Nigeria)  
**Official site:** [http://www.uwa.ng/](http://www.uwa.ng/)  
**This repository:** Frontend SPA only (`uwadev`)  
**Git remote:** `https://github.com/SandyAbasman/Project.git`

This document is structured for project handover. Day-to-day setup, feature tables, and design notes live in [`README.md`](README.md). **Do not commit secrets** into this file or the repo; list only env variable *names* and account types.

**Scope note:** Backend API, database, Paystack dashboard, Cloudflare, and email/SMS providers are **outside this repo**. They are mentioned only where the SPA depends on them.

---

## Table of contents

1. [Source code](#1-source-code)
2. [System architecture](#2-system-architecture)
3. [Infrastructure](#3-infrastructure)
4. [Integrations](#4-integrations)
5. [Documentation and setup](#5-documentation-and-setup)
6. [Security and access](#6-security-and-access)
7. [Testing](#7-testing)
8. [Walkthrough agenda](#8-walkthrough-agenda)

---

## 1. Source code

### What this repo is

A **Vite 6 + React 18** single-page application. Employers post jobs and pay workers; employees search/apply, manage work, and withdraw; admins moderate jobs, users, payments, and bulk labour.

There is **no backend, database schema, or serverless API** in this repository. All business APIs are called remotely via `VITE_API_BASEURL` (production host typically `api.uwa.ng`).

### High-level tree

```
Project/
├── public/                 # Static assets, Netlify-style _redirects
├── scripts/                # Build helpers (e.g. copy vercel.json → dist)
├── src/
│   ├── App.jsx             # All routes (createBrowserRouter)
│   ├── main.jsx            # Redux Provider, toasts, Vercel Analytics
│   ├── components/         # Shared + role-specific UI
│   ├── middleware/         # RedirectIfAuthenticated
│   ├── pages/              # auth/, landingpage/, employee/, employer/, admin/
│   ├── redux/              # RTK Query slices (auth, employee, employer, admin, profile)
│   ├── services/api/       # Axios base query for RTK Query
│   ├── utils/              # Token helpers, formatters, toasts
│   └── ...
├── tests/                  # Vitest + React Testing Library
├── vercel.json             # SPA rewrites for Vercel
├── package.json
├── README.md
└── frontend.md             # This document
```

### Entry points

| Step | File |
|------|------|
| HTML shell | [`index.html`](index.html) |
| Bootstrap | [`src/main.jsx`](src/main.jsx) |
| Routes & offline gate | [`src/App.jsx`](src/App.jsx) |

### Access for the receiving team

1. Gain read/write access to the GitHub repository above.
2. Clone, install, and run per [Getting Started in README](README.md#getting-started).
3. Obtain env values from the owning team (see [§5](#5-documentation-and-setup) and [§6](#6-security-and-access)) — never paste secrets into shared docs.

---

## 2. System architecture

### How the pieces connect

```mermaid
flowchart LR
  Browser["Browser SPA\nReact + RTK Query"]
  API["External API\nVITE_API_BASEURL\ne.g. api.uwa.ng"]
  Paystack["Paystack checkout\nURL from API"]
  OAuth["Google / Facebook\nOAuth clients"]

  Browser -->|"Axios Bearer JWT\nwithCredentials"| API
  Browser -->|"Opens payment URL"| Paystack
  Browser -->|"Client IDs only"| OAuth
  OAuth -->|"Token → /auth/*"| API
  API -->|"Checkout URL"| Browser
```

- **Frontend:** This SPA (Vercel-hosted static build).
- **Backend:** External Django/DRF-style API (trailing slashes, JWT codes such as `token_not_valid`). Not in this repo.
- **Database:** Owned and accessed only by the backend. Not in this repo.

### HTTP and auth

| Concern | Implementation |
|---------|----------------|
| HTTP client | Axios via custom RTK Query base query — [`src/services/api/index.js`](src/services/api/index.js) |
| Base URL | `import.meta.env.VITE_API_BASEURL` on each slice under [`src/redux/`](src/redux/) |
| Session | `localStorage.userData` JSON: `access_token`, `user_class`, `userId` — [`src/utils/token.js`](src/utils/token.js) |
| Auth header | `Authorization: Bearer <access_token>` |
| Cookies | `withCredentials: true` (cookies sent if the API sets them; **source of truth for the app is still JWT in localStorage**) |
| Session expiry | HTTP **401** or body indicating unauthenticated → clear token, redirect to `/login` |

**Login paths (examples):**

- Email/password → `POST /auth/login/`
- Google → `@react-oauth/google` → `POST /auth/google-basic/`
- Facebook → `reactjs-social-login` → `POST /auth/facebook/`
- Logout → client-only `removeToken()` (clears `userData`)

### Roles and routing

`user_class` is expected to be `employee`, `employer`, or otherwise treated as **admin**.

| Area | Route prefix | Layout |
|------|--------------|--------|
| Public | `/`, `/login`, `/signup`, auth flows, legal | [`RootLayout`](src/pages/RootLayout.jsx) + `GoogleOAuthProvider` |
| Employee | `/employee/*` | Lazy [`DashboardLayout`](src/pages/DashboardLayout.jsx) |
| Employer | `/employer/*` | Same |
| Admin | `/admin/*` | Same |

- Logged-in users hitting login/signup are redirected by [`RedirectIfAuthenticated`](src/middleware/RedirectIfAuthenticated.jsx).
- `DashboardLayout` compares path role (`employee` / `employer` / `admin`) to `user_class`. Mismatch → navigate to `/login`.
- **Gap:** If `userData` is missing, the layout effect returns early and does **not** hard-redirect to login; protected API calls then 401 and force login via the Axios layer.

Full route list: [`src/App.jsx`](src/App.jsx). Feature detail: [`README.md`](README.md).

### Redux / state

[`src/redux/store.js`](src/redux/store.js) — five RTK Query APIs, no classic reducers:

| Slice | Typical domains |
|-------|-----------------|
| `authSlice` | Login, register, OAuth, password reset, landing contact/subscribe |
| `employeeSlice` | Jobs, applications, notifications, banks/wallet/withdraw, clock-in |
| `employerSlice` | Jobs, candidates, payments (Paystack URL), bulk labour, clock-in approve |
| `adminSlice` | Stats, users, jobs, projects, exports, bulk labour admin |
| `profileSlice` | Profile, uploads, blog, support, notifications, projects |

Tag conventions: [`src/redux/README_TAGS.md`](src/redux/README_TAGS.md).

---

## 3. Infrastructure

| Item | Detail |
|------|--------|
| Hosting | **Vercel** (SPA). Evidence: [`vercel.json`](vercel.json), `@vercel/analytics` in [`src/main.jsx`](src/main.jsx), build copies config into `dist` via [`scripts/copy-vercel-to-dist.mjs`](scripts/copy-vercel-to-dist.mjs) |
| SPA rewrites | All paths → `/index.html` so deep links and refresh work |
| Build | `npm run build` → `vite build && node scripts/copy-vercel-to-dist.mjs` |
| Domains (referenced) | App: `www.uwa.ng`; API: `api.uwa.ng`; contact copy: `info@uwa.ng` |
| Alternate static host | [`public/_redirects`](public/_redirects) (`/* /index.html 200`) for Netlify-style hosts |
| Cloudflare | **Not configured in this repo.** [`todo.md`](todo.md) mentions trying Cloudflare for captcha; not implemented |
| CI | No project CI config at repo root beyond what the host provides |
| Google Search Console | Verification file at repo root: `google44b1641b9a64ee80.html` |

Receiving team should confirm the live Vercel project, production/preview domains, and DNS ownership during the walkthrough.

---

## 4. Integrations

As used by **this SPA**. Secrets and webhooks for payments, SMS, and KYC live on the **backend / vendor dashboards**.

| Integration | Status | How the frontend uses it |
|-------------|--------|---------------------------|
| **Paystack** | Active (via API) | Frontend requests payment endpoints (e.g. `/payments/make-job-payment/:id/`, `/bulk-labour/make-payment/:id/`) and **opens the returned checkout URL** (`window.open`). No Paystack public/secret keys in the frontend. Call sites include [`startJobPayment.js`](src/pages/employer/startJobPayment.js), job payment tabs, employer notifications. |
| **Google OAuth** | Active | `VITE_GOOGLE_CLIENT_ID` → [`App.jsx`](src/App.jsx) / [`GoogleLogin.jsx`](src/components/GoogleLogin.jsx) → `POST /auth/google-basic/` |
| **Facebook OAuth** | Active | `VITE_FACEBOOK_APP_ID` → [`FacebookLoginButton.jsx`](src/components/FacebookLoginButton.jsx) → `POST /auth/facebook/` |
| **In-app notifications** | Active | Profile APIs (`get-notifications`, `view-notifications`). Preference flags on profile update (`get_application_updates`, `get_job_alerts`, `get_interview_reminders`). Actual email/SMS delivery is backend. |
| **Email / SMS / push** | Not in SPA | OTP and verify flows hit auth API only. No Firebase, Twilio, or SendGrid client SDKs in this repo. |
| **ID / KYC verification** | **Disabled** | UI stubs return null (e.g. [`VerificationButton.jsx`](src/components/VerificationButton.jsx)). Route `/employee/verifyId` commented out in `App.jsx`. `verify-user-id` mutation commented in `profileSlice`. Some UI still reads `id_verification_status`. No Dojah / Prembly / Smile ID strings in source. |
| **Cloudinary** | Unused in `src/` | Keys may appear in local `.env`; uploads go through backend `POST /profile/upload-profile-photo/`. |
| **Vercel Analytics** | Active | [`src/main.jsx`](src/main.jsx) |
| **Banks / payouts** | Via API | Employee bank resolve/create/withdraw endpoints in `employeeSlice`; admin payout tables in components. |
| **Cookie consent** | Local UI | [`CookieConsentBanner.jsx`](src/pages/landingpage/CookieConsentBanner.jsx) → `localStorage` key `uwa_cookie_consent` |
| **Captcha** | Not implemented | Noted in [`todo.md`](todo.md) |

---

## 5. Documentation and setup

### Existing docs

| Doc | Role |
|-----|------|
| [`README.md`](README.md) | Stack, structure, features/routes, scripts, design system |
| [`frontend.md`](frontend.md) | This handover overview |
| [`src/redux/README_TAGS.md`](src/redux/README_TAGS.md) | RTK Query tag conventions |
| [`tests/README.md`](tests/README.md) | Test layout |
| [`Notes`](Notes), [`todo.md`](todo.md), [`Changes-to-be-made.md`](Changes-to-be-made.md) | Historical scratchpads — not authoritative architecture |

**README corrections for handover:** Verify ID is **not** live (disabled). Facebook OAuth **is** wired. Auth redirect on API failure is primarily **401** / unauthenticated body (not “403-only”).

### Environment variables

There is **no `.env.example`** in the repo. `.env` is gitignored.

**Required by application code:**

| Name | Used for |
|------|----------|
| `VITE_API_BASEURL` | API base URL for all RTK Query slices |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth provider |
| `VITE_FACEBOOK_APP_ID` | Facebook login button |

**Often present locally but not referenced in `src/` (do not treat as required; avoid bundling secrets):**

- `VITE_CLOUDINARY_*` / `REACT_APP_CLOUDINARY_*` (CRA-style `REACT_APP_*` is not used by Vite unless aliased)
- `VITE_GOOGLE_CLIENT_SECRET`, `VITE_FACEBOOK_APP_SECRET` — **must not** be imported in frontend code; any `VITE_*` value that is imported is exposed in the client bundle

Example shape (placeholders only):

```bash
VITE_API_BASEURL=https://api.example.com
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
VITE_FACEBOOK_APP_ID=your-facebook-app-id
```

### Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build + copy `vercel.json` into `dist` |
| `npm run preview` | Preview production build |
| `npm test` | Vitest (watch) |
| `npm run lint` | ESLint |

Node/npm install and fuller Getting Started: [`README.md`](README.md#getting-started).

---

## 6. Security and access

### How the SPA handles sensitive data

| Item | Where it lives | Notes |
|------|----------------|-------|
| Access JWT | `localStorage.userData` | XSS-sensitive; HttpOnly cookie is not the app’s primary session store |
| OAuth client IDs | Vite env (`VITE_*`) | Safe as public client IDs; configure authorized origins in Google/Facebook consoles |
| OAuth / Cloudinary secrets | Should **not** be in frontend env | Keep on backend / secret managers only |
| Role checks | Client path vs `user_class` | **UI convenience only** — real authorization must be enforced by the API |

### Access transfer checklist (accounts — no secret values)

Receiving team should confirm ownership transfer or shared admin for:

- [ ] GitHub repository (`SandyAbasman/Project` or successor org)
- [ ] Vercel project (production + preview deployments, env vars)
- [ ] Domain DNS for `uwa.ng` / `www.uwa.ng` (and API host if frontend team is involved)
- [ ] Google Cloud OAuth client (authorized JS origins / redirect URIs for prod and staging)
- [ ] Facebook app (app domains, OAuth settings)
- [ ] Backend API URL(s) for production and staging (`VITE_API_BASEURL`)
- [ ] Google Search Console (verification file already in repo root if still in use)

Paystack, KYC providers, email/SMS, database, and Cloudflare (if any) are **backend / ops** — coordinate separately; this SPA only consumes their outcomes via the API.

### Known frontend security/UX gaps

- Unauthenticated visit to dashboard routes may not redirect until an API 401.
- ID verification gate is off (employers can proceed without verified ID in UI).
- No captcha on auth forms yet.

---

## 7. Testing

### How to run

```bash
npm test
# or one-shot:
npm test -- --run
```

Config: Vitest + jsdom + RTL in [`vite.config.js`](vite.config.js) (`include: tests/**/*.{test,spec}.{js,jsx,ts,tsx}`), setup in [`tests/setup.js`](tests/setup.js).

### What is covered today

Under [`tests/`](tests/):

- Utils: token, date-formatter, constant, formValidationToast, profileCompletion
- Components: Button, EmptyState, status-badge, payment-history badge
- Auth pages: Login, Completed, AuthTitle
- Landing: Hero
- Middleware: RedirectIfAuthenticated

### Gaps and outstanding issues

| Area | Notes |
|------|--------|
| Coverage gaps | Redux/API slices, Paystack open-URL flows, most employee/employer/admin pages, OAuth, bulk labour, clock-in; no Playwright/e2e suite |
| Orphan tests | e.g. [`src/pages/employer/Blog.test.jsx`](src/pages/employer/Blog.test.jsx) sits outside Vitest `include` and is not run by `npm test` |
| Product / backlog | ID verification disabled; captcha not done; payment and bank flows flagged for E2E in [`todo.md`](todo.md); older UI/API notes in [`Notes`](Notes) |

Treat `todo.md` / `Notes` as a starting backlog for the walkthrough, not as a verified bug list.

---

## 8. Walkthrough agenda

Suggested **30–45 minute** joint session before marking handover complete:

1. **Repo access** — clone, `npm install`, `.env` with the three required `VITE_*` values (no secrets shared in chat logs).
2. **Run locally** — `npm run dev`; walk public landing → login as each role (employee / employer / admin).
3. **Architecture** — show `App.jsx` routes, `services/api` 401 behaviour, one RTK slice calling `VITE_API_BASEURL`.
4. **Payments** — employer “make payment” path: API returns Paystack URL → new tab (no keys in SPA).
5. **Deploy** — Vercel project, env vars on the host, SPA rewrite behaviour (refresh on a deep link).
6. **Known gaps** — Verify ID off, captcha, test coverage, access checklist outstanding items.
7. **Q&A** — open questions; agree owners for backend/Paystack/DNS items outside this repo.

After the session, both teams should confirm: repository access, Vercel access, working local env, and a named contact for the API/backend.

---

*Handover document generated from the UWA frontend codebase. Aligns with client handover areas for this SPA only.*
