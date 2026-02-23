# UWA – Gig & Job Marketplace Platform

A full-stack job marketplace web application connecting **employers** with **employees** (labour/workers) in Nigeria. UWA enables employers to post jobs, hire workers, manage projects, and process payments while employees can search jobs, apply, manage applications, track earnings, and withdraw funds.

**Official Site:** [http://www.uwa.ng/](http://www.uwa.ng/)

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Page Folder Pattern](#page-folder-pattern)
- [Implemented Features](#implemented-features)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [Scripts](#scripts)

---

## Tech Stack

| Category       | Technology                          |
|----------------|-------------------------------------|
| **Framework**  | React 18                            |
| **Build Tool** | Vite 6                              |
| **Routing**   | React Router 7                      |
| **State**     | Redux Toolkit (RTK Query)           |
| **Styling**   | Tailwind CSS, Ant Design           |
| **Forms**     | Formik + Yup                        |
| **HTTP Client** | Axios                             |
| **Auth**      | JWT (Bearer), Google OAuth         |
| **UI**        | Lucide React, React Icons, Recharts |
| **Notifications** | React Toastify                 |
| **Testing**   | Vitest, React Testing Library      |

---

## Project Structure

```
uwaDev/
├── public/
│   └── images/                    # Static assets (icons, SVGs, etc.)
│
├── src/
│   ├── assets/                   # App assets (e.g. filled-star.svg, UwaLogo.png)
│   │
│   ├── components/               # Reusable UI components
│   │   ├── employer/
│   │   │   ├── bulk-labour-request/    # Invoice & bulk request modals/tables
│   │   │   │   ├── bulk-request-invoice-modal.jsx
│   │   │   │   ├── bulk-request-invoice-table.jsx
│   │   │   │   └── create-invoice-modal.jsx
│   │   │   └── payment-history/        # Payment history UI
│   │   │       ├── badge.jsx
│   │   │       ├── button.jsx
│   │   │       ├── dropdown.jsx
│   │   │       ├── input.jsx
│   │   │       ├── modal.jsx
│   │   │       ├── payment-modal.jsx
│   │   │       ├── payment-table.jsx
│   │   │       └── receipt-modal.jsx
│   │   ├── employee/
│   │   │   ├── add-bank-modal.jsx
│   │   │   ├── bank-accounts.jsx
│   │   │   ├── employee-clockin.jsx
│   │   │   ├── employee-empty-clockin.jsx
│   │   │   ├── new-back-account.jsx
│   │   │   ├── new-withdrawal-settings.jsx
│   │   │   ├── payment-history.jsx
│   │   │   ├── saved-jobs-card.jsx
│   │   │   └── withdrawal-settings.jsx
│   │   ├── admin-blogpost/
│   │   │   ├── blog-post-empty-state.jsx
│   │   │   └── create-blog-post.jsx
│   │   ├── clock-in-audit-log.jsx
│   │   ├── clock-in-audit-log-employee.jsx
│   │   ├── clock-in-audit-log-empty.jsx
│   │   ├── AcceptJobBanner.jsx
│   │   ├── actions-buttons.jsx
│   │   ├── admin-completed-payouts.jsx
│   │   ├── admin-pending-payouts-table.jsx
│   │   ├── admin-review-payment-modal.jsx
│   │   ├── admin-transactions-table.jsx
│   │   ├── EmptyState.jsx
│   │   ├── GoogleLogin.jsx
│   │   ├── hired-modal.jsx
│   │   ├── Profile.jsx
│   │   ├── Sidebar.jsx
│   │   ├── status-badge.jsx
│   │   ├── VerificationButton.jsx
│   │   ├── verification-banner.jsx
│   │   └── verification-modal.jsx
│   │
│   ├── data/
│   │   └── sample-data.js         # Sample/mock data
│   │
│   ├── middleware/
│   │   └── RedirectIfAuthenticated.jsx   # Auth redirect for login/signup
│   │
│   ├── pages/
│   │   ├── auth/                  # Authentication pages
│   │   │   ├── AuthTitle.jsx
│   │   │   ├── ChangePassword.jsx
│   │   │   ├── CheckEmail.jsx
│   │   │   ├── Completed.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── PasswordCompleted.jsx
│   │   │   ├── signup.jsx
│   │   │   ├── VerifyEmail.jsx
│   │   │   └── VerifyPhone.jsx
│   │   │
│   │   ├── employee/              # Employee dashboard pages
│   │   │   ├── ApplyForJob.jsx
│   │   │   ├── EditEmployeeprofile.jsx
│   │   │   ├── EditResume.jsx      → re-export from EditResume/
│   │   │   ├── EditResume/         # constants, validation, index
│   │   │   ├── EmployeeBlog.jsx
│   │   │   ├── EmployeeBlogID.jsx
│   │   │   ├── EmployeeDashboard.jsx
│   │   │   ├── EmployeeNotification.jsx
│   │   │   ├── EmployeePayment.jsx
│   │   │   ├── EmployeeProject.jsx → re-export from EmployeeProject/
│   │   │   ├── EmployeeProject/    # constants, useMediaQuery, ProjectCard, etc.
│   │   │   ├── EmployeeProfile.jsx
│   │   │   ├── EmployeeSettings.jsx → re-export from EmployeeSettings/
│   │   │   ├── EmployeeSettings/   # tabs, NotificationSettings, PrivacyAndSecurity, Faq
│   │   │   ├── EmployeeSupport.jsx
│   │   │   ├── JobDetails.jsx
│   │   │   ├── ManageJobs.jsx
│   │   │   ├── NewEmployeePayment.jsx
│   │   │   ├── Resume.jsx
│   │   │   ├── SearchJobs.jsx      → re-export from SearchJobs/
│   │   │   ├── SearchJobs/         # constants, formatters, FilterComponent, JobCard
│   │   │   ├── UpdateProject.jsx
│   │   │   ├── VerifyId.jsx
│   │   │   └── ViewProject.jsx
│   │   │
│   │   ├── employer/              # Employer dashboard pages
│   │   │   ├── AddFundsModal.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── BlogID.jsx
│   │   │   ├── BulkLaborRequests.jsx
│   │   │   ├── BulkLaborRequestsCreate.jsx → re-export from BulkLaborRequestsCreate/
│   │   │   ├── BulkLaborRequestsCreate/  # reference pattern: constants, validation, formatters, components
│   │   │   ├── CreateJobs.jsx      → re-export from CreateJobs/
│   │   │   ├── CreateJobs/         # constants, validation, ChipInput, SubmitForApprovalOverlay
│   │   │   ├── DashboardCard.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── EditProfile.jsx
│   │   │   ├── EmployerDashboard.jsx
│   │   │   ├── JobCandidates.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── new-payment-ui.jsx
│   │   │   ├── Notification.jsx
│   │   │   ├── payment-modal.jsx
│   │   │   ├── Payment.jsx         → re-export from Payment/
│   │   │   ├── Payment/            # constants, dashboard cards, tab panels
│   │   │   ├── Profile.jsx
│   │   │   ├── Projects.jsx        → re-export from Projects/
│   │   │   ├── Projects/           # constants, useMediaQuery, ProjectCard, ViewProject
│   │   │   ├── Settings.jsx        → re-export from Settings/
│   │   │   ├── Settings/           # constants, validation, Accordion, Faq, NotificationSettings
│   │   │   ├── SuccessModal.jsx
│   │   │   └── Support.jsx
│   │   │
│   │   ├── admin/                 # Admin dashboard pages
│   │   │   ├── AdminBlogID.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── admin-dashboard-graph.tsx
│   │   │   ├── AdminNotification.jsx
│   │   │   ├── AdminPayment.jsx
│   │   │   ├── AdminSupport.jsx    → re-export from AdminSupport/
│   │   │   ├── AdminSupport/       # constants, FilterComponent, SupportCard, TicketDetails
│   │   │   ├── Blog.jsx            → re-export from Blog/
│   │   │   ├── Blog/               # BlogTabs, BlogPostCard, DeleteConfirmationDialog
│   │   │   ├── BlogPreview.jsx     → re-export from BlogPreview/
│   │   │   ├── BlogPreview/        # formatters, Filter, DropDown, UpperBlog, LowerBlog
│   │   │   ├── Employers.jsx
│   │   │   ├── Employees.jsx
│   │   │   ├── JobMangement.jsx    → re-export from JobMangement/
│   │   │   ├── JobMangement/      # constants, JobRow, CandidateTable, ViewProfileModel
│   │   │   ├── old-admin-payment.jsx
│   │   │   ├── ProjectManagement.jsx → re-export from ProjectManagement/
│   │   │   ├── ProjectManagement/  # constants, useMediaQuery, ProjectCard, ViewProject
│   │   │   └── ReviewJob.jsx
│   │   │
│   │   ├── landingpage/           # Public landing page sections
│   │   │   ├── About.jsx
│   │   │   ├── ContactUs.jsx
│   │   │   ├── DiscoverJobs.jsx
│   │   │   ├── DiscoverNewJobs.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── Insights.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── MobileNavbar.jsx
│   │   │   ├── WhatOurUsersSay.jsx
│   │   │   └── ...
│   │   │
│   │   ├── DashboardLayout.jsx    # Main app layout with sidebar
│   │   └── RootLayout.jsx         # Root layout for public routes
│   │
│   ├── redux/                     # State management (RTK Query)
│   │   ├── authSlice.js
│   │   ├── employeeSlice.js
│   │   ├── employerSlice.js
│   │   ├── adminSlice.js
│   │   ├── profileSlice.js
│   │   └── store.js
│   │
│   ├── services/
│   │   └── api/
│   │       └── index.js           # Axios base query & auth handling
│   │
│   ├── utils/
│   │   ├── constant.js            # Constants (e.g. Nigerian states)
│   │   ├── date-formatter.js
│   │   └── token.js               # JWT token helpers
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## Page Folder Pattern

Large, feature-heavy pages are implemented as **folder-based modules** so logic and UI stay organized without changing routes or imports.

**Convention:**

- **Folder:** `PageName/` (e.g. `Settings/`, `CreateJobs/`, `AdminSupport/`).
- **Entry:** `PageName/index.jsx` holds page-level state, layout, and composition.
- **Shared modules (optional):** `constants.js`, `validation.js`, `formatters.js` for that page.
- **Components:** Focused JSX files (e.g. `NotificationSettings.jsx`, `JobPaymentRequestsTab.jsx`).
- **Re-export:** The original `PageName.jsx` in the same directory contains only:
  ```js
  export { default } from "./PageName/index";
  ```
  So `App.jsx` and all existing imports keep using the same path (e.g. `./pages/employer/Settings`).

**Reference implementation:** `src/pages/employer/BulkLaborRequestsCreate/` (constants, validation, formatters, step components, `index.jsx`).

**Refactored pages (folder + re-export):**

| Area    | Pages |
|---------|--------|
| Employer | Settings, Projects, CreateJobs, Payment, BulkLaborRequestsCreate |
| Employee | EmployeeSettings, EmployeeProject, SearchJobs, EditResume |
| Admin    | AdminSupport, JobMangement, ProjectManagement, Blog, BlogPreview |

---

## Implemented Features

### Public / Unauthenticated

| Feature | Route | Description |
|---------|-------|-------------|
| Landing Page | `/` | Hero, About, How It Works, Discover Jobs, Insights, Contact, Footer |
| Sign Up | `/signup` | User registration (with role: employee/employer) |
| Login | `/login` | Login with email/password or Google OAuth |
| Forgot Password | `/forgotpassword` | Request password reset |
| Change Password | `/changepassword` | Confirm password reset |
| Verify Email | `/verifyemail` | Email verification flow |
| Verify Phone | `/verifyPhone` | Phone verification |
| Check Email | `/checkemail` | Post-signup email check |
| Completed | `/completed` | Success screens |
| Password Completed | `/passwordcompleted` | Post password reset success |

### Employee Portal (`/employee/*`)

| Feature | Route | Description |
|---------|-------|-------------|
| Dashboard | `/employee/dashboard` | Overview, stats, upcoming interviews |
| Find Jobs | `/employee/searchjobs` | Search & filter jobs, save jobs |
| Resume | `/employee/resume` | View & edit resume (EditResume) |
| Notifications | `/employee/notification` | In-app notifications |
| Blog | `/employee/blog`, `/employee/singleblog/:id` | Read blog posts |
| Manage Jobs | `/employee/managejobs` | Applications, saved jobs, status |
| UWA Portfolio | `/employee/portfolio` | Projects portfolio |
| Profile | `/employee/profile` | Profile & edit (EditEmployeeprofile) |
| Payment | `/employee/payment` | Earnings, wallet, bank accounts, withdrawals |
| Support | `/employee/support` | Support tickets |
| Settings | `/employee/settings` | Account settings |
| Project View | `/employee/projects/:id` | View project details |
| Job Details | `/employee/jobs/:id` | Job details & apply |
| Verify ID | `/employee/verifyId` | Identity verification |

**Employee-specific capabilities:**
- Job application, withdraw application
- Save/unsave jobs
- Clock-in / presence tracking
- Bank account management, withdrawals, wallet balance
- Request payment for completed jobs
- Act on job offers (accept/decline)

### Employer Portal (`/employer/*`)

| Feature | Route | Description |
|---------|-------|-------------|
| Dashboard | `/employer/dashboard` | Overview, stats, payment requests |
| Create Jobs | `/employer/createjobs` | Create & post jobs |
| My Jobs | `/employer/jobs` | List, edit, manage jobs |
| Notifications | `/employer/notifications` | In-app notifications |
| Blog | `/employer/blog`, `/employer/singleblog/:id` | Read blog posts |
| Projects | `/employer/projects` | Project management |
| Payments | `/employer/payments` | Payment history, requests, bulk payouts |
| Profile | `/employer/profile` | Profile & edit (EditProfile) |
| Support | `/employer/support` | Support tickets |
| Settings | `/employer/settings` | Account settings |
| Job Candidates | `/employer/job_candidates/:id` | View applicants, hire |

**Employer-specific capabilities:**
- Create, edit jobs
- View job applications, hire candidates
- Payment requests approval/rejection
- Bulk labour payments & invoices
- Add funds, make job payments

### Admin Portal (`/admin/*`)

| Feature | Route | Description |
|---------|-------|-------------|
| Dashboard | `/admin/dashboard` | Stats, graphs |
| Job Management | `/admin/jobmanagement` | Approve/reject jobs, review applications |
| Notification | `/admin/notification` | Admin notifications |
| Employers | `/admin/employers` | Manage employers |
| Employees | `/admin/employees` | Manage employees |
| Blog | `/admin/blog`, `/admin/blogpreview`, `/admin/singleblog/:id` | Create & manage blog posts |
| Project Management | `/admin/project-management` | Manage all projects |
| Payment | `/admin/payment` | Transactions, pending/completed payouts |
| Support | `/admin/support` | Support tickets |
| Review Job | `/admin/reviewJob/:id` | Review specific job |

**Admin capabilities:**
- Accept/reject job applications & jobs
- Update users & job items
- Manage projects (view, delete)
- Export data
- Blog CRUD & preview

---

## API & State Management

### Redux Slices (RTK Query)

| Slice | Purpose | Tag Types |
|-------|---------|-----------|
| `authSlice` | Register, login, forgot/change password, verify email, OAuth | User, Jobs |
| `employeeSlice` | Employee dashboard, jobs, payments, bank accounts, clock-in | employee, user, jobs, notifications, payments, search |
| `employerSlice` | Employer dashboard, jobs, payments, candidates | employer, jobs, password, profile, payments |
| `adminSlice` | Admin dashboard, jobs, users, projects, exports | Admin, Dashboard, Jobs, project, export |
| `profileSlice` | Profile, experience, education, projects, blog | profile, blog, project |

### Services

- **`services/api/index.js`**: Axios base query with Bearer token injection; 403 handling (token removal)
- **`utils/token.js`**: `getToken()`, `removeToken()`, token storage helpers

---

## Environment Variables

Create a `.env` file with:

```env
VITE_API_BASEURL=<backend_api_url>
VITE_GOOGLE_CLIENT_ID=<google_oauth_client_id>
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run Tests

```bash
npm test
```

### Lint

```bash
npm run lint
```

---

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `vite` | Start dev server |
| `build` | `vite build` | Production build |
| `preview` | `vite preview` | Preview production build |
| `lint` | `eslint .` | Run ESLint |
| `test` | `vitest` | Run tests |

---

## Design System

- **Typography**: Inter, Sofia; custom Tailwind types (Regular/Medium/Semi-bold/Bold, Display/Headline/Title/Body/Label)
- **Colors**: Primary (green), secondary (teal), accent (orange), success, error, neutral palettes
- **Components**: Ant Design, custom components (badges, buttons, modals, tables)

---

## Routing & Auth

- **Role-based routes**: `employee/*`, `employer/*`, `admin/*`
- **RedirectIfAuthenticated**: Redirects logged-in users from `/login` and `/signup` to their role dashboard
- **DashboardLayout**: Enforces role–route match; redirects to `/login` if route does not match `user_class` in `localStorage.userData`

---

*README generated from project analysis. Last updated: February 2026*
