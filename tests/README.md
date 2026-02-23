# UWA Test Suite

This folder contains all test cases for the UWA Gig & Job Marketplace Platform.

## Structure

```
tests/
├── setup.js                    # Vitest setup (jest-dom matchers)
├── utils/                      # Utility function tests
│   ├── date-formatter.test.js
│   ├── token.test.js
│   └── constant.test.js
├── components/                 # Component tests
│   ├── EmptyState.test.jsx
│   ├── status-badge.test.jsx
│   ├── Button.test.jsx
│   └── employer/
│       └── payment-history/
│           └── badge.test.jsx
├── pages/                     # Page/feature tests
│   ├── auth/
│   │   ├── AuthTitle.test.jsx
│   │   ├── Completed.test.jsx
│   │   └── Login.test.jsx
│   └── landingpage/
│       └── Hero.test.jsx
└── middleware/                # Middleware tests
    └── RedirectIfAuthenticated.test.jsx
```

## Running Tests

```bash
npm test          # Run tests in watch mode
npm test -- --run # Run tests once
```

## Tech Stack

- **Vitest** – Test runner
- **React Testing Library** – Component testing
- **jsdom** – Browser environment simulation
- **@testing-library/jest-dom** – DOM matchers
