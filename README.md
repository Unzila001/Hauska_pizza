# Hauska Pizza

Hauska Pizza is a full-stack pizza restaurant and online ordering application
built as a Metropolia Web Application Development course project.

**Live application:** [my-web-server-2026.swedencentral.cloudapp.azure.com](https://my-web-server-2026.swedencentral.cloudapp.azure.com/)

## Security

- Passwords are hashed with bcrypt before storage.
- Authentication uses signed JWTs stored in HttpOnly cookies.
- Admin routes require a valid session and check the user's `userType` against
  the database. A JWT claim alone is never trusted.
- Customer order-detail routes verify ownership and omit personal contact and
  address fields from the response.
- Request bodies and route parameters are validated with Zod.
- Database queries use parameterized SQL.
- CORS access is restricted to configured frontend origins.
- Menu image uploads are validated server-side and limited to JPEG, PNG, or
  WebP files up to 5 MB.
- Secrets are kept in gitignored `.env` files.
- The production Docker image runs as a non-root user.
- Production deployments should use HTTPS with secure cookies enabled.

## What the project does

Hauska Pizza provides a customer-facing restaurant website and an ordering
system:

- Customers can browse a menu loaded from the project's own REST API.
- They can search and filter pizzas and drinks, add products to a cart, choose
  delivery or pickup, and place an order.
- Registered customers can manage their profile, view current and past orders,
  open detailed order information, and save favourite menu items.
- Administrators can manage the menu, orders, customers, sales overview, and
  restaurant settings from the Admin Dashboard.

## Why the project is useful

The project combines a restaurant information site with a complete ordering
workflow in one application. Customers get clear prices, product descriptions,
dietary information, and a simple checkout. Restaurant staff get one place to
edit the menu, follow incoming orders, change order statuses, and update
restaurant availability without changing code or database rows manually.

## Features

### Customer features

- Menu and drinks loaded from the backend API
- Search and category filters, including custom categories created by admins
- Product images, descriptions, prices, and order options
- Shopping cart with delivery and pickup selection
- Checkout with guest or registered-customer flow
- Registration, login, profile editing, and password changes
- Active orders, order history, and detailed order views
- Favourite menu items with heart buttons
- Interactive restaurant map using Leaflet and OpenStreetMap
- Responsive layout for desktop, tablet, and mobile

### Administrator features

- Admin Dashboard inside the customer profile page
- Overview with order and revenue statistics
- Order list, detailed order view, and status updates
- Menu item creation, editing, and deletion
- Menu image uploads and custom product categories
- Customer list and customer details
- Sales overview
- Restaurant settings stored in the database

## Tech stack

- **Frontend:** React, Vite, MobX, styled-components, React Router
- **Backend:** Node.js, Express, MariaDB, JWT, Zod
- **Testing:** Vitest, React Testing Library, Node.js test runner
- **Deployment:** Docker and Docker Compose
- **Other:** Leaflet, OpenStreetMap, Multer, bcryptjs

## Project structure

```text
Hauska_pizza/
├── api/                 Express API, database models, migrations and tests
├── frontend/            React single-page application and tests
├── docs/                Database diagram, wireframes and screenshots
├── Dockerfile             Production image with API and frontend
├── docker-compose.yml     App and MariaDB services
├── deploy.sh              Update and restart the Azure container
├── .env.docker.example    Docker environment template
└── README.md
```

## Getting started

### Requirements

- Node.js and npm
- MariaDB or MySQL

### 1. Backend API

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

The API runs at `http://localhost:3000/api/v1`.

Migrations run automatically on startup and create the tables and initial menu
products. The database user needs `CREATE` privileges the first time.

```shell
npm run migrate     # run migrations manually
npm run seed:menu   # re-apply api/data/menu.json if needed
```

### 2. Frontend

```shell
cd frontend
npm install
```

The development environment is configured in `frontend/.env.development`:

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_SITE_URL=http://localhost:5173
```

Start the frontend:

```shell
npm run dev
```

The application runs at `http://localhost:5173`.

## Docker

Docker builds one production image where Express serves both the API and the
compiled React frontend. The Compose setup also runs MariaDB and persists the
database and uploaded images in volumes.

### Local or Azure VM (app + database)

```shell
cp .env.docker.example .env
# Edit .env and use strong passwords/secrets for a real deployment
docker compose up --build -d
```

Open `http://localhost:8080`.

Useful commands:

```shell
docker compose logs -f app
docker compose down
docker compose down -v   # also removes the database and uploads
```

For an Azure VM, set `CORS_ORIGIN` and `VITE_SITE_URL` to the public HTTPS URL,
set `COOKIE_SECURE=true`, open port `8080` or place a reverse proxy in front of
it, and rebuild:

```shell
docker compose up --build -d
```

`VITE_SITE_URL` is compiled into the frontend, so a rebuild is required when the
public domain changes.

### Single container (Azure App Service or Container Apps)

```shell
docker build \
  --build-arg VITE_SITE_URL=https://your-domain.example \
  -t hauska-pizza .

docker run -p 3000:3000 --env-file .env \
  -v hauska_uploads:/app/uploads hauska-pizza
```

For a single container, `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` must
point to an external MariaDB/MySQL database. Set `WEBSITES_PORT=3000` on Azure
App Service, enable `COOKIE_SECURE=true` when serving over HTTPS, and mount
persistent storage at `/app/uploads` so uploaded menu images survive restarts.

### Updating the Azure VM deployment

On the production VM, Apache and MariaDB stay on the host. Apache terminates
HTTPS and proxies requests to the app container on port `3000`. The existing
`api/.env` and `api/uploads` are reused.

After Docker and the Apache proxy are configured once, deploy updates with:

```shell
bash deploy.sh
```

The script pulls the latest code, builds the image, stops the old systemd
service/container, starts the new container, and waits for the health check.
Use `SKIP_PULL=1 bash deploy.sh` when the server should build the current local
checkout without pulling.

## Admin access

`userType` controls access: `1` = customer, `2` = admin.

Admin accounts see the **Admin Dashboard** group in the profile sidebar. All
admin API routes require authentication and an admin role checked against the
database.

```sql
-- Make a user an administrator
UPDATE `user` SET `userType` = 2 WHERE `email` = 'user@example.com';

-- Make a user a customer
UPDATE `user` SET `userType` = 1 WHERE `email` = 'user@example.com';
```

Reload the page after changing a role.

## API overview

### Authentication

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `PATCH /api/v1/auth/me`
- `PATCH /api/v1/auth/password`

### Menu, orders, and favourites

- `GET /api/v1/menu`
- `GET /api/v1/orders`
- `GET /api/v1/orders/:id`
- `POST /api/v1/orders`
- `GET /api/v1/favorites`
- `POST /api/v1/favorites/:menuItemId`
- `DELETE /api/v1/favorites/:menuItemId`

### Public settings and health

- `GET /api/v1/settings`
- `GET /api/v1/health`

### Admin

- `GET /api/v1/admin/customers`
- `GET /api/v1/admin/orders`
- `GET /api/v1/admin/orders/:id`
- `PATCH /api/v1/admin/orders/:id/status`
- `GET /api/v1/admin/menu`
- `POST /api/v1/admin/menu`
- `PATCH /api/v1/admin/menu/:id`
- `DELETE /api/v1/admin/menu/:id`
- `POST /api/v1/admin/uploads/menu`
- `PATCH /api/v1/admin/settings`

## Database

The main tables are `user`, `menu_items`, `orders`, `order_items`, `favorites`,
`restaurant_settings`, and `revision`. Migrations are stored in
`api/migrations` and tracked by the `revision` table.

![Hauska Pizza database schema](docs/database-diagram.png)

The editable draw.io source is [docs/database.drawio](docs/database.drawio).

## Testing

```shell
# Backend
cd api
npm test

# Frontend
cd frontend
npm test
```

Backend tests cover validation schemas, API errors, admin access, favourites,
and customer order privacy. Frontend tests cover menu helpers, price formatting,
form validation, the favourites store, and component rendering.

## Design documentation

### Paper wireframes

The team started by sketching the site on paper. The sketches explored how
customers would navigate the site, browse the menu, and sign in. They also
mapped out the admin dashboard's sidebar, sales overview, and recent orders.

| Navigation, sign-in, and dashboard | Homepage, menu, and admin layouts |
| --- | --- |
| [![Paper sketches of navigation, sign-in, and the admin dashboard](docs/wireframes/paper_wireframe1.jpg)](docs/wireframes/paper_wireframe1.jpg) | [![Paper sketches of the homepage, menu, and admin layouts](docs/wireframes/paper_wireframe2.webp)](docs/wireframes/paper_wireframe2.webp) |

### Figma mockups

The team refined the paper layouts in Figma. The customer mockups added
product photos, prices, and search to the menu. The cart showed where customers
could change quantities and choose delivery or pickup. The admin mockups
developed the menu editor and the forms staff would use to add or edit items.

| Homepage | Menu |
| --- | --- |
| [![Figma homepage with featured pizzas and restaurant information](docs/wireframes/main_page.webp)](docs/wireframes/main_page.webp) | [![Figma menu with pizza cards, search, and category filters](docs/wireframes/menu_page.webp)](docs/wireframes/menu_page.webp) |

| Shopping cart | Sign-in |
| --- | --- |
| [![Figma shopping cart with quantity controls and delivery options](docs/wireframes/shoppingcart.webp)](docs/wireframes/shoppingcart.webp) | [![Figma sign-in screen with email and password fields](docs/wireframes/login_page.webp)](docs/wireframes/login_page.webp) |

[Cart icon with an item-count badge](docs/wireframes/cart_wireframe.webp)

| Admin menu editor | Create a drink | Edit an item |
| --- | --- | --- |
| [![Figma admin menu editor with item cards and filters](docs/wireframes/admin_edit_menu.webp)](docs/wireframes/admin_edit_menu.webp) | [![Figma form for creating a drink](docs/wireframes/create_item_drink.webp)](docs/wireframes/create_item_drink.webp) | [![Figma form for editing a menu item](docs/wireframes/edit_item.webp)](docs/wireframes/edit_item.webp) |

### Application screenshots

[Homepage](docs/preview/homepage.png) · [Menu](docs/preview/menu.png) ·
[Shopping cart](docs/preview/shopping-cart.png) ·
[Admin dashboard](docs/preview/admin-dashboard.png) · [All screenshots](docs/preview/)

## Team

Built by Igor, Alex, Unzila, and Jukka.
