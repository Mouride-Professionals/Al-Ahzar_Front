# Al-Ahzar Front — Claude Code Guide

## Commands
```bash
yarn dev          # Dev server (Node inspector enabled)
yarn build        # Production build
yarn lint         # ESLint
yarn prettier     # Format all files
```
No test runner configured.

## Architecture
- **Next.js 15** (Pages Router) + **React 19** + **JavaScript**
- **Chakra UI v2** for components, **Emotion** for custom styling
- **NextAuth.js** — JWT sessions, Keycloak & Strapi credential providers
- **Axios** client in `src/lib/api.js` — auto-injects Bearer token, 10s timeout
- **next-intl** — FR/AR/EN, default Arabic, RTL/LTR via `RTLProvider`

## Directory Structure
```
src/
  pages/          # Route pages (role-based: direction/, surveillant/, cashier/)
  components/     # UI (common/, forms/, layout/, modals/, func/)
  lib/
    api.js        # Axios client + interceptors
    services/     # API service functions (wrap fetcher())
    handlers/     # Form submit orchestrators
    utils/        # Hooks, mappers, validators, cache, context
  constants/      # App constants
  theme/          # Routes, form config, colors, i18n messages
```

## Key Patterns
- **Path aliases**: `@components`, `@services`, `@hooks`, `@utils`, `@constants` (see `jsconfig.json`)
- **Service pattern**: `services/*.js` → `fetcher({ payload, token, filters, addOns })`
- **Handlers**: `lib/handlers/index.js` orchestrates form → service → toast/redirect
- **Mappers**: `lib/utils/mappers/` normalize API responses
- **Caching**: `serverCache.js` (node-cache, TTL 60s), `sessionCache.js` (client)
- **State**: React Context (`SchoolYearContext`), custom hooks, NextAuth session
- **Routing/RBAC**: `src/middleware.js` enforces auth + role-based redirects
- **Theme-driven URLs**: Routes/endpoints defined in `src/theme/`, never hardcoded

## Conventions
- **Formik + Yup/Zod** for form validation
- **Mappers** transform form data → API payload (never mutate raw API response)
- All UI strings from `messages/{locale}.json` via `next-intl`
- Commits must follow Conventional Commits (enforced by commitlint + husky)
- Prettier: single quotes, 2-space indent, trailing commas, semicolons

## Deployment
- Vercel (`.vercel/`), Docker (`Dockerfile`), CI via Jenkinsfile / GitHub Actions
