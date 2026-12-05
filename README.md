# Hauska Pizza

Hauska Pizza is a full-stack pizza ordering application developed by Igor, Alex, Unzila
and Jukka as a group project for the Web Application Development course at Metropolia University
of Applied Sciences.

The application provides a modern and user-friendly platform where customers can browse the
menu, filter and search products, manage their shopping cart, place delivery or pickup orders and
track their order history.

The application also includes an Admin Dashboard designed to help restaurant administrators
manage menu items, customer orders, customer information, sales reports, and restaurant settings.

The main goal of Hauska Pizza is to simplify the online food ordering experience for customers
while providing restaurant administrators with centralized management platform.

The application supports both desktop and mobile devices and is delpoyed on Microsoft Azure.

## Target Audience

Hauska Pizza is designed for two main groups of users:
Customers and restaurant administrators.

### Customers

#### Guest Customers

- People who want to browse pizzas and drinks without creating an account.
- Customers who want to search and filter menu products.
- Customers who prefer home delivery or restaurant pickup.
- Customers who want to place order without registering.

#### Registered Customers

- Customers who want to create and manage a personal account.
- Customers who want to save and update their personal information.
- Customers who prefer faster checkout using their saved information.
- Customers who want to track active orders abd view their order history.
- Customers who want to order using desktop or mobile devices.

### Restaurant Administrators

- Administrators responsible for daily restaurant operations.
- Administrators responsible for managing customer orders and order statuses.
- Administrators responsible for managing menu items, prices and availability.
- Administrators who monitor sales reports and order statistics.
- Administrators who need access to registered customer information.
- Administrators responsible for restaurant opening hours, contact information,
  delivery charges, minimum order amounts and operational settings.

## Project Benefits

Hauska Pizza aims to improve the online food ordering experience
and simplify restaurant management through a single web application.

### Benefits for Customers

- Easy access to the restaurant menu.
- Clear product descriptions, images and prices.
- Convenient online ordering with or without account.
- Automatic calculation of order totals and delivery charges.
- Clear information about minimum order amounts and estimated
  preparation times.
- Flexible delivery and pickup options.
- Easy management of personal information.
- Access to active orders and order history.
- Responsive design for desktop, tablets and mobile devices.

### Benefits for Administrators

- Centralized restaurant management through a single dashboard.
- Easy management of pizzas, drinks, prices and product images.
- Efficient monitoring and management of customer orders.
- Access to registered customer information and sales statistics.
- Control over restaurant opening hours and operational settings.
- Flexible management of delivery and pickup services.
- Control over delivery charges, minimum order amounts and estimated
  preparation times.
- Ability to enable or disable online ordering.
- Persistent storage of restaurant information, menu items, customer
  accounts and orders in the MariaDB database.
- Automatic reflection of saved restaurant settings in the customer-facing application.
- Access to administrative functions from desktop and mobile devices.

## Tech Stack

### Frontend

- React - Component-based user interface development.
- Vite - Frontend development server and production build tool.
- MobX - Application state management.
- styled-components - Component styling and responsive design.
- React Router - Client-side navigation and routing.
- Leaflet and OpenStreetMap - Interactive restaurant location map.

### Backend

- Node.js - JavaScript runtime environment
- Express - REST API development and server-side routing.
- Zod - Server-side data validation.
- Multer - Product image upload handling.

### Database

- MariaDB - Relational database management system.
- MariaDB Connector/Node.js - Database connectivity.
- SQL - Database queries, migrations and data management.

### Authentication and Security

- JSON Web Tokens (JWT) - User authentication.
- HTTP-only cookies - Authentication session management
- bcryptjs - Password hashing
- Role-based access control - Customer and administrator permissions.
- CORS - Cross-origin resource sharing configuration.

### Testing and Code Quality

- Node.js Test Runner - Backend automated testing
- Vitest - Frontend automated testing
- React Testing Library - React component testing
- jsdom - Browser environment simulation for frontend tests.
- ESLint - JavaScript code quality and consistency checks.

### Deployment and Hosting

- Microsoft Azure - Cloud virtual machine hosting.
- Ubuntu Linux - Production server operating system.
- Apache HTTP Server - Frontend hosting and API reverse proxy.
- systemd - Backend service management and automatic restart.
- Let's Encrypt - SSL/TLS certificate for secure HTTPS connections.

### Version Control and Development Tools

- Git - Source code version control
- GitHub - Repository hosting and team collaboration.

## Project structure

The project is organized as a monorepo containing seperate frontend
and backend applications.

```text
Hauska_pizza/
├── api/          Express REST API and database integration
├── frontend/     React single-page application
└── README.md     Project documentation
```

### Backend (API)

- REST API routes and controllers.
- Business logic and service functions.
- Database models and queries.
- Authentication and authorization middleware.
- Server-side validation schemas.
- Database migrations and initial menu data.
- Product image uploads.
- Automated backend tests.

### Frontend (frontend)

- Reusable React components.
- Application pages and navigation.
- Customer Profile and Admin Dashboard.
- MobX state management.
- API communication utilities.
- Responsive styling and layouts.
- Static assets and product images.
- Automated frontend tests.

## Requirements

The following software is required to install and run the application
locally:

- Node.js (LTS version compatible with the project dependencies).
- npm - (Node Package Manager).
- MariaDB database server.
- Git for cloning the project repository.
- A modern web browser, such as FireFox, Chrome or Edge.

### Recommended Development Tools

- Visual Studio Code - Source code editing.
- HeidiSQL - Database management and inspection.
- Postman - REST API testing.

### Additional Requirements

- Access to the GitHub project repository.
- A running MariaDB server with valid database credentials.
- Environment configuration files for the backend and frontend.
- An internet connection for loading the interactive restaurant map.

## Installation and Setup

Follow the instuction below to install and run Hauska Pizza in a
local development environment.

### 1. Clone the Repository

```shell
git clone https://github.com/Unzila001/Hauska_pizza.
cd Hauska_pizza
```

Access to the GitHiub repository is required as repo is private.

### 2. Database Preparation

- Install and start the MariaDB database server.
- Ensure that the database server is running.
- Prepare valid database user credentials.
- Ensure that the database user has the necessary permissions
  to create and manage the application database and tables.

The application uses database migrations to create the required
database structure and populate the initial menu data.

### 3. Backend Setup

Open a terminal in the project root directory.

```shell
cd api
npm install
```

Create the backend environment configuration file.

For Linux and macOS:

```shell
cp .env.example .env
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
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

Do not commit the `.env` file or expose database passwords
and authentication secrets.

### 4. Database Migrations

Database migrations run automatically when the backend starts.

They create the required database structure, tables,
initial menu products and default restaurant settings.

Migrations can also be executed manually from the `api` directory:

```shell
npm run migrate
```

To reapply the initial menu data when needed:

```shell
npm run seed:menu
```

Note that reseeding menu data may overwrite changes made to
existing seeded menu products.

### 5. Start the Backend

From the `api` directory, run:

```shell
npm run dev
```

The backend API is available at:

API: `http://localhost:3000/api/v1`

To verify that the API is running, open:

HEALTH: `http://localhost:3000/api/v1/health`

The health endpount should return a successful response.

Keep the backend termonal running.

### 6. Frontend Setup

Open a second terminal in the project root directory.

```shell
cd frontend
npm install
```

Create or configure `frontend/.env.development`:

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_SITE_URL=http://localhost:5173
```

`VITE_API_URL` defines the backend API address.

`VITE_SITE_URL` is used for link previews and the canonical URL.

### 7. Start the Frontend

From the `frontend` directory, run:

```shell
npm run dev
```

Open the application in a web browser:

`http://localhost:5173`

Both the frontend and backend development servers must remain
running while using the application.

### 8. Verify the Installation

After starting both applications, verify that:

- The homepage loads successfully.
- Menu products are displayed.
- Restaurant information and opening hours are displayed.
- Products can be added to the shopping cart.
- Customer registration and login are available.
- The backend API responds successfully.

The application is now ready for local development and testing.

## Features

### Homepage

The homepage introduces Hauska Pizza and allows customers to explore the restaurant menu,
add products to their shopping cart and access restaurant information.

#### Header and Navigation

- Hauska Pizza logo and branding.
- Clickable logo that navigates users back to the homepage.
- Access to the login and customer profile.
- Shopping cart button with an item count indicator.
- Responsive navigation for desktop and mobile devices.

#### Hero Section

- Welcome message introducing Hauska Pizza.
- Featured pizza image.
- Information about pizza preparation and quality.
- Explore our pizzas button that navigates customers to the dedicated
  menu page.

#### Menu Preview

- Dynamic display of pizzas and drinks retrieved from the backend API.
- Product images, names, descriptions and prices.
- Product labels and categories.
- Menu search functionality.
- Category filtering.
  - All items.
  - Best sellers.
  - Vegetarian.
  - Something different.
  - Drinks
- View menu link for accessing the complete menu.
- Crowd favourites section.
- Navigation to the complete menu.
- Crowd favourites section.
- Horizontally scrollable pizza selection.
- Add-to-cart functionality.
- Automatic update of the shopping cart item count.

#### Restaurant Opening Hours and Location

- Display of restaurant name and address.
- Display of restaurant opening hours.
- Interactive map implemented using Leaflet and OpenStreetMap.
- Restaurant location marker.
- Interactive map zoom control.
- Dynamic restaurant information retriebed from the backend.
- Restaurant information updated through the Admin Dashboard.

#### Footer

- Hauska Pizza logo and slogan: "Good pizza. Good mood".
- Our menu link for accessing the dedicated menu page.
- Restaurant telephone number and email address.
- Find us link for accessing the restaurant location.
- Allergen and dietary information link.
- Instagram, Facebook and TikTok icons.
- Dynamic restaurant contact information managed through
  the Admin Dashboard settings.
- Privacy Policy link.
- Terms and Conditions link.
- Copyright information.
- Project group member credits.
- Leaflet attribution link.

Restaurant contact informartion is retrieved from the database through the backend API
and reflected saved changes made by administrators in Restaurant settings.

#### Back to Top

- Allows users to quickly return to the top of the page.
- Improve navigation on longer pages.

#### Responsive Design

The homepage adapts to different screen sizes, including desktop,
tablet and mobile devices.

- Responsive header and navigation.
- Adaptive hero section and product layouts.
- Responsive restaurant information and map.
- Category buttons wrap onto additional rows on smaller screens.
- All category filters remain accessible on mobile devices.
- The View menu link remains visible and accessible.
- Responsive footer layout.
- Touch-friendly navigation and interactive elements.

### Menu

The Menu page allows customers to browse the complete selection of pizzas and drinks
available at Hauska Pizza.

Menu products are retrieved dynamically from the MariaDB database
through the backend REST API.

#### Menu Categories

Products are organized into three main sections:

- Crowd favourites
- House specials
- Drinks

Each product is displayed in a card containing:

- Product image
- Product name
- Product description and ingredients
- Product price in euros.
- Product label, such as Classic, BestSeller, Vegetarian or Spicy
- Add to cart (+) button

#### Search and Filtering

Customers can browse and filter menu items using the following options:

- All items
- Best sellers
- Vegetarian
- Something different
- Drinks

The displayed products update according to the selected category and search
criteria, allowing customers to find suitable products more easily.

#### Product Selection

- Customers can select pizzas and drinks using the add to cart (+) button.
- Selected products are added to the shopping cart.
- The shopping cart item count updates automatically.
- Customers can continue browsing and add multiple products to their order.
- Selected products are available in the shopping cart for quantity
  adjustment and checkout.

#### Dynamic Menu Management

The menu is connected to the backend API and MariaDB database.

Restaurant administrators can manage menu products through
the Admin Dashboard.

- Add new menu products.
- Edit existing product information.
- Update product prices.
- Update product descriptions and categories.
- Upload product images.
- Delete menu products.

Saved changes are reflected in the customer-facing menu
when the updated menu data is loaded.

This allows restaurant administrators to manage menu content
without modifying the application source code.

#### Restaurant Availability

Product ordering is connected to the restaurnt's operational settings.

Ordering restrictions are applied when restaurant is closed or online ordering
is disabled.

#### Menu Navigation

- Back to home navigation.
- Access to the shopping cart.
- Access to login and customer profile.
- Back to Top button.
- Restaurant information and footer.

#### Responsive Design

The Menu page supports different screen sizes.

- Responsive product card layouts.
- Accessible search and category filtering.
- Touch-friendly add-to-cart buttons.
- Product information adapted to smaller screens.
- Responsive navigation and footer.

### Registration and Authentication

The application provides an authentication system that allow
customers to create personal accounts and access
account-specific features.

The application supports both guest ordering and registered
customer ordering.

#### User Registration

New customers can create an account by completing the registration form.

The registration form includes the following fields:

- First name
- Last name
- Email address
- Phone number
- Street address
- City
- Postal code
- Password
- Confirm Password

The registration functionality includes:

- Required field validation.
- Email address validation.
- Password confirmation.
- Password confirmation matching.
- Duplicate email address prevention.
- Secure password hashing before storing account information.
- Storage of registered customer information in the MariaDB database.
- Error message for individual registeration information.
- A Create account button to submit the registration form.
- A Log in link for customers who already have an account.
- A Back to home link to return to the homepage.

#### User Login

Registered users can log in to the application using their email
address and password.

The login page provides the following functionalities:

- Email address and password input fields.
- Remember me option.
- Validation of login credentials.
- Error messages for invalid login credentials.
- A Log in button to authenticate the user.
- Navigation to the registration page.
- A Back to home link to return to the homepage.
- Access to account-specific functionality after successful login.

#### Authentication and Session Management

The application uses JSON Web Tokens (JWT) and HTTP-only
cookies to manage authenticated user sessions.

- Passwords are hashed using bcryptjs.
- Login credentials are validated on the server.
- Authentication tokens are stored in HTTP-only cookies.
- Authenticated sessions are restored when the application reloads,
  provided that the session remains valid.
- Protected API endpoints require valid authentication.
- Secure cookies are enabled in the production environment.
- Authentication requests are transmitted through HTTPS
  in the deployed application.

#### Role-Based Access Control

The application supports two authenticated user roles:

- Customer.
- Administrator.

Registered customers can access:

- Personal profile information.
- Active orders.
- Order history.
- Password management.

Administrators can additionally access:

- Admin Dashboard.
- Order management.
- Menu management.
- Customer information.
- Sales reports.
- Restaurant settings.

Administrator permissions are verified by the backend,
preventing unauthorized users from accessing protected
administrative API endpoints.

#### Guest Access

Customers are not required to create an account to use
the basic ordering functionality.

Guest customers can:

- Browse the homepage and menu.
- Search and filter products.
- Add products to the shopping cart.
- Select delivery or pickup.
- Provide contact and delivery information during checkout.
- Place orders without creating an account.

Account-specific functionality requires authentication.

#### Logout

Authenticated users can log out through their profile.

Logging out ends the authenticated session and removes
access to protected account functionality.

#### Responsive Design

The registration and login pages support desktop and mobile
devices, providing accessible form fields, navigation and
interactive buttons.

### Shopping Cart and Checkout

Hauska Pizza provides a complete ordering process that allows
guest and registered customers to select products, manage their
shopping cart and place delivery or pickup orders.

The ordering process is divided into three stages:

1. Cart
2. Checkout
3. Enjoy (Order Confirmation)

#### Shopping Cart

Customers can review and manage their selected products before
proceeding to checkout.

The shopping cart displays:

- Product images
- Product names and descriptions
- Selected product details
- Individual product prices
- Product quantities
- Total price for each selected product.
- Increase and decrease quantity button.
- Remove product functionality.
- Total number of selected items.
- Optional order instruction for the kitchen.
- Navigation back to the manu.

Product quantities, item counts and order totals are automatically
recalculated when shopping cart changes.

#### Delivery and Pickup Options

Customers can choose between two order types:

- Home delivery
- Restaurant pickup

The available ordering options are controlled by the restaurant settings
managed through the Admin Dashboard.

For delivery orders, the application displays:

- Minimum delivery order requirement.
- Estimated preparation time.
- Delivery fee.
- Minimum order requirement status.
- Remaining amount required to reach the minimum order.

For pickup orders:

- No delivery charge is applied.
- The minimum delivery order requirement doesnot apply.
- Cusotmers collect their orders fom the restaurant.

Delivery charges, minimum order amounts and estimated
preparation times are retrieved from the restaurant settings
stored in the MariaDB database.

#### Order Summary

The shopping cart provides an order summary containing:

- Number of selected products
- Order subtotal
- Delivery fee, when applicable
- Total order price including VAT

Customers can proceed to the next stage using the
Continue to checkout button.

#### Restaurant Availability and Ordering Restrictions

The ordering process is connected to the restaurant's
operational settings.

The application applies restrictions when:

- The restaurant is closed.
- Online ordering is disabled.
- Delivery is unavailable.
- Pickup is unavailable.
- The minimum delivery order amount has not been reached.

These restrictions help prevent customers from placing
orders that the restaurant cannot currently accept.

#### Checkout

The checkout page allows customers to enter or review their
contact information and delivery details before placing an order.

The contact details section includes:

- First name
- Last name
- Email address
- Phone number

For delivery orders, customers also provide:

- Street address
- Postal code
- City

Registered customers benefit from automatically prefilled
contact and address information retrieved from their account.

Guest customers can enter their information manually
without creating an account.

The checkout page also displays:

- Selected order type.
- Ordered products and quantities.
- Product prices.
- Order subtotal.
- Delivery charge, when applicable.
- Final order total.
- Place order button.

#### Order Validation and Processing

Before an order is accepted, the backend validates:

- Restaurant opening status.
- Online ordering availability.
- Availability of the selected order type.
- Validity of selected menu items.
- Minimum delivery order requirement.
- Product prices and delivery fee.
- Final order total.
- Required customer information.

Server-side validation helps prevent invalid orders
and manipulation of order prices through the frontend.

Successfully placed orders and their associated order items
are stored in the MariaDB database.

Orders become available in the Admin Dashboard for
restaurant administrators to manage.

Orders placed by authenticated customers are also
available in their personal order section.

#### Order Confirmation

After successfully placing an order, customers are directed
to the Enjoy confirmation page.

The confirmation page provides:

- A successful order confirmation message.
- A unique order identification number.
- A Back to the menu button.

The shopping cart is cleared after successful order submission,
allowing customers to start a new order.

#### Responsive Design

The shopping cart and checkout process support desktop
and mobile devices.

- Responsive product layouts.
- Accessible quantity adjustment buttons.
- Responsive delivery and pickup selection.
- Clear order totals and delivery information.
- Responsive customer information forms.
- Accessible checkout and order placement buttons.

### Customer Profile

The Customer Profile provides registered customers with a
centralized area for managing their personal information,
orders and account settings.

Customers can access their profile after successfully
logging into the application.

#### Profile Navigation

The Customer Profile includes the following sections:

- My Profile
- My Orders
- Favourites
- Change Password
- Logout

#### Personal Infomation Management

Registered customers can view and update their personal and delivery information, including:

- First name and last name.
- Email address.
- Phone number.
- Street address.
- City.
- Postal code.

The profile management functionality includes:

- Automatically prefilled personal information.
- Editable customer information fields.
- Required field validation.
- Email address validation.
- Postal code format validation.
- Save Changes button.
- Success and error messages.

Updated information is sent to the backend API and stored
in the MariaDB database.

Saved information remains available after refreshing the
application or logging in again.

The saved customer information is also used to prefill
the checkout form.

#### My Orders

Registered customers can view orders associated with
their personal account.

The order management section includes:

- Order identification number.
- Order information.
- Order date.
- Order total.
- Current order status.
- Active orders.
- Order progress information.
- Order history.

Order information is retrieved from the backend API
and reflects order status changes made by restaurant
administrators.

#### Active Orders

Customers can monitor their current orders and follow
their progress through the ordering process.

Depending on the order type and its current status,
an order may have one of the following statuses:

- Pending.
- Preparing.
- Ready for Pickup.
- Out for Delivery.
- Completed.
- Cancelled.

Recently completed orders remain visible in the active
orders section for one hour.

#### Order History

The Order History section allows customers to review
their previous orders.

Cancelled orders and completed orders older than one hour
are displayed in the order history.

Order information is stored persistently in the
MariaDB database.

#### Favourites

The Customer Profile includes a dedicated Favourites section.

#### Change Password

Registered customers can securely update their account password through the Change Password section.

The password change form includes:

- Current password.
- New password.
- Confirm new password.
- Change Password button.

The password management functionality includes:

- Current password verification.
- Minimum password length of eight characters.
- New password confirmation matching.
- Server-side password validation.
- Success and error messages.
- Secure hashing of the updated password.
- Persistent password storage in the database.

#### Logout

Customers can log out through their profile navigation.

Logging out ends the authenticated session and prevents
access to protected account functionality.

#### Role-Based Access

The Customer Profile is available to authenticated users.

Users with administrator permissions can additionally
access the Admin Dashboard through the profile interface.

Administrative permissions are verified by the backend API.

#### Responsive Design

The Customer Profile supports desktop, tablet and
mobile devices.

On desktop devices:

- Sidebar navigation.
- Dedicated content area.
- Organized profile forms and account sections.

On mobile devices:

- Hamburger menu for opening the profile navigation.
- Slide-out sidebar navigation.
- Background overlay when the sidebar is open.
- Close button for dismissing the sidebar.
- Close button remains accessible when scrolling.
- Automatic sidebar closing after selecting a section.
- Responsive personal information forms.
- Responsive password management forms.
- Accessible buttons and input fields.
- Layout adapted to smaller screen sizes.

### Admin Dashboard

The Admin Dashboard provides restaurant administrators with a
centralized management interface for monitoring and managing
daily restaurant operations.

The dashboard is integrated into the Profile page and is
accessible only to users with administrator permissions.

Administrative operations are connected to the backend REST API
and MariaDB database.

#### Dashboard Navigation

The Admin Dashboard includes six main sections:

- Overview.
- Manage Orders.
- Manage Menu.
- Manage Customers.
- Sales Reports.
- Settings.

#### Overview

The Overview section provides a summary of restaurant operations
and important business statistics.

The dashboard displays:

- Today's orders.
- Today's revenue.
- Pending orders.
- Total registered users.
- Current restaurant operational status.
- Online ordering availability.
- Recent customer orders.

The recent orders section displays:

- Order identification number.
- Order amount.
- Current order status.
- View All navigation to the Manage Orders section.

Dashboard information is based on application data retrieved
from the backend API.

#### Manage Orders

The Manage Orders section allows administrators to monitor
and manage customer orders.

The functionality includes:

- Display of pending, preparing and completed order statistics.
- Display of guest and registered customer orders.
- Order identification numbers.
- Customer information.
- Order amounts.
- Current order statuses.
- Order search functionality.
- Filtering by order status.
- Display of matching order counts.
- View button for accessing individual order details.

##### Order Details

Administrators can open individual orders to review
customer information, order information and ordered products.

##### Order Status Management

Administrators can update order statuses according to
the restaurant's preparation and delivery process.

Supported order statuses include:

- Pending.
- Preparing.
- Ready for Pickup.
- Out for Delivery.
- Completed.
- Cancelled.

Updated order statuses are stored in the MariaDB database
and reflected in the registered customer's order section
when the updated order information is retrieved.

#### Manage Menu

The Manage Menu section allows administrators to manage
the restaurant's pizzas and drinks.

The dashboard displays:

- Total number of menu items.
- Total number of pizzas.
- Total number of drinks.
- Product names.
- Product types.
- Product prices.
- Product management actions.

The menu management functionality includes:

- Search for menu products.
- Filter products by type.
- Add new menu products.
- Edit existing menu products.
- Delete menu products.
- Upload product images.

Administrators can manage product information, including:

- Product name.
- Product description.
- Product price.
- Product category.
- Product type.
- Product label.
- Product image.

Menu changes are saved through the backend API and stored
in the MariaDB database.

Updated menu information is reflected in the customer-facing
application when the menu data is retrieved.

#### Manage Customers

The Manage Customers section provides administrators with
access to registered user information.

The functionality includes:

- Total number of registered users.
- Number of represented customer cities.
- Registered user identification numbers.
- Customer names.
- Phone numbers.
- Customer cities.
- Customer search functionality.
- Display of matching user counts.
- View button for accessing individual customer details.

Customer information is retrieved from the MariaDB database
through protected administrative API endpoints.

#### Sales Reports

The Sales Reports section provides administrators with
information about restaurant sales and order activity.

The functionality includes:

- Sales and order statistics.
- Total order counts.
- Order status distribution.
- Number of orders associated with each status.
- Percentage distribution of order statuses.
- Visual progress bars representing order statistics.

Sales reports are based on order information retrieved
from the database.

#### Settings

The Settings section allows administrators to manage
restaurant information and operational preferences.

Restaurant settings are stored persistently in the MariaDB
database and retrieved through the backend REST API.

##### Restaurant Information

Administrators can manage:

- Restaurant name.
- Phone number.
- Email address.
- Restaurant address.

Saved restaurant information is reflected in the
customer-facing application.

##### Opening Hours

Administrators can configure opening and closing times
for the following periods:

- Monday to Thursday.
- Friday to Sunday.

Updated opening hours are displayed in the restaurant
information section of the homepage.

##### Order Settings

Administrators can manage the following operational settings:

- Restaurant Open.
- Accept Online Orders.
- Pickup Available.
- Delivery Available.
- Estimated Preparation Time in minutes.

The Restaurant Open setting allows administrators to
manually control the restaurant's operational status.

The ordering availability settings determine which
ordering services customers can use.

The estimated preparation time is displayed during
the customer ordering process.

##### Delivery Settings

Administrators can configure:

- Delivery charge in euros.
- Minimum delivery order amount in euros.

Updated delivery settings are used in shopping cart
calculations and backend order validation.

Delivery charges and minimum delivery order requirements
apply only to delivery orders.

Pickup orders are not subject to these delivery charges
or minimum delivery order requirements.

##### Save and Cancel Functionality

The Settings section includes:

- Editable restaurant settings.
- Input validation.
- Save Changes button.
- Cancel button.
- Success and error messages.

The Save Changes button sends the updated restaurant
settings to the backend API.

Successfully saved settings are stored in the MariaDB
database and remain available after refreshing the
application or restarting the backend.

The Cancel button:

- Discards unsaved changes.
- Restores the previously saved restaurant settings.
- Navigates back to the Admin Dashboard Overview.
- Scrolls the page to the top.

##### Integration with Customer Functionality

Restaurant settings are integrated with the customer-facing
application and backend order processing.

Saved settings affect:

- Restaurant name and contact information.
- Restaurant address.
- Displayed opening hours.
- Restaurant operational status.
- Online ordering availability.
- Delivery availability.
- Pickup availability.
- Estimated preparation time.
- Delivery charges.
- Minimum delivery order requirements.

The backend independently validates applicable restaurant
settings before accepting customer orders.

#### Administrative Security

The Admin Dashboard is restricted to authenticated users
with administrator permissions.

Security functionality includes:

- JWT-based authentication.
- HTTP-only authentication cookies.
- Server-side administrator role verification.
- Protected administrative API endpoints.
- Server-side input validation.
- Rejection of unauthorized administrative requests.

Administrative permissions are enforced by the backend,
not only by the frontend user interface.

#### Responsive Design

The Admin Dashboard supports desktop, tablet and
mobile devices.

##### Desktop Layout

- Sidebar navigation.
- Dedicated dashboard content area.
- Organized statistics cards.
- Structured management tables.
- Multi-column forms.
- Order details dialogs.

##### Mobile Layout

- Hamburger menu for opening the navigation sidebar.
- Slide-out sidebar with background overlay.
- Accessible sidebar close button.
- Automatic sidebar closing after selecting a section.
- Responsive dashboard statistics cards.
- Single-column statistics layout on very narrow screens.
- Horizontally scrollable management tables.
- Accessible table actions.
- Responsive search and filtering controls.
- Single-column restaurant settings forms.
- Responsive opening hours inputs.
- Accessible operational settings checkboxes.
- Responsive order details dialogs.
- Accessible Save Changes and Cancel buttons.

The responsive layout allows administrators to manage
restaurant operations from both desktop and mobile devices.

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

## Database

The application uses MariaDB for persistent data storage.

Database migrations are located in `api/migrations` and
are executed automatically when the backend starts.

The database currently includes the following tables:

- `user` — registered users and account information.
- `menu_items` — pizzas, drinks and product information.
- `orders` — customer orders and order information.
- `order_items` — individual products associated with orders.
- `restaurant_settings` — restaurant information and operational settings.
- `revision` — tracks applied database migrations.

New migrations must use sequential revision numbers.

The database migrations also initialize the default menu
products and restaurant settings.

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
