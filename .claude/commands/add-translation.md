# Add Translation

Add a new i18n key across all locale files.

**Usage:** `/add-translation <key.path> <fr-value> <ar-value> [en-value]`

**Steps:**
1. Open `messages/fr.json`, `messages/ar.json`, and `messages/en.json`
2. Insert the key at the correct nested path, keeping keys alphabetically sorted within their section
3. For Arabic, ensure the value uses proper RTL text; leave `en` same as `fr` if not provided
4. Verify the key doesn't already exist (grep first)
5. Show a summary of what was added in each file

**Reminder:** Use `useTranslations('namespace')` in components — namespace maps to the top-level key in the JSON.
