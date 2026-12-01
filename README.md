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
```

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

The API expects a `user` table with these main columns:

```text
ID, firstName, lastName, email, phoneNumber,
adress, city, postalcode, userType, hash
```

`email` and `hash` are required for login and registration. Set
`DB_USER_TABLE` in `.env` if the table has a different name.

## Scripts

API:

```shell
npm run dev
npm start
```

Frontend:

```shell
npm run dev
npm run build
npm run lint
```
