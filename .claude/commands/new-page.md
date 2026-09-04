# New Page

Scaffold a new dashboard page following the project's role-based routing.

**Usage:** `/new-page <role>/<resource> [list|create|edit|detail]`
- `role`: `direction`, `surveillant`, or `cashier`
- `resource`: e.g. `classes`, `payments`, `students`
- type defaults to `list` if omitted

**Steps:**
1. Check `src/pages/dashboard/<role>/` for an existing similar page to follow
2. Create the page at `src/pages/dashboard/<role>/<resource>/[type].js`
3. Use `getServerSideProps` with NextAuth `getServerSession` for auth + data fetching
4. Wrap content in the role's layout component (check `src/components/layout/`)
5. All UI strings via `useTranslations()` — add keys to `messages/{locale}.json` for FR/AR/EN
6. Formik + Yup/Zod for any forms; call handlers from `src/lib/handlers/index.js`
7. Use Chakra UI components; respect RTL via `RTLProvider`
8. Register the route in `src/theme/` if needed — never hardcode paths

Do not hardcode any URLs or API endpoints.
