# Hauska Pizza

Hauska Pizza is a full-stack pizza ordering application built as a Metropolia
Web Application Development group project.

Customers can browse the menu, apply category filters and search, manage a cart,
place delivery or pickup orders, and track their order history. Administrators
manage orders, menu items, customers, sales, and restaurant settings from the
same profile dashboard.

## Tech stack

- **Frontend:** React, Vite, MobX, styled-components, React Router
- **Backend:** Node.js, Express, MariaDB, JWT, Zod

## Project structure

```text
api/        Express API, MariaDB migrations and menu seed data
frontend/   React single-page application
```

## Requirements

- Node.js and npm
- MariaDB or MySQL

## Setup

### 1. API

```shell
cd api
npm install
cp .env.example .env
```

Configure `api/.env`:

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
CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
```

Start the API:

```shell
npm run dev
```

API: `http://localhost:3000/api/v1`

Migrations run automatically on startup. They create the database, tables, and
initial menu products. The database user needs `CREATE` privileges the first
time. Run them manually with:

```shell
npm run migrate
```

`npm run seed:menu` re-applies `api/data/menu.json` if needed.

### 2. Frontend

```shell
cd frontend
npm install
```

Configure `frontend/.env.development`:

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_SITE_URL=http://localhost:5173
```

Start the frontend:

```shell
npm run dev
```

Frontend: `http://localhost:5173`

`VITE_SITE_URL` is used for link previews and the canonical URL.

## Features

- Homepage browsing with pizza and drink filters, search, and a **View menu** link
- Customer menu with search and category filters
- Cart with delivery and pickup options
- Customer registration, login, profile editing, and password changes
- Active orders and order history
- Completed orders move to History one hour after completion
- Admin dashboard inside the profile page
- Order details, order status updates, customer list, and sales overview
- Menu CRUD with image uploads and custom categories
- Restaurant settings shared through MobX
- Automated frontend and API tests

## Auth

Authentication uses a JWT stored in an HttpOnly cookie. Frontend requests send
credentials with `credentials: "include"`, and `GET /auth/me` restores the
session on page load.

## API routes

### Auth

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `PATCH /api/v1/auth/me` — update profile
- `PATCH /api/v1/auth/password` — change password

### Menu and orders

- `GET /api/v1/menu`
- `GET /api/v1/orders` — current customer's orders
- `POST /api/v1/orders`

### Admin

- `GET /api/v1/admin/customers`
- `GET /api/v1/admin/orders`
- `GET /api/v1/admin/orders/:id` — order details with items
- `PATCH /api/v1/admin/orders/:id/status`
- `GET /api/v1/admin/menu`
- `POST /api/v1/admin/menu`
- `PATCH /api/v1/admin/menu/:id`
- `DELETE /api/v1/admin/menu/:id`
- `POST /api/v1/admin/uploads/menu` — upload a menu image

### Health

- `GET /api/v1/health`

## User roles

`userType` controls access: `1` = customer, `2` = admin.

Admin accounts see an **Admin Dashboard** group in the profile sidebar. Admin
sections render in the same page as the customer sections; there is no separate
admin page.

```sql
-- Make a user admin
UPDATE `user` SET `userType` = 2 WHERE `email` = 'user@example.com';

-- Make a user a customer
UPDATE `user` SET `userType` = 1 WHERE `email` = 'user@example.com';
```

Reload the page after changing a role.

## Uploads

Menu images are stored in `api/uploads/menu` and served from `/uploads`.
JPEG, PNG, and WebP files are accepted up to 5 MB. GIF and video uploads are
rejected.

## Database

Migrations live in `api/migrations` and create `user`, `menu_items`, `orders`,
and `order_items`. Applied migrations are tracked in the `revision` table. New
migrations must use sequential numbers, for example `005-add-example.sql`.

## Tests

The API uses Node's built-in test runner. The frontend uses Vitest with jsdom
and Testing Library.

Automated tests cover:

- Menu category helpers and price formatting
- Login and registration validation
- The `CategoryButton` React component
- API error helpers and admin access checks
- Order and menu validation schemas, including rejected statuses

```shell
# API
cd api
npm test

# Frontend
cd frontend
npm test
```

## Scripts

### API

```shell
npm run migrate
npm run seed:menu
npm run dev
npm start
npm test
```

### Frontend

```shell
npm run dev
npm run build
npm run lint
npm test
npm run test:watch
```
