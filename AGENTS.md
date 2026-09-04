# Repository Guidelines

## Project Structure & Module Organization
This is a Next.js frontend using the Pages Router. Route files live in `src/pages` (`src/pages/api` for API routes, `src/pages/dashboard` and `src/pages/auth` for feature areas). Reusable UI is under `src/components`, with shared widgets in `src/components/common`, forms in `src/components/forms`, and layout wrappers in `src/components/layout`. Business and integration code lives in `src/lib`, theme tokens in `src/theme`, global styles in `src/styles`, static assets in `public`, and translations in `messages`. Environment-specific YAML files are stored in `config/`.

## Build, Test, and Development Commands
Use Yarn because the repo includes `yarn.lock`.

- `yarn`: install dependencies.
- `yarn dev`: start the local Next.js dev server with Node inspector enabled.
- `yarn build`: create a production build.
- `yarn start`: run the production server locally.
- `yarn lint`: run Next.js ESLint checks.
- `yarn prettier`: format the repository with Prettier.
- `yarn prepare`: install Husky hooks.

## Coding Style & Naming Conventions
The codebase is JavaScript-first, not TypeScript. Prettier enforces 2-space indentation, semicolons, single quotes, and ES5 trailing commas. ESLint extends `next`, `next/core-web-vitals`, and `prettier`; run `yarn lint` before opening a PR. Prefer PascalCase for React components such as `BackButton.js` and `Hero.js`. Keep route folders and page files lowercase where they map to URLs, for example `src/pages/auth/login.js`.

## Testing Guidelines
There is currently no dedicated test runner or coverage script in `package.json`. For now, treat `yarn lint` and `yarn build` as the minimum verification gate, then manually test the affected page flows and any touched API routes. If you add automated tests, place them near the feature as `*.test.js` or in a local `__tests__` folder and include the run command in your PR.

## Commit & Pull Request Guidelines
Follow Conventional Commits. Recent history uses subjects like `fix: ...`, `feat: ...`, and `refactor: ...`, and `commitlint.config.js` defines the accepted types. Keep commit headers under 100 characters and use lowercase types and scopes. For PRs, include a short description, linked issue or task, screenshots for UI changes, and a note about config or translation updates. Husky hooks exist, but their commands are currently commented out, so run lint and build manually before pushing.

## Security & Configuration Tips
Do not commit secrets. Vercel deployment depends on repository secrets in `.github/workflows/vercel.yml`, and runtime settings are split across `config/development.yml` and `config/production.yml`. When changing user-facing text, update the matching locale files in `messages/`.
