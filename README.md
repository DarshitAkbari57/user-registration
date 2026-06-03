# Woliba — User Registration Flow

React.js (JS, no TypeScript) implementation of the 8-step Woliba user registration flow, built per the provided Figma design and API documentation.

## Tech

- **Vite + React 18** (functional components + hooks)
- **Redux Toolkit** for state (persisted to `sessionStorage`)
- **react-router-dom v6** with per-step route guards
- **axios** with a centralized error-normalizing interceptor
- **Tailwind CSS** for styling
- **react-hook-form** + custom validators
- **react-datepicker**, **react-hot-toast**

## Getting Started

```bash
npm install
cp .env.example .env       # then edit if needed
npm run dev                # http://localhost:5173
npm run build              # production build in dist/
npm run preview            # preview production build
```

### Sample credentials

- **Company name:** `Woliba`
- **Password:** `Woliba@123!`

## Project Structure

```
src/
├── api/                # axios instance + endpoint functions
├── app/                # redux store
├── assets/             # logo, background, loader video
├── components/
│   ├── layout/         # AuthLayout, Footer, LanguageDropdown
│   ├── ui/             # Input, PasswordInput, Button, OTPInput, Accordion, etc.
│   └── registration/   # RegistrationCard
├── features/
│   └── registration/   # registrationSlice (cross-step state)
├── hooks/              # useApi, useCountdown, useOtpInput
├── pages/              # Step1…Step8
├── routes/             # AppRoutes + StepGuard
├── utils/              # constants, validators
└── styles/             # tailwind entrypoint
```

## Flow

1. `/register/company` — verify company name + password
2. `/register/details` — email + first/last name; sends OTP
3. `/register/otp` — 6-digit verification with 3-min resend timer
4. `/register/credentials` — password + DOB + phone + (optional) work anniversary + TOS
5. `/register/interests` — multi-select wellness interests (grouped accordion)
6. `/register/pillars` — pick exactly 3 wellbeing pillars (numbered by selection order)
7. `/register/processing` — final POST `/user-registration` with loader video
8. `/register/welcome` — personalized welcome screen

Refreshing on any step restores state from `sessionStorage`. Direct navigation to a later step is blocked by `StepGuard`, which redirects to the earliest unsatisfied step.

## Deployment (Vercel)

1. Push to GitHub.
2. Import the repo in Vercel — framework auto-detects Vite.
3. Add env var: `VITE_API_BASE_URL=https://dev.woliba.io/v1/`.
4. `vercel.json` already provides the SPA rewrite.
5. Deploy.
