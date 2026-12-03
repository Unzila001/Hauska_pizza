# Hauska Pizza

## Project Introduction

Hauska Pizza is a full-stack pizza ordering web application developed by
Igor, Alex, Unzila and Jukka as a group project for the Web Application
Development course at Metropolia University of Applied Sciences.

The application provides a modern and user-friendly platform where customers
can browse pizzas and drinks, create an account, manage their profile, place
an online order and select delivery and pickup option.

The application also includes an admin dashboard designed to help restaurant
admins manage menu items, customer orders, customer information, sales reports
and restaurant settings.

The main goal of Hauska Pizza is to simplify the online food ordering experience
for customers while providing restaurant administrators with a centralized management platform.

## Target Audience

Hauska Pizza is designed for two main groups of users:

### Customers

- People who want to order pizzas and drinks online.
- Customers who prefer home delivery or restaurant pickup.
- Registered users who want to manage their personal information and enjoy a
  convenient online ordering experience.

### Restaurant Administrators

- Restaurant administrators who want to manage daily restaurant operations.
- Administrators responsible for managing customer orders and menu items.
- Administrators who monitor sales, customer information and restaurant settings.

### User Roles and Permissions

| Functionality              | Customer | Administrator |
| -------------------------- | :------: | :-----------: |
| Browse menu                |    ✅    |      ✅       |
| Place orders               |    ✅    |       —       |
| Manage own profile         |    ✅    |       —       |
| Manage menu items          |    ❌    |      ✅       |
| Manage customer orders     |    ❌    |      ✅       |
| Manage customers           |    ❌    |      ✅       |
| View sales reports         |    ❌    |      ✅       |
| Manage restaurant settings |    ❌    |      ✅       |

## Project Benefits

Hauska Pizza aims to improve the online food ordering experience
and simplify restaurant management through single web application.

### Benefits for Customers

- Easy access to the restaurant menu.
- Clear pizza description, images and prices.
- Convenient online ordering.
- Flexible delivery and pickup options.
- Easy management of personal information.

### Benefits for Administrators

- Centralized restaurant management through single dashboard.
- Easy management of pizzas, drinks and prices.
- Efficient monitoring and management of customer orders.
- Access to customer information and sales statistics.
- Control over restaurant opening hours and operational settings.
- Flexible management of delivery and pickup services.

## Application Functionalities

### Homepage

The homepage introduces Hauska Pizza and allow customers to explore
the restaurant menu, add products to their cart and access restaurant
information.

#### Header and Navigation

- Hauska Pizza logo and branding.
- Clickable logo that navigates users back to the homepage.
- Access to the customer profile.
- Shopping cart button with an item count indicator (how many items in cart).

#### Hero Section

- Welcome message introducing Hauska Pizza.
- Featured pizza image.
- Information about pizza preparation and quality.
- Explore our pizzas button that navigates customers to the dedicated
  menu page.

  #### Menu Section
  - Display of pizzas and drinks.
  - Product images, names, descriptions and prices.
  - Product labels such as Classic, BestSeller, Fan Favourite and
    Vegetarian.
  - Menu search field.
  - Menu navigation and filtering:
    - All items ( Navigates to dedicated Menu page ).
    - Best Sellers
    - Vegetarian
    - Something different
    - Drinks

- Crowd favourites section.
- Horizontally scrollable pizza selection.
- Add-to-cart buttons ( + ) for individual products.

#### Our Story

- Introduction to Hauska Pizza.
- Information about restauranst's concept and values.
- Images representing traditional pizza preparation.

#### Join Hauska

- Invitation to customers to join the Hauska community.
- Join Hauska button.

#### Restaurant Opening Hours and Location

- Display of restaurant name and address.
- Display of restaurant opening hours.
- Interactive map implemented using Leaflet and OpenStreetMap.
- Restaurant location marker.
- Interactive map Zoom control.

#### Footer

- Restaurant logo and slogan.
- Navigation to the menu, restaurant information and location.
- Restaurant telephone and email address.
- Allergen and dietary information link.
- Instagram, Facebook and TikTok icons.
- Privacy Policy and Terms & Conditions links.
- Copyright information and project team credits.

#### Restaurant Settings Integration

- Integration with shared restaurant settings.
- Dynamic display of restaurant name and contact information.
- Dynamic display of restaurant address and opening hours.
- Online ordering availability controlled through Admin Dashboard Settings tab.
- Synchronization between the homepage and admin dashboard through
  shared application state using MobX.

## Applications

- `frontend/` — Customer-facing application and admin dashboard built
  using React, Vite and MobX.
- `api/` — Backend REST API built using Express, MariaDB, JWT and Zod.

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

Migrations run on startup. They create the database, the `revision` table, the
application tables, and seed the initial menu products. Run them manually with
`npm run migrate`. The database user needs `CREATE` privileges the first time.

The separate `npm run seed:menu` command is only needed to re-apply
`api/data/menu.json` manually.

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
- `GET /api/v1/menu`
- `GET /api/v1/orders` — current customer's orders
- `POST /api/v1/orders`
- `GET /api/v1/admin/customers`
- `GET /api/v1/admin/orders`
- `GET /api/v1/admin/orders/:id` — order details with items
- `PATCH /api/v1/admin/orders/:id/status`
- `GET /api/v1/admin/menu`
- `POST /api/v1/admin/menu`
- `PATCH /api/v1/admin/menu/:id`
- `DELETE /api/v1/admin/menu/:id`
- `POST /api/v1/admin/uploads/menu` — upload a menu image (JPEG, PNG or WebP, max 5 MB)
- `GET /api/v1/health`

Menu images are stored in `api/uploads/menu` and served from `/uploads`.
GIF and video uploads are rejected.

## User roles

`userType` controls access: `1` = customer, `2` = admin.

Admin accounts see an **Admin Dashboard** group in the profile sidebar. The
admin sections render in the same dashboard as the customer sections; there is
no separate admin page.

```sql
-- Make a user admin
UPDATE `user` SET `userType` = 2 WHERE `email` = 'user@example.com';

-- Make a user a customer
UPDATE `user` SET `userType` = 1 WHERE `email` = 'user@example.com';
```

Reload the page after changing a role.

## Database

Migrations live in `api/migrations` and create `user`, `menu_items`, `orders`,
and `order_items`. They are tracked in the `revision` table and must be numbered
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
npm run seed:menu
npm run dev
npm start
```

Frontend:

```shell
npm run dev
npm run build
npm run lint
```
