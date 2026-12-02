# Hauska Pizza

Full-stack pizza ordering website.

- `frontend/` — React, Vite, MobX
- `api/` — Express, MariaDB, JWT, Zod

## Preview

![Hauska Pizza home menu](docs/home-menu.jpg)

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

Migrations run on startup. They create the database, the `revision` table, and
the application tables. Run them manually with `npm run migrate`. The database
user needs `CREATE` privileges the first time.

### 2. Frontend

```shell
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_SITE_URL=http://localhost:5173
```

`VITE_SITE_URL` is used for link previews and the canonical URL.

## Auth

- Login and registration set the JWT in an HttpOnly cookie
- The frontend sends requests with `credentials: "include"`
- MobX keeps the current user in memory
- `GET /auth/me` restores the session

## Routes

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `PATCH /api/v1/auth/me` — update profile
- `PATCH /api/v1/auth/password` — change password
- `POST /api/v1/orders`
- `GET /api/v1/admin/customers`
- `GET /api/v1/admin/orders`
- `PATCH /api/v1/admin/orders/:id/status`
- `GET /api/v1/health`

## User roles

`userType` controls access: `1` = customer, `2` = admin.

```sql
-- Make a user admin
UPDATE `user` SET `userType` = 2 WHERE `email` = 'user@example.com';

-- Make a user a customer
UPDATE `user` SET `userType` = 1 WHERE `email` = 'user@example.com';
```

Reload the page after changing a role.

## Database

Migrations live in `api/migrations` and create `user`, `orders`, and
`order_items`. They are tracked in the `revision` table and must be numbered
sequentially.

```text
user: ID, firstName, lastName, email, phoneNumber,
      adress, city, postalcode, userType, hash
```

`email` and `hash` are required for login. Set `DB_USER_TABLE` if the table has
a different name.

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
