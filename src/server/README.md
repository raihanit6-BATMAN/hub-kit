# Server & Backend Directory (`src/server/`)

Keep all server-only code cleanly isolated here so secrets never leak to the browser:

- **Server Actions** (`src/server/actions/`) — Validate all inputs with Zod schemas from `src/lib/validations/`.
- **Database & Auth Clients** (`src/server/db/`, `src/server/auth/`) — Created when needed via:
  - `npm run backend:supabase`
  - `npm run backend:auth`
- **External API Integrations** — Keep secret keys in `.env.local` (never prefix secrets with `NEXT_PUBLIC_`).
