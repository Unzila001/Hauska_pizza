# Hauska Pizza

Full-stack pizza ordering website.

- `frontend/` — React, Vite, MobX
- `api/` — Express, MariaDB, JWT, Zod

## Requirements

- Node.js and npm
- MariaDB or MySQL

## Setup

### 1. API

```shell
cd api
npm install
cp .env.example .env
npm run dev
```

Fill in the database values before starting:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=replace-me
DB_PASSWORD=replace-me
DB_NAME=replace-me
JWT_SECRET=replace-me
JWT_EXPIRES_IN=7d
COOKIE_SECURE=false
COOKIE_SAME_SITE=lax
CORS_ORIGIN=http://localhost:5173
```

API: `http://localhost:3000/api/v1`

The API runs migrations on startup. On a fresh machine it creates the
database, the `revision` table, and the `user` table automatically. Each
migration increases the revision by 1, and only migrations above the stored
revision are applied. The database user needs `CREATE` privileges the first
time. You can also run the migrations manually:

```shell
npm run migrate
```

### 2. Frontend

```shell
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

Set the API URL in `frontend/.env.development`:

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_SITE_URL=http://localhost:5173
```

`VITE_SITE_URL` is used for Open Graph link previews and the canonical URL. Set
it to the public production URL before building.

## Auth

- Login and registration set a JWT in an HttpOnly `hauska_session` cookie
- The frontend sends requests with `credentials: "include"`
- MobX keeps only the current user in memory
- The token is not stored in localforage
- `GET /auth/me` restores the session after a page reload
- The header shows a Profile button when logged in

## Routes

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `PATCH /api/v1/auth/me` — partial profile update
- `GET /api/v1/health`

## Database

Migrations live in `api/migrations`. The runner creates the database named by
`DB_NAME`, the `revision` table, and the initial `user` table.

The `revision` table stores the migration currently applied. Each migration
increases that number by 1, so only newer migrations run. Migration files must
be numbered sequentially: `001-...sql`, `002-...sql`, and so on. Existing
`schema_migrations` data from older versions is imported once to initialize the
revision.

The `user` table contains:

```text
ID, firstName, lastName, email, phoneNumber,
adress, city, postalcode, userType, hash
```

`email` and `hash` are required for login and registration. Set
`DB_USER_TABLE` in `.env` if the table has a different name.

If the database user cannot create databases, create `DB_NAME` manually once
and run `npm run migrate`.

## Scripts

API:

```shell
npm run migrate
npm run dev
npm start
```

Frontend:

```shell
npm run dev
npm run build
npm run lint
```
