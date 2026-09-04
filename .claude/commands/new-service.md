# New Service

Scaffold a new API service following the project's service pattern.

**Usage:** `/new-service <resource-name> [role]`
- `resource-name`: e.g. `payments`, `classes`, `students`
- `role`: optional — `direction`, `surveillant`, or `cashier`

**Steps:**
1. Look at an existing service in `src/lib/services/` to understand the `fetcher()` pattern
2. Create `src/lib/services/<resource-name>.js` using `fetcher({ payload, token, filters, addOns })`
3. Define route constants from `src/theme/` — never hardcode URLs
4. Export named functions: `getAll<Resource>`, `get<Resource>`, `create<Resource>`, `update<Resource>`, `delete<Resource>` (only what's needed)
5. If a mapper is needed, create `src/lib/utils/mappers/<resource-name>Mapper.js`
6. Add the service to `src/lib/services/index.js` if an index barrel exists

Follow the same import style and error handling as existing services.
