# Hauska Pizza

Hauska Pizza is a full-stack pizza restaurant and online ordering application
built as a Metropolia Web Application Development course project.

**Live application:** [my-web-server-2026.swedencentral.cloudapp.azure.com](https://my-web-server-2026.swedencentral.cloudapp.azure.com/)

## Detailed Project Documentation

For comprehensive information about application functionality, manual testing instructions, database architecture, installation, and Azure deployment, please refer to our [Detailed Project Documentation](docs/DETAILED-DOCUMENTATION.md).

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

  ## Target Audience

  Hauska pizza is designed for two main user groups:

  **Customers:** Individuals who want to browse the resturant menu, order food for delivery or pickup,
  save favourites and manage their online orders.

  **Restaurant Administrators:** Restaurant owners and managers who needs a centralized system to manage menu items,
  customer orders, customer information, sales reports and restaurant settings.

  The restaurant aims to provide simple and user-friendly experience for customers while making daily
  restaurant operations more efficient for administrators.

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
ENABLE_API_DOCS=true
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

The API runs at `http://localhost:3000/api/v1`. Interactive Swagger UI
documentation is available at `http://localhost:3000/api/docs/`.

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

Interactive documentation is available in Swagger UI:

- Live: [Swagger UI](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/)
- OpenAPI JSON: [openapi.json](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/openapi.json)
- Local development: `http://localhost:3000/api/docs/`

Every endpoint below links directly to its Swagger UI operation. The operation
opens with parameter and request-body examples already filled in, and **Try it
out** is enabled. For authenticated requests, call `POST /auth/login` in Swagger
UI first; the browser then sends the session cookie automatically.

The documentation routes are enabled by default. To hide them, set
`ENABLE_API_DOCS=false` in `api/.env` (or the Docker environment) and restart
the API. Both `/api/docs` and `/api/openapi.json` will then return the normal
API 404 response.

### Authentication

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | [`/api/v1/auth/register`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Authentication/register) | Public | Create a customer account |
| `POST` | [`/api/v1/auth/login`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Authentication/login) | Public | Log in and set the session cookie |
| `POST` | [`/api/v1/auth/logout`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Authentication/logout) | Public | Clear the session cookie |
| `GET` | [`/api/v1/auth/me`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Authentication/getCurrentUser) | Public | Get the current user or `null` |
| `PATCH` | [`/api/v1/auth/me`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Authentication/updateCurrentUser) | Customer | Update profile details |
| `PATCH` | [`/api/v1/auth/password`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Authentication/changePassword) | Customer | Change the password |

### Menu, orders, and favourites

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | [`/api/v1/menu`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Menu/getMenu) | Public | List pizzas and drinks |
| `GET` | [`/api/v1/orders`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Orders/listMyOrders) | Customer | List the signed-in customer's orders |
| `GET` | [`/api/v1/orders/:id`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Orders/getMyOrder) | Customer | Get one of the customer's orders |
| `POST` | [`/api/v1/orders`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Orders/createOrder) | Public / Customer | Place a guest or account order |
| `GET` | [`/api/v1/favorites`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Favorites/listFavorites) | Customer | List favourite menu item IDs |
| `POST` | [`/api/v1/favorites/:menuItemId`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Favorites/addFavorite) | Customer | Add a favourite |
| `DELETE` | [`/api/v1/favorites/:menuItemId`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Favorites/removeFavorite) | Customer | Remove a favourite |

### Public settings and system

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | [`/api/v1/settings`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Settings/getSettings) | Public | Get restaurant settings |
| `GET` | [`/api/v1/health`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/System/getHealth) | Public | Health check |
| `GET` | [`/api/v1/`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/System/getApiRoot) | Public | API name and version |

### Admin

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | [`/api/v1/admin/customers`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/listCustomers) | Admin | List customer accounts |
| `GET` | [`/api/v1/admin/orders`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/listAdminOrders) | Admin | List all orders |
| `GET` | [`/api/v1/admin/orders/:id`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/getAdminOrder) | Admin | Get any order |
| `PATCH` | [`/api/v1/admin/orders/:id/status`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/updateOrderStatus) | Admin | Update an order status |
| `GET` | [`/api/v1/admin/menu`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/getAdminMenu) | Admin | Get the menu for administration |
| `POST` | [`/api/v1/admin/menu`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/createMenuItem) | Admin | Create a menu item |
| `PATCH` | [`/api/v1/admin/menu/:id`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/updateMenuItem) | Admin | Update a menu item |
| `DELETE` | [`/api/v1/admin/menu/:id`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/deleteMenuItem) | Admin | Delete a menu item |
| `POST` | [`/api/v1/admin/uploads/menu`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/uploadMenuImage) | Admin | Upload a menu image |
| `PATCH` | [`/api/v1/admin/settings`](https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/docs/#/Admin/updateSettings) | Admin | Update restaurant settings |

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

## How to Test the Application

The application can be tested using three different user roles:

- **Guest:** Browse the menu, search and filter products, add items to the shopping cart, and place an order.
- **Registered Customer:** Test registration, login, profile management, favourites, order details, and order history.
- **Administrator:** Test menu management, order management, customer management, sales reports, and restaurant settings.

For step-by-step testing instructions and expected results, refer to the [Manual Application Testing](docs/DETAILED-DOCUMENTATION.md#manual-application-testing) section of our detailed documentation.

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
