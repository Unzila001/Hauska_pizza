# Hauska Pizza

Hauska Pizza is a full-stack pizza ordering application developed by Igor, ALex, Unzila
and Jukka as a group project for the Web Application Development course at Metropolia University
of Applied Sciences.

The application provides a modern and user-friendly platform where customers can browse the
menu, filters and search products, manage their shopping cart, place delivery or pickup orders and
track their order history.

The application also includes an Admin Dashboard designed to help restaurant administrators
manage menu items, customer orders, customer information, sales reports, and restaurant settings.

The main goal of Hauska Pizza is to simplify the online food ordering experience for customers
while providing restaurant administrators with centralized management platform.

## Target Audience

Hauska Pizza is designed for two main groups of users:

### Customers

- People who want to order pizzas and drinks online.
- Customers who prefer home delivery or restaurant pickup.
- Registered users who want to manage their personal information and track their orders.

### Restaurant Administrators

- Administrators responsible for daily restaurant operations.
- Administrators responsible for managing customer orders and menu items.
- Administrators who monitor sales, customer information and restaurant settings.

## Project Benefits

Hauska Pizza aims to improve the online food ordering experience
and simplify restaurant management through single web application.

### Benefits for Customers

- Easy access to the restaurant menu.
- Clear product description, images and prices.
- Convenient online ordering.
- Flexible delivery and pickup options.
- Easy management of personal information.
- Access to active orders and order history.

### Benefits for Administrators

- Centralized restaurant management through single dashboard.
- Easy management of pizzas, drinks and prices.
- Efficient monitoring and management of customer orders.
- Access to customer information and sales statistics.
- Control over restaurant opening hours and operational settings.
- Flexible management of delivery and pickup services.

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
time.

Run them manually with:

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

### Homepage

The homepage introduces Hauska Pizza and allows customers to explore the restaurant menu,
add products to their shopping cart and access restaurant information.

#### Header and Navigation

- Hauska Pizza logo and branding.
- Clickable logo that navigates users back to the homepage.
- Access to the login and customer profile.
- Shopping cart button with an item count indicator.
- Responsive navigation.

#### Hero Section

- Welcome message introducing Hauska Pizza.
- Featured pizza image.
- Information about pizza preparation and quality.
- Explore our pizzas button that navigates customers to the dedicated
  menu page.

#### Menu Preview

- Display of pizzas and drinks.
- Product images, names, descriptions and prices.
- Product labels and categories.
- Menu search functionality.
- Category filtering.
- Navigation to the complete menu.
- Crowd favourites section.
- Horizontally scrollable pizza selection.
- Add-to-cart functionality.

#### Restaurant Opening Hours and Location

- Display of restaurant name and address.
- Display of restaurant opening hours.
- Interactive map implemented using Leaflet and OpenStreetMap.
- Restaurant location marker.
- Interactive map Zoom control.

#### Footer

- Hauska Pizza logo and slogan: "Good pizza. Good mood".
- Our menu link for accessing the dedicated menu page.
- Restaurant telephone number and email address.
- Find us link for accessing the restaurant location.
- Allergen and dietary information link.
- Instagram, Facebook and TikTok icons.
- Dynamic restaurant contact information managed through
  the Admin Dashboard settings.

#### Back to Top

- Back-to-top button that allows users to quickly return to the top of the page.

### Menu

### Registration and Authentication

### Shopping Cart and Checkout

### Customer Profile

The Customer Profile page is accessible to registered customers after logging into their accounts.
It provides a personal dashboard where customers can manage their account details, access their
orders, mnage favourites and change their password.

#### Dashboard Navigation

- My Profile
- My Orders
- Favourites
- Change Password
- Logout

#### My Profile ---- Personal Infomation

Customers can view and update their personal and delivery information, including:

- First name and last name.
- Email address.
- Phone number.
- Delivery address.
- City.
- Postal code.

The existing account information is automatically displayed when the customer opens their profile.

The Save Changes button allows customers to update their personal information. All changes are saved
in the database and remain available after refreshing the application or logging in again.

#### My Orders

- View active customer orders.
- View order information and current order status.
- Track the progress of placed orders.

#### Order History

- View previous customer orders.
- Access previous order information.
- Completed orders move to History after completion.

#### Favourites

#### Change Password

Customers can securely update their account password through the Change Password section.

- Enter the current password.
- Enter a new password.
- Confirm the new password.
- Validate the current password before updating.
- Display validation and error messages for invalid information.
- Securely fstore the updated password in the database.

#### Logout

Customers can securely log out of their accounts using the Logout option in the dashboard sidebar.

#### Role-Based Access

Regular customers can access their personal dashboard but cannot access administrative functionality.

### Admin Dashboard

The Admin Dashboard is accessible to authorized administrators after logging into their accounts.
It is integrated into Profile page and provides a centralized management platform for daily
restaurant operations.

Administrators have access to both the personal profile dashboard and additional administrative
functionalities.

#### Overview

The Overview section provides a summary of restaurant operations and order activity.

- Today's total orders.
- Today's revenue.
- Number of pending orders.
- Total registered users.
- Current restaurant status (Open or Closed).
- Online ordering availability.
- Recent orders with order ID, amount and status.
- View All option for accessing the complete order management section.

#### Manage Orders

The Manage Orders section allows administrators to monitor and manage customer orders.

- Summary of pending, preparing and completed orders.
- Display of all customer orders in a table.
- Order ID, customer name, order amount and current status.
- Search functionality for finding specific orders.
- Filter orders by status.
- View individual order details.
- Update order status according to the order preparation and delivery process.
- Display of both guest and registered customer orders.
- Display of the number of matching orders.

The supported order statuses include:

- Pending
- Preparing
- Ready for Pickup
- Out for Delivery
- Completed
- Cancelled

#### Manage Menu

The Manage Menu section allows administrators to manage pizzas, drinks and other menu information.

- Display of the total number of menu items, pizzas and drinks.
- Display of all menu items with product name, type and price.
- Search functionality for finding specific menu items.
- Filter menu items by product type.
- Add new menu items.
- Edit existing menu items.
- Update product names, descriptions, prices and categories.
- Upload product images.
- Delete menu items.

Menu information is stored in the database and changes are reflected in the customer-facing menu.

#### Manage Customers

The Manage Customers section provides administrators with access to registered user information.

- Display of the total number of registered users.
- Display of the number of customer cities.
- List of registered users with ID, name, phone number and city.
- Search functionality for finding specific customers.
- View individual customer details.
- Display of the number of matching customers.

This section helps administrators access customer information through a centralized interface.

#### Sales Reports

The Sales Reports section allows administrators to monitor restaurant sales and order statistics.

- Overview of restaurant sales and order activity.
- Display of total orders.
- Order status distribution.
- Visual progress bars representing order status statistics.
- Display of order quantities and percentages for different order statuses.

Sales statistics are based on orders stored in the database.

#### Settings

The Settings section allows administrators to manage restaurant information, opening hours, order
availability and delivery settings.

#### Restaurant Information

- Restaurant name.
- Phone number.
- Email address.
- Restaurant address.

#### Opening Hours

Administrators can configure separate opening and closing times for:

- Monday - Thursday.
- Friday - Sunday.

Updated opening hours are reflected in the customer-facing application.

#### Order Settings

- Restaurant Open: Temporarily open or close the restaurant.
- Accept Online Orders: Enable or disable online ordering.
- Pickup Available: Allow or prevent customers from collecting their orders.
- Delivery Available: Enable or disable delivery orders.
- Estimated Preparation Time: Configure the estimated order preparation time in minutes.

#### Delivery Settings

- Configure the delivery fee in euros.
- Configure the minimum order amount for delivery orders.

These settings apply specifically to delivery orders.

#### Saving and Managing Settings

- Save Changes button to save updated restaurant settings.
- Cancel button to discard unsaved changes.
- Input validation for restaurant and delivery settings.
- Permanent storage of restaurant settings in the MariaDB database.
- Retrieval and updating of settings through the backend API.
- Synchronization of restaurant settings across the frontend application using MobX.

Changes made through the Admin Dashboard are reflected in the relevant customer-facing
sections, including restaurant contact information, opening hours, ordering availability,
preparation time, delivery fees and minimum delivery order requirements.

## Backend Order Validation

The backend independently validates customer orders according to the current restaurant settings.

- Restaurant operational status validation.
- Online ordering availability validation.
- Delivery and pickup availability validation.
- Menu item and price validation.
- Minimum delivery order validation.
- Server-side delivery fee and total price calculation.

This prevents customers from bypassing restaurant ordering restrictions or submitting manipulated
order totals through frontend data.

## Authentication and Session Management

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
