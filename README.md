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
- Cannot save products to Favourites without logging in.

#### Registered Customers

- Customers who want to create and manage a personal account.
- Customers who want to save and update their personal information.
- Customers who prefer faster checkout using their saved information.
- Customers who want to track active orders abd view their order history.
- Customers who want to order using desktop or mobile devices.
- Add products to their personal Favourites list.
- View and manage saved products through the Favourites section of their profile.
- Remove products from their Favourites list.
- Add saved products directly to the shopping cart.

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
├── docs/         Database diagram and documentation assets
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
git clone https://github.com/Unzila001/Hauska_pizza.git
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
- Horizontally scrollable pizza selection.
- Add-to-cart functionality.
- Automatic update of the shopping cart item count.

#### Favourites Integration

Menu product cards inlcude a heart button that allows registered customers to save their
favourite products.

Guests must login before adding products to their favourites

Saved products can be accesses through Favourites section of the Customer Profile.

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

#### Adding Products to Favourites

- Customers can save pizzas and drinks by clicking the heart icon on a menu product card
- Guests must login before saving products
- Saved products are linked to registered customer's account
- Customers can view and manage their saved products through the Favourites section of their profile.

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

Product ordering is connected to the restaurant's operational settings.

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
- Navigation back to the menu.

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
- A View button that opens order details with items, quantities,
  descriptions, totals, and the customer's comment.
- Customer order details exclude personal contact and address information.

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

- Menu cards have a heart button for adding or removing a favourite.
- Guests are asked to log in before saving a favourite.
- Favourites are stored per user in the `favorites` database table.
- The Favourites section lists all saved menu items with prices and
  Add to Cart buttons.
- Removing a favourite updates the heart button immediately.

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
- Personal information and change password forms have a
  maximum width of 36rem for improved readability.

On mobile devices:

- Hamburger menu integrated into the main website header.
- Hamburger button positioned next to the shopping cart.
- Right-side slide-out sidebar navigation.
- Background overlay when the sidebar is open.
- Hamburger icon changes to a close icon when the sidebar is open.
- Sidebar closes when clicking outside the navigation panel.
- Automatic sidebar closing after selecting a section.
- Responsive personal information forms.
- Responsive password management forms.
- Accessible buttons and input fields.
- Improved header layout on smaller mobile screens.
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

- Hamburger menu integrated into the main website header.
- Hamburger button positioned next to the shopping cart.
- Right-side slide-out navigation sidebar with background overlay.
- Hamburger icon changes to a close icon when the sidebar is open.
- Sidebar closes when clicking outside the navigation panel.
- Automatic sidebar closing after selecting a section.
- Improved header layout on smaller mobile screens.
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

The responsive layout allows administrators to manage restaurant operations
from desktop, tablet and mobile devices.

## Backend Order Validation

Hauska Pizza server-side order validation to ensure that customer orders comply with restaurant's
operational settings and pricing requirements.

The backend independently validates incoming order requests before storing orders in the MariaDB database.

### Restaurant Availability Validation

The backend checks:

- Whether restaurant is open
- Whether online ordering is enabled.
- Whether delivery is available for delivery orders.
- Whether pickup is available for pickup orders.

Orders that donot comply with current restaurant settings are rejected.

### Product Validation

The backend validates:

- Menu product identification numbers.
- Existence of selected menu products.
- Product quantities
- Product prices retrieved from the database.

Invalid and nonexistent menu products are rejected.

### Order Price Validation

The backend calculates the expected order total using menu prices retrieved from the database
and application restaurant settings.

The validation includes:

- Product prices
- Order product quantities
- Order subtotal
- Application delivery charges
- Expected final order total

The backend compares the calculated total with the submitted order total.

Requests containing incorrect order totals are rejected.

### Minimum Delivery Order Validation

Delivery orders must satisfy the minimum order amount configured by the restaurant administrator.

The minimum delivery order amount is retriebed from the restaurant_settings database table.

Orders below the required minimum amount are rejected.

This restriction doesnot apply to pickup orders.

### Delivery Charge Validation

The backend retrieves the current delivery charge from the restaurant settings.

The delivery charge is included when validation delivery order totals.

Pickup orders donot include a delivery charge.

### Customer Information Validation

The backend validates the customer information required for order processing.

The validate includes:

- Required customer contact information
- Required delivery address information for delivery orders.
- Valid order request structure.
- Authentication information when applicable.

Zod Validation schemas are used to validate incoming request data.

### Duplicate Order Prevention

Orders requests support a unique request identifier to help prevent duplicate order creation
when a request is submitted again.

### Database Integration

Successfully validated orders are stored in the MariaDB database.

Order information is stored in the orders table, while individual ordered products are stored
in the order_items table.

### Security Benefits

Server-side ordere validation provides an additional layer of protection against:

- Manipulated frontend prices.
- Invalid manu product identification numbers
- Incorrect delivery charges
- Order below the minimum delivery amount
- Orders submitted when ordering services are unavailable
- Invalid customer information

The backend doesnot rely solely on frontend validation when accepting customer orders.
It also relies on server-side validation and information retrieved directly from database.

## Authentication and Session Management

Hauska Pizza uses JSON Web Tokens (JWT), HTTP-only cookies and server-side authentication
middleware to manage user authentication and access control.

### Password Security

- Passwords are hashed using bcryptjs before database storage.
- Passwords are not stored as plain text.
- Login credentials are verified by the backend.
- Password changes require verification of the current password.
- Updated passwords are hashed before database storage.

### JWT Authentication

After successful login, the backend generates a signed JSON Web Token.

The token is used to identify the authenticated user when accessing protected API endpoints.

- JWT tokens are signed using a server-side secret.
- Token expiration is configurable through environment variables.
- Invalid or expired tokens are rejected.
- Authentication secrets are stored in the backend environment file.

### Cookie-Based Authentication

Authentication tokens are stored in HTTP-only cookies.

- HTTP-only cookies prevent direct access to authentication
  tokens through client-side JavaScript.
- Frontend API requests include credentials when required.
- Secure cookies are enabled in the production environment.
- SameSite cookie settings are configurable.
- Production authentication requests use HTTPS.

### Session Restoration

When the application loads or refreshes, the frontend checks the existing
authentication session through:

`GET /api/v1/auth/me`

If the session is valid, the backend returns the authenticated
user's information.

The frontend uses MobX to manage the authenticated user's state and restore
access to account-specific functionality.

If the session is invalid or expired, protected functionality requires the user to log in again.

### Authentication Middleware

The backend uses authentication middleware to protect API endpoints that require authenticated access.

The middleware verifies authentication tokens before allowing access to protected resources.

Unauthenticated requests to protected endpoints are rejected with HTTP status code 401 (Unauthorized).

### Administrator Authorization

Administrator access is controlled through role-based authorization.

The application supports two authenticated user roles:

- userType 1: Customer.
- userType 2: Administrator.

Administrator permissions are verified against the user information stored in the MariaDB database.

Authenticated customers without administrator permissions are prevented from accessing administrative API endpoints.

Unauthorized administrative requests are rejected with HTTP status code 403 (Forbidden).

### Logout and Session Termination

When a user logs out:

- The frontend sends a logout request to the backend.
- The authentication cookie is cleared.
- The authenticated user state is cleared.
- Access to protected account functionality is removed.

### Environment-Based Security Configuration

Authentication and security settings are configured through backend environment variables.

These include:

- JWT_SECRET
- JWT_EXPIRES_IN
- COOKIE_SECURE
- COOKIE_SAME_SITE
- CORS_ORIGIN

The production environment uses HTTPS and secure cookies to protect authentication communication.

Sensitive configuration values are not included in the project documentation or committed to the repository.

## API routes

Hauska Pizza uses a RESTful API developed with Node.js
and Express.js.

The API handles communication between the React frontend
and the MariaDB database through backend routes,
controllers, services and models.

### API Base URLs

Local development:

`http://localhost:3000/api/v1`

Production:

`https://my-web-server-2026.swedencentral.cloudapp.azure.com/api/v1`

### Authentication Routes

| Method | Endpoint                | Description                             | Access        |
| ------ | ----------------------- | --------------------------------------- | ------------- |
| POST   | `/api/v1/auth/register` | Register a new customer                 | Public        |
| POST   | `/api/v1/auth/login`    | Authenticate a user                     | Public        |
| POST   | `/api/v1/auth/logout`   | Clear the authentication cookie         | User          |
| GET    | `/api/v1/auth/me`       | Retrieve authenticated user information | Authenticated |
| PATCH  | `/api/v1/auth/me`       | Update customer profile information     | Authenticated |
| PATCH  | `/api/v1/auth/password` | Change account password                 | Authenticated |

### Menu Routes

| Method | Endpoint       | Description                      | Access |
| ------ | -------------- | -------------------------------- | ------ |
| GET    | `/api/v1/menu` | Retrieve available menu products | Public |

### Order Routes

| Method | Endpoint         | Description                                  | Access                |
| ------ | ---------------- | -------------------------------------------- | --------------------- |
| GET    | `/api/v1/orders`     | Retrieve the authenticated customer's orders | Authenticated         |
| GET    | `/api/v1/orders/:id` | Retrieve one customer-owned order with items | Authenticated         |
| POST   | `/api/v1/orders`     | Create a new customer order                  | Guest / Authenticated |

### Favourite Routes

| Method | Endpoint                        | Description                   | Access        |
| ------ | ------------------------------- | ----------------------------- | ------------- |
| GET    | `/api/v1/favorites`             | List the user's favourites    | Authenticated |
| POST   | `/api/v1/favorites/:menuItemId` | Add a menu item to favourites | Authenticated |
| DELETE | `/api/v1/favorites/:menuItemId` | Remove a favourite            | Authenticated |

### Administrator Routes

All administrator routes require authentication
and administrator permissions.

#### Customer Management

| Method | Endpoint                  | Description                   |
| ------ | ------------------------- | ----------------------------- |
| GET    | `/api/v1/admin/customers` | Retrieve registered customers |

#### Order Management

| Method | Endpoint                          | Description                                 |
| ------ | --------------------------------- | ------------------------------------------- |
| GET    | `/api/v1/admin/orders`            | Retrieve all customer orders                |
| GET    | `/api/v1/admin/orders/:id`        | Retrieve order details and ordered products |
| PATCH  | `/api/v1/admin/orders/:id/status` | Update order status                         |

#### Menu Management

| Method | Endpoint                     | Description                               |
| ------ | ---------------------------- | ----------------------------------------- |
| GET    | `/api/v1/admin/menu`         | Retrieve menu products for administration |
| POST   | `/api/v1/admin/menu`         | Create a new menu product                 |
| PATCH  | `/api/v1/admin/menu/:id`     | Update an existing menu product           |
| DELETE | `/api/v1/admin/menu/:id`     | Delete a menu product                     |
| POST   | `/api/v1/admin/uploads/menu` | Upload a menu product image               |

### Restaurant Settings Routes

| Method | Endpoint                 | Description                          | Access        |
| ------ | ------------------------ | ------------------------------------ | ------------- |
| GET    | `/api/v1/settings`       | Retrieve current restaurant settings | Public        |
| PATCH  | `/api/v1/admin/settings` | Update restaurant settings           | Administrator |

Restaurant settings endpoints provide access to:

- Restaurant contact information.
- Opening hours.
- Restaurant operational status.
- Online ordering availability.
- Pickup and delivery availability.
- Estimated preparation time.
- Delivery charges.
- Minimum delivery order amount.

### Health Check Route

| Method | Endpoint         | Description                    | Access |
| ------ | ---------------- | ------------------------------ | ------ |
| GET    | `/api/v1/health` | Check backend API availability | Public |

### HTTP Methods

The API uses standard HTTP methods:

- GET: Retrieve information.
- POST: Create resources or submit requests.
- PATCH: Update existing resources.
- DELETE: Remove resources.

### HTTP Status Codes

The backend uses standard HTTP status codes
to communicate request results.

| Status Code | Description                              |
| ----------- | ---------------------------------------- |
| 200         | Successful request                       |
| 201         | Resource successfully created            |
| 400         | Invalid request or validation error      |
| 401         | Authentication required                  |
| 403         | Insufficient access permissions          |
| 404         | Requested resource not found             |
| 409         | Request conflicts with application rules |
| 500         | Internal server error                    |

### API Security

The backend protects API endpoints through:

- JWT authentication.
- HTTP-only authentication cookies.
- Role-based authorization.
- Zod request validation.
- Parameterized database queries.
- Server-side order and price validation.
- Configured CORS policies.
- HTTPS communication in production.

## User Roles and Permissions

Hauska Pizza supports three levels of application access:

- Guest visitors.
- Registered customers.
- Restaurant administrators.

Access to application functionality depends on the user's authentication status
and assigned role.

### Role Identification

Registered user roles are stored in the userType field of the user table in MariaDB database.

| User Type | Role                |
| --------- | ------------------- |
| 1         | Registered Customer |
| 2         | Administrator       |

Guest visitors donot require a registered account.

### Roles and Permissions

| Functionality               | Guest | Customer | Administrator |
| --------------------------- | ----- | -------- | ------------- |
| View homepage               | Yes   | Yes      | Yes           |
| Browse menu                 | Yes   | Yes      | Yes           |
| Search and filter menu      | Yes   | Yes      | Yes           |
| Add products to cart        | Yes   | Yes      | Yes           |
| Place pickup orders         | Yes   | Yes      | Yes           |
| Place delivery orders       | Yes   | Yes      | Yes           |
| Access Customer Profile     | No    | Yes      | Yes           |
| Update personal information | No    | Yes      | Yes           |
| Change password             | No    | Yes      | Yes           |
| Add to Favourites           | No    | Yes      | Yes           |
| View personal order history | No    | Yes      | Yes           |
| Access Admin Dashboard      | No    | No       | Yes           |
| View restaurant statistics  | No    | No       | Yes           |
| Manage menu products        | No    | No       | Yes           |
| Manage customer orders      | No    | No       | Yes           |
| View registered customers   | No    | No       | Yes           |
| View sales reports          | No    | No       | Yes           |
| Manage restaurant settings  | No    | No       | Yes           |

Order placement is subject to the current restaurant
settings and backend validation rules.

### Administrator Access

Administrators have access to both customer functionality
and restaurant management functionality.

The Admin Dashboard is integrated into the Customer
Profile rather than implemented as a separate page.

Administrator sections are displayed in the dashboard
navigation sidebar when the authenticated user has
administrator permissions.

### Role Assignment

Newly registered users are assigned the customer role by default.

Any authorized database administrator can assign administrator permissions
using the following SQL command:

```sql
UPDATE `user`
SET `userType` = 2
WHERE `email` = 'user@example.com';
```

To restore customer permissions:

```sql
UPDATE `user`
SET `userType` = 1
WHERE `email` = 'user@example.com';
```

Replace the example email address with the registered
user's email address.

Reload the application after changing user permissions.

### Access Control and Security

User permissions are enforced at both frontend and backend levels.

- The frontend displays functionality according to the authenticated user's role.
- Backend authentication middleware verifies user identity.
- Administrator authorization is verified against the user role stored in the database.
- Unauthenticated requests to protected endpoints are rejected.
- Customers cannot access administrator API endpoints.

The application doesnot implement a seperate restaurant staff role. Restaurant management
permissions are assigned exclusively to administrators.

## Uploads

Hauska Pizza supports image uploads for menu products through Admin Dashboard.

### Image Upload Functionality

Administrators can upload product images when creating or updating menu products.

Uploaded images are displayed in the relevant customer-facing menu section.

### Supported File Formats

The application accepts the following image formats:

- JPEG
- PNG
- WebP

The maximum permitted file size is 5 MB.

Unsupported file formats, including GIF and videos files are rejected

### Image Storage

Uploaded menu images are stored in the following backend directory:

`api/uploads/menu`

The backend serves uploaf images through the `/uploads` URL path.

### Image Upload API

| Method | Endpoint                     | Access        |
| ------ | ---------------------------- | ------------- |
| POST   | `/api/v1/admin/uploads/menu` | Administrator |

### Upload Security

- Image uploads require administrator permissions.
- Uploaded file formats are validated.
- Maximum file size restrictions are enforced.

### Production Environment

In the Azure production environment, Apache forwards requests for uploaded images to
Express backend.

This allows uploaded menu images to be accessed through the application's HTTPS domain.

## Database

The application uses MariaDB as its relational databse management system.

The database stores customer information, authentication data, menu products, customer orders
and restaurant settings.

The Express backend communicates with the database through database models, parameterized SQL
queries and a connection pool.

### Database Structure

The database currently consists of seven tables.

| Table                 | Description                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------- |
| `user`                | Stores registered users, customer information, password hashes and user roles            |
| `menu_items`          | Stores menu products, descriptions, prices, categories and images                        |
| `orders`              | Stores customer orders, contact information, delivery details, order totals and statuses |
| `order_items`         | Stores individual products and quantities associated with customer orders                |
| `favorites`           | Stores which menu items each customer has saved as favourites                            |
| `restaurant_settings` | Stores restaurant information, opening hours and operational settings                    |
| `revision`            | Tracks the current database migration revision                                           |

### Database Relationships

- Registered customers can place multiple orders.
- Guest orders can be created without a registered user account.
- Each order can contain multiple order items.
- Order items reference menu products.
- Registered customers can save multiple menu items as favourites.
- A favourite links one customer to one menu item.
- Restaurant settings are stored in a single configuration record.

### Favorites Table

The `favorites` table stores the many-to-many relationship between
customers and menu items.

| Field      | Description                                  |
| ---------- | -------------------------------------------- |
| userId     | Customer ID, foreign key to `user.ID`        |
| menuItemId | Menu item ID, foreign key to `menu_items.id` |
| createdAt  | Timestamp when the item was favourited       |

The composite primary key (`userId`, `menuItemId`) prevents duplicate
favourites. Deleting a user or menu item removes the related favourites
automatically through `ON DELETE CASCADE`.

### Database Diagram

![Hauska Pizza database schema](docs/database-diagram.png)

The editable draw.io source is available at `docs/database.drawio`.
Open it with [draw.io](https://app.diagrams.net/) or the draw.io desktop
application. A vector version is also available at
`docs/database-diagram.svg`.

### Restaurant Settings Table

The restaurant_settings table stores configuration values managed through the Admin Dashboard.

| Field              | Description                             |
| ------------------ | --------------------------------------- |
| id                 | Unique settings record identifier       |
| restaurantName     | Restaurant name                         |
| phoneNumber        | Restaurant contact number               |
| email              | Restaurant email address                |
| adress             | Restaurant address                      |
| weekdayOpening     | Monday to Thursday opening time         |
| weekdayClosing     | Monday to Thursday closing time         |
| weekendOpening     | Friday to Sunday opening time           |
| weekendClosing     | Friday to Sunday closing time           |
| isRestaurantOpen   | Restaurant operational status           |
| acceptOnlineOrders | Online ordering availability            |
| pickupAvailable    | Pickup availability                     |
| deliveryAvailable  | Delivery availability                   |
| preparationTime    | Estimated preparation time in minutes   |
| deliveryFee        | Delivery charge in cents                |
| minimumOrder       | Minimum delivery order amount in cents  |
| updatedAt          | Timestamp of the latest settings update |

Restaurant settings are retrieved from the database
and synchronized with the frontend application.

Changes made by administrators are permanently stored
and used by the backend when validating customer orders.

### Database Migrations

Database migrations are located in:

`api/migrations/`

Migrations are used to create and update the database
structure in a controlled and sequential manner.

| Revision | Purpose                                  |
| -------- | ---------------------------------------- |
| 001      | Create the user table                    |
| 002      | Create the orders and order_items tables |
| 003      | Create the menu_items table              |
| 004      | Insert initial menu products             |
| 005      | Add a unique order request identifier    |
| 006      | Create the restaurant_settings table     |
| 007      | Create the favorites table               |

The revision table tracks the current migration version.

Database migrations run automatically when the backend
application starts.

Migrations can also be executed manually from the
api directory:

```bash
npm run migrate
```

New database migrations must use sequential revision numbers.

### Initial Menu Data

The database includes initial menu data consisting of:

- 18 pizza products.
- 6 drink products.
- 24 menu products in total.

Administrators can create, update and delete menu
products through the Admin Dashboard.

The menu seed script can also be executed manually:

```bash
npm run seed:menu
```

The seed script should be used carefully because it may
update existing seeded menu products.

### Database Security

The application implements the following database
security practices:

- Parameterized SQL queries.
- Hashed user passwords.
- Environment-based database credentials.
- Backend authentication and authorization.
- Server-side request validation.
- Database connection pooling.
- Database transactions for operations requiring
  multiple related changes.

Database credentials are not committed to the
GitHub repository.

### Local and Production Databases

Separate MariaDB databases are used for local development and production deployment.

The production database is hosted on the Azure virtual machine and accessed by the Express backend using a
dedicated database user.

Database connection settings are configured through backend environment variables.

### Database Backup

Database backups are created before major database structure changes and production updates.

These backups provide a recovery option in case of database migration or deployment problems.

## Automated Tests and Quality Assurance

The application uses automated and manual testing to verify application functionality, reliability
and code quality.

### Testing Technologies

- Node.js built-in test runner for backend testing.
- Vitest for frontend testing.
- jsdom for browser environment simulation.
- React Testing Library for component testing.
- ESLint for frontend code quality checks.
- Vite for production.

### Backend Automated Testing

Backend automated tests cover:

- API error handling
- Administrator access checks
- Order validation schemas
- Menu product validation schemas
- Invalid order status rejection
- Favourite service behaviour
- Customer order details ownership and privacy

Run backend tests from the api directory:

```bash
npm test
```

### Frontend Automated Testing

Frontend automated tests cover:

- Menu category helper functions
- Price formatting
- Login form validation
- Registration form validation
- CategoryButton component functionality
- Favourites store loading and optimistic updates

Run frontend tests from the frontend directory:

```bash
npm test
```

### Automated Test Results

| Test Category            | Passed | Failed |
| ------------------------ | ------ | ------ |
| Backend automated tests  | 14     | 0      |
| Frontend automated tests | 14     | 0      |
| Total                    | 28     | 0      |

All 28 automated tests passed during project testing.

### Manual Functional Testing

Manual functional testing was performed to verify
application features and integration between the frontend,
backend and MariaDB database.

| Functionality                            | Result |
| ---------------------------------------- | ------ |
| Homepage navigation                      | Passed |
| Menu browsing and filtering              | Passed |
| Customer registration                    | Passed |
| Customer login                           | Passed |
| Administrator login                      | Passed |
| Customer profile updates                 | Passed |
| Password management                      | Passed |
| Shopping cart                            | Passed |
| Checkout and order placement             | Passed |
| Administrator menu management            | Passed |
| Menu image uploads                       | Passed |
| Customer management                      | Passed |
| Order status management                  | Passed |
| Restaurant settings management           | Passed |
| Restaurant settings database persistence | Passed |
| Backend ordering restrictions            | Passed |
| Minimum delivery order validation        | Passed |
| Delivery charge validation               | Passed |
| Invalid menu product rejection           | Passed |
| Manipulated order total rejection        | Passed |
| Production HTTPS access                  | Passed |

### Resonsive Design Testing

The application was tested on desktop and mobile screen sizes.

The latest dashboard navigation improvements were verified using the following screen sizes:

| Test Environment                    | Result            |
| ----------------------------------- | ----------------- |
| Desktop Profile                     | Passed            |
| Mobile dashboard - 390 x 844 px     | 8/8 checks passed |
| Narrow mobile screen - 360 x 800 px | 6/6 checks passed |

Responsive testing included:

- Header layout
- Hamburger menu functionality
- Right-side dashboard navigation
- Sidebar opening and closing
- Customer Profile forms
- Administrator Dashboard navigation
- Automatic sidebar closing
- Small-screen layout and navigation

### Code Quality Verification

Frontend code quality is checked using ESLint

Run the following command from the frontend directory:

```bash
npm run lint
```

The latest frontend linting completed without reported errors or warnings.

### Production Build Verification

The frontend production build is generated using Vite.

Run the following command from the frontend directory:

```bash
npm run build
```

```markdown
| Build Information          | Result     |
| -------------------------- | ---------- |
| Build tool                 | Vite 8.3.8 |
| Modules transformed        | 394        |
| JavaScript bundle size     | 749.04 kB  |
| Compressed JavaScript size | 224.07 kB  |
| CSS bundle size            | 17.14 kB   |
| Compressed CSS size        | 7.15 kB    |
| Build duration             | 633 ms     |
| Build status               | Successful |
```

The production build completed successfully without errors.

## Scripts

### Backend Scripts

Run the following commands from the api directory.

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the backend development server |
| `npm start`         | Start the backend server             |
| `npm run migrate`   | Execute database migrations          |
| `npm run seed:menu` | Insert or update initial menu data   |
| `npm test`          | Run backend automated tests          |

### Frontend Scripts

Run the following commands from the frontend directory.

| Command              | Description                           |
| -------------------- | ------------------------------------- |
| `npm run dev`        | Start the frontend development server |
| `npm run build`      | Generate the production build         |
| `npm run lint`       | Check frontend code quality           |
| `npm test`           | Run frontend automated tests          |
| `npm run test:watch` | Run frontend tests in watch mode      |

## Manual Application Testing

This guide provides step-by-step instructions for testing the main functionalities of
Hauska Pizza.

The application can be tested from 3 different user perspectives:

- Guest visitors
- Registered customer
- restaurant administrator

Each testing section includes instructions and expected results to help users discover and
verify the available application functionalities.

### Accessing Application

The published application is available at:

`https://my-web-server-2026.swedencentral.cloudapp.azure.com`

The application can also be tested locally by following the installation and setup instructions
privied here.

### Before Testing

- Open the application using a modern web browser
- Ensure that applicatio loads successfully
- Use the provided test accounts when testing registered customer and administrator functionality.
- Use fictional customer information when placing test orders
- Donot enter sensitive personal information
- Donot delete existing shared menu products or customer data.
- Restore restaurant settings after completing administratibe tests.
- Test the application on both desktop and mobile.
- Create a separate test account when testing password changes or personal information updates
- Do not change the email addresses or passwords of the shared demo accounts

Test account credentials are provided in the Demo Accounts section in this REDAME.

### Testing Sequence

For a complete application testing experience, the following sequence is recommended.

1. Guest visitor functionality
2. Registeration and authentication
3. Shopping cart and checkout
4. Customer Profile
5. Administrator Dashboard
6. Restaurant settings and ordering restrictions
7. Mobile responsiveness

### Testing Guest Visitor Functionality

No registered account is required to test the following features.

#### Homepage

1. Open the Hauska Pizza homepage
2. Check the restaurant logo and navigation links
3. Click the Explore Our Pizza button
4. Verift that application navigates to the Menu page
5. Click the restaurant logo to return to homepage
6. Scroll down to the menu preview section
7. Select different menu categories
8. Click View Menu to access the complete menu
9. Return to homepage
10. Scroll down to footer
11. Check the restaurant contact information and opening hours
12. Check the restaurant location on the interactive map
13. Open and close the Allergen and Dietary Informartion
14. Open and close the Privacy Policy
15. Open and close the Terms and Conditions
16. Check all 3 social media buttons
17. Click the Back to Top button

**Expected Result:** Navigation works correctly and menu products are displayed according
to the selected category, restaurant information is displayed correctly and footer information windows
can be opened and closed.

### Testing Registeration and Authentication

#### Customer Registration

1. Open the Hauska pizza homepage
2. Click the Registration button
3. Enter the required customer information:
   - First Name
   - Last Name
   - Email address
   - Phone number
   - Street address
   - City
   - Postal code
   - Password
   - Confirm password
4. Click Create Account

**Expected Result:** A new customer account is created successfully and the customer information is stored
in the database

#### Registration validation

1. Open the registration form
2. Attempt to register with incomplete required information
3. Enter an invalid email address
4. Enter a password shorter than a required length
5. Enter passwords that donot match
6. Attempt to register using an already registered email

**Expected Result:** Invalid registration information is rejected and appropriate error messages are displayed

#### Customer Login

1. Navigate to the Login page
2. Enter valid customer account credentials
3. Click Log in
4. Open the Customer Profile
5. Refresh the browser page

**Expected Result:** The customer is authenticated, the Customer Profile becomes accessible and the valid
login session is maintained after refreshing

#### Invalid Login

1. Navigate to the Login page
2. Enter an incorrect email address or password
3. Click Log in

**Expected Results:** Authentication fails and an appropriate error message is displayed

#### Logout

1. Login using a registered customer account
2. Open the Customer Profile
3. Click Logout
4. Attempt to access the producted Customer Profile again

**Expected Result:** The customer is logged out and protected functionality is no longer accessible without authentication

#### Testing Shopping Cart and Checkout

#### Adding Products to the Shopping Cart

1. Navigate to the Menu Page
2. Select a pizza and add it to the shopping cart
3. Add another pizza or drink
4. Check the shopping cart indicator
5. Open the shopping cart

**Expected Result:** Selected products appear in the shopping cart with their correct names,
quantities and prices.

#### Managing the Shopping Cart

1. Increase the quantity of a product
2. Decrease the quantity of a product
3. Remove a product from the shopping cart
4. Add an optional note for the kitchen
5. Check the updated subtotal and total price

**Expected Result:** Product quantities and prices are updated correctly, and unwanted products can
be removed from the shopping cart.

#### Delivery and Pickup Options

1. Select Delivery as the order type
2. Check the delivery fee
3. Check the minimum delivery amount
4. Check the estimated preparation time
5. Verify the total order price
6. Change the order type to Pickup.

**Expected Results:** Order totals and applicable ordering conditions are updated according to the
selected order type and restaurant settings

#### Minimum Delivery Order Validation

1. Select Delivery as the order type
2. Add products with a subtotal below the minimum delivery order amount
3. Verify that the minimum ordr warning displayed
4. Attempt to continue to checkout
5. Add more products to reach the minimum amount
6. Verify that the minimum order warning disappears
7. Verify that checkout is now permitted
8. Reduce the subtotal below the minimum amount again
9. Verify that the minimum order warning reappears
10. Change the order type to Pickup
11. Verify that the minimum delivery order restriction no longer applies

**Expected Results:**

- Checkout is restricted until the minimum delivery order amount is reached
- The minimum order warning disappears when the required amount is reached or exceeded
- The warning reappears when the subtotal falls below the required amount
- The minimum delivery order restriction does not apply to pickup orders

#### Guest Checkout

1. Ensure that no customer account is logged in
2. Add products to the shopping cart
3. Select Delivery or Pickup
4. Click Continue to Checkout
5. Enter the required customer contact information
6. Enter delivery address details if Delivery is selected
7. Review the order summary
8. Click Place Order

**Expected Results:** A guest can successfully place an order without creating an account

#### Registered Customer Checkout

1. Log in using a registered customer account
2. Add products to the shopping cart
3. Select Delivery or Pickup
4. Continue to checkout
5. Verify that saved customer information is prefilled
6. Review the customer information and order summary
7. Click Place Order

**Expected Results:** The registered customer can successfully place an order using their saved information

#### Checkout Validation

1. Continue to the checkout page
2. Leave required customer information empty
3. Enter invalid customer information
4. Attempt to place the order
5. Correct the invalid or missing information

**Expected Results:** Invalid or incomplete checkout information is rejected and appropriate validation
messages are displayed

#### Order Confirmation

1. Successfully place an order
2. Verify that the order confirmation page is displayed
3. Check the order number
4. Verify that the shopping cart has been cleared
5. Click Back to Menu

**Expected Results:** The order is successfully stored in the database, an order confirmation is displayed,
and the customer can return to the Menu page

### Testing Customer Profile

Login using a registered customer account before testing the following functionality.

#### Accessing the Customer Profile

1. Login using valid customer credentials
2. Navigate to the Customer Profile
3. Check the available sidebar navigation options
4. Navigate between the available profile sections

**Expected Results:** The Customer Profile is accessible and the selected sections are displayed correctly.

#### Updating Personal Information

1. Open the personal information section
2. Review the existing customer information
3. Update the phone number or address
4. Save the changes
5. Refresh the browser page
6. Verify that the updated information is retained

**Expected Results:** Customer information is successfully and stored in the database.

#### Personal Information Validation

1. Open the personal information section
2. Enter invalid or incomplete customer information.
3. Enter an invalid postal code.
4. Attempt to save the changes
5. Correct the invalid information and save again

**Expected Results:** Invalid information is rejected and valid customer information can be saved.

#### Testing Favourites

1. Open the application without logging in
2. Click the heart icon on a product card
3. Verify that guests must log in before saving products
4. Log in using a registered customer account
5. Open the Homepage or Menu page
6. Click the heart icon on a pizza or drink
7. Open the Customer Profile
8. Select the Favourites section
9. Verify that the saved product is displayed with its correct name, image and price
10. Add another product to Favourites
11. Verify that both products appear in the Favourites list
12. Use the Add to Cart button on a saved product
13. Verify that the product appears in the shopping cart
14. Remove a product from the Favourites list
15. Verify that the product is removed and its heart icon is updated on the menu
16. Refresh the page and verify that the remaining favourites are retained
17. Log out and log in again to verify that saved favourites remain available
18. Log in using a different customer account and verify that favourites are specific to each customer

**Expected result:** Registered customers can add, view, remove and manage their personal favourites. Saved products remain linked
to their customer account in the database.

#### Changing Password

1. Navigate to the password management section
2. Enter the current password
3. Enter a new password
4. Confirm the new password
5. Save teh changes
6. Log out the application
7. Log in using the new password

**Expected Results:** The password is successfully updated and the customer can log in using the new password

#### Password Validation

1. Enter an incorrect current password
2. Attempt to change the password
3. Enter a new password shorter than eight characters
4. Enter a new password that do not match
5. Attempt to save the changes

**Expected Results:** Invalid password changes are rejected and appropriate error messages are displayed

#### Active Orders

1. Place an order while logged in as a customer
2. Navigate to the Customer Profile
3. Open the Active Orders section
4. Check the newly placed order
5. Review the available order information and status

**Expected Results:** The newly placed order appears in the Active Orders section
with its current status

#### Order History

1. Open the Order History section
2. Review previously completed orders
3. Check the available order details
4. Ask an administrator to mark a test order as completed
5. Verify that the completed order remains in Active Orders for one hour
6. Verify that completed orders older than one hour and cancelled orders appear in Order History

**Expected Results:** Completed orders are displayed in the Order History section

#### Customer Access Restrictions

1. Log in using a standard customer account
2. Open the Customer Profile
3. Verify that administrator navigation options are not displayed
4. Verify that only the logged-in customer's own orders are accessible

**Expected Results:** Customers can manage their own information and orders but cannot access administrator
functionality or other customers' private information

### Testing Administrator Dashboard

Login using the provided administrator account before testing the following functionality

#### Accessing the Administrator Dashboard

1. Log in using valid administrator credential
2. Navigate to the Customer Profile
3. Locate the Admin Dashboard tabs in the sidebar
4. Navigate between the available administrator sections

**Expected Results:** Administrator functionality is accessible through the Customer Profile sidebar

#### Dashboard Overview

1. Open the Overview section
2. Review the displayed dashboard statistics
3. Check the available customer and order information
4. Review the recent orders
5. Place a new test order using a customer account
6. Refresh the administrator dashboard

**Expected Results:** Dashboard statistics and recent order information reflect the available database
records.

#### Manage Menu - Adding a Product

1. Navigate to the Manage Menu section
2. Click Add Item
3. Enter the required product information
4. Select the appropriate product category
5. Enter the product price and description
6. Upload a supported product image
7. Save the new product
8. Navigate to the customer-facing Menu page
9. Verify that the new product is displayed

**Expected Result:** The new product is stored in the database and displayed on the Menu page.

#### Manage Menu - Editing a Product

1. Navigate to the Manage Menu section
2. Select the previously created test product
3. Open the editing option
4. Modify the product name, description or price
5. Save the changes
6. Navigate to the Menu page
7. Verify that the updated product information is displayed correctly

**Expected Result:** Product changes are saved successfully and reflected in the customer-facing menu.

#### Manage Menu - Deleting a Product

1. Navigate to the Manage Menu section
2. Locate the previously created test product
3. Select the delete option
4. Confirm the deletion if requested
5. Navigate to the Menu page

**Expected Result:** The deleted test product is no longer displayed in the menu.

Only delete products created specifically for testing.

#### Manage Menu - Search and Filtering

1. Open the Manage Menu section
2. Search for an existing menu product
3. Select different available product filters
4. Clear the search and filters

**Expected Result:** Matching products are displayed according to the selected search and filter options.

#### Order Management

1. Navigate to the Orders section
2. Review the available customer orders
3. Locate a recently placed test order
4. Open the order details
5. Review the customer information, ordered products, order type, total price and current status
6. Change the order status using an available option
7. Verify that the updated status is displayed
8. Refresh the browser page

**Expected Result:** Order information is displayed correctly and order status changes are stored
in the database.

#### Customer Management

1. Navigate to the Customers section
2. Review the registered customer listing
3. Search for a registered test customer
4. Open the available customer details
5. Clear the search field

**Expected Result:** Registered customers can be located and their available information can be
reviewed by an administrator.

#### Sales Reports

1. Navigate to the Sales Reports section
2. Review the available sales statistics
3. Review the displayed order and revenue information
4. Compare the displayed information with the available test order records

**Expected Result:** Sales information is displayed according to the available order data.

#### Administrator Access Restrictions

1. Log out of the administrator account
2. Log in using a standard customer account
3. Navigate to the Customer Profile
4. Verify that the Admin Dashboard group is not displayed

**Expected Result:** Administrator functionality is restricted to authorized administrator accounts.

### Testing Restaurant Settings and Ordering Restrictions

Log in using an administrator account and navigate to the Settings section of the Admin Dashboard.

Record the original restaurant settings before making any changes.

#### Restaurant Information

1. Open the Settings section
2. Review the existing restaurant information
3. Modify the restaurant name, phone number or email
4. Save the changes
5. Navigate to the homepage
6. Check the updated restaurant information
7. Refresh the browser page

**Expected Result:** Restaurant information is updated, stored in the database and reflected in the relevant
customer-facing sections.

#### Opening Hours

1. Open the restaurant settings
2. Modify the Monday to Thursday opening hours
3. Modify the Friday to Sunday opening hours
4. Save the changes
5. Navigate to the homepage
6. Check the displayed opening hours

**Expected Result:** Updated opening hours are saved and displayed correctly on the website.

#### Restaurant Open and Closed Status

1. Open the restaurant settings
2. Change the restaurant status to Closed
3. Save the changes
4. Navigate to the Menu page
5. Attempt to add a product to the shopping cart
6. Restore the restaurant status to Open

**Expected Result:** Customers cannot place new orders when the restaurant is closed. Ordering becomes
available again when the restaurant is reopened.

#### Online Ordering Availability

1. Open the restaurant settings
2. Disable online ordering
3. Save the changes
4. Navigate to the Menu page
5. Attempt to add products and place an order
6. Enable online ordering again

**Expected Result:** Online ordering is restricted when disabled and becomes available again when enabled.

#### Delivery Availability

1. Open the restaurant settings
2. Disable delivery
3. Save the changes
4. Navigate to the shopping cart
5. Check the available order types
6. Enable delivery again

**Expected Result:** Delivery orders cannot be placed when delivery is disabled.

#### Pickup Availability

1. Open the restaurant settings
2. Disable pickup
3. Save the changes
4. Navigate to the shopping cart
5. Check the available order types
6. Enable pickup again

**Expected Result:** Pickup orders cannot be placed when pickup is disabled.

#### Estimated Preparation Time

1. Open the restaurant settings
2. Change the estimated preparation time to 35 minutes
3. Save the changes
4. Navigate to the shopping cart
5. Check the displayed preparation time

**Expected Result:** The updated preparation time is displayed in the shopping cart.

#### Delivery Fee

1. Open the restaurant settings
2. Change the delivery fee to EUR 5.00
3. Save the changes
4. Add products to the shopping cart
5. Select Delivery as the order type
6. Check the delivery fee and total order price
7. Change the order type to Pickup

**Expected Result:** The updated delivery fee is included in delivery orders but not in pickup orders.

#### Minimum Delivery Order Amount

1. Open the restaurant settings
2. Change the minimum delivery order amount to EUR 20.00
3. Save the changes
4. Add products worth less than EUR 20.00 to the cart
5. Select Delivery as the order type
6. Attempt to continue to checkout
7. Add more products to reach the minimum amount
8. Verify that checkout becomes available
9. Change the order type to Pickup

**Expected Result:** The minimum order restriction is enforced for delivery orders but does not apply
to pickup orders.

#### Settings Validation

1. Open the restaurant settings
2. Enter a negative delivery fee
3. Attempt to save the changes
4. Enter a negative minimum order amount
5. Attempt to save the changes
6. Enter an invalid email address
7. Attempt to save the changes

**Expected Result:** Invalid settings are rejected and appropriate validation messages are displayed.

#### Cancel Unsaved Changes

1. Open the restaurant settings
2. Modify one or more settings without saving
3. Click Cancel
4. Verify that the application returns to the Admin Dashboard Overview
5. Verify that the page scrolls to the top
6. Return to the Settings section

**Expected Result:** Unsaved changes are discarded, the Overview section is displayed, and previously
saved settings remain unchanged.

#### Database Persistence

1. Modify a restaurant setting
2. Save the changes
3. Refresh the browser page
4. Log out and log in again as an administrator
5. Return to the Settings section

**Expected Result:** Saved restaurant settings remain available after refreshing the browser
and starting a new login session.

#### Backend Ordering Restrictions

The backend independently validates customer orders using the current restaurant settings and menu prices.

The backend rejects orders that violate:

- Restaurant open or closed status
- Online ordering availability
- Delivery availability
- Pickup availability
- Minimum delivery order amount
- Valid menu product requirements
- Correct order price calculations

These restrictions prevent invalid orders from being accepted even if frontend validation is bypassed

Backend validation can also be tested using Postman by submitting invalid order requests in the local
development environment.

#### Restoring Original Settings

After completing the tests, restore all restaurant settings to their original values and save the changes.

Verify that normal customer ordering functionality is available again.

Administrative settings affect all application users.
Perform restrictive tests in a local environment or during an agreed testing period.

### Testing Mobile Responsiveness

The application supports desktop and mobile screen sizes.

Mobile responsiveness can be tested using a smartphone or the responsive design tools available in
modern web browsers

Recommend mobile testing resolutions:

- 390 x 844 pixels
- 360 x 800 pixels

#### Mobile Homepage

1. Open the hompage using a mobile screen size
2. Check the header, logo and navigation links
3. Check the hero section and Explore Our Pizza button
4. Scroll to the menu preview section
5. Verify that category filters fit within the screen
6. Select different menu categories
7. Check the View Menu button
8. Scroll down to the footer
9. Check the layout of restaurant information

**Expected Result:** Homepage content adapts to the mobile screen without overlapping elements
or unnecessary horizontal scrolling.

#### Mobile Menu and Shopping Cart

1. Navigate to the Menu page
2. Check product cards, images and prices
3. Test menu search and category filters
4. Add products to the shopping cart
5. Open the shopping cart
6. Increase and decrease product quantities
7. Switch between Delivery and Pickup
8. Continue to checkout
9. Check the checkout form and order summary

**Expected Result:** Menu browsing, shopping cart management and checkout remain accessible and
functional on mobile devices.

#### Mobile Registration and Login

1. Open the registration page
2. Check the layout of the registration form
3. Open the Login page
4. Check input fields and buttons
5. Log in using a test account

**Expected Result:** Authentication forms fit within the mobile screen and remain easy to use.

#### Mobile Customer Profile

1. Log in using a registered customer account
2. Navigate to the Customer Profile
3. Locate the hamburger menu in the header
4. Click the hamburger menu
5. Verify that the sidebar opens from the right
6. Close the sidebar using the close button
7. Reopen the sidebar
8. Click outside the sidebar to close it
9. Reopen the sidebar and select a profile section
10. Verify that the sidebar closes automatically
11. Check the personal information and password forms

**Expected Result:** Mobile profile navigation works correctly, and customer forms remain
accessible without layout overflow.

#### Mobile Administrator Dashboard

1. Log in using an administrator account
2. Navigate to the Customer Profile
3. Open the mobile sidebar
4. Navigate between the administrator sections:
   - Overview
   - Manage Menu
   - Orders
   - Customers
   - Sales Reports
   - Settings

5. Check dashboard statistics and information cards
6. Check the layout of administrative tables
7. Check product management forms
8. Check restaurant settings forms
9. Verify that action buttons remain accessible
10. Verify that the sidebar closes automatically after selecting a section

**Expected Result:** Administrator functionality remains accessible on mobile devices, with
responsive layouts, readable information and functional navigation.

#### Narrow Mobile Screen Testing

1. Set the screen resolution to 360 x 800 pixels
2. Check the homepage header and navigation
3. Check the shopping cart indicator
4. Check the hamburger menu when viewing the profile
5. Open and close the mobile sidebar
6. Check customer and administrator forms
7. Verify that buttons and navigation elements do not overlap

**Expected Result:** The application remains usable on smaller mobile screens without overlapping
navigation elements or unnecessary page overflow.

#### Desktop Layout Verification

1. Return to a desktop screen size
2. Open the Customer Profile
3. Verify that the desktop sidebar is displayed
4. Navigate between customer and administrator sections
5. Check that forms and dashboard content are displayed correctly

**Expected Result:** The desktop layout remains functional after switching between mobile and
desktop screen sizes.

## Wireframes and Mockups

Alex Please continue.....

## Azure Deployment

Hauska Pizza is deployed on a Microsoft Azure Virtual machibe running on Ubuntu Server in the
Sweden Central region.

The production environment hosts the REACT frontend, Express backend and MariaDB database on the
same virtual machine.

The updated full-stack application was successfully deployed.

Apache is used as the web server and reverse proxy, providing secure HTTPS access to application
and its backend REST API.

The frontend and backend operate under the same domain, providing the same origin production environment.

### Published Application

The application is accessible through the following URL when the Azure virtual machine is running:

`https://my-web-server-2026.swedencentral.cloudapp.azure.com/`

### Production Environment

The application is hosted in a Linux-based cloud environment uing the following infrastructure and
software components.

| Component                  | Technology / Configuration |
| -------------------------- | -------------------------- |
| Cloud provider             | Microsoft Azure            |
| Hosting environment        | Azure Virtual Machine      |
| Azure region               | Sweden Central             |
| Operating system           | Ubuntu 24.04.5 LTS         |
| System architecture        | x86_64 (64-bit)            |
| Web server                 | Apache 2.4.58              |
| Frontend                   | React and Vite             |
| Backend                    | Node.js and Express.js     |
| Database server            | MariaDB 10.11.14           |
| SSL/TLS certificate        | Let's Encrypt              |
| Backend service management | systemd                    |
| Version control            | Git and GitHub             |
| Remote server management   | SSH                        |

The frontend, backend and database are hosted on the same Azure virtual machine

Apache serves the frontend application and forwards backend API requests to the Node.js application

The backend is managed as a systemd service, allowing it to start automatically when the server starts.

### Deployment Architecture

The production environment uses a same origin deployment architecture where frontend and backend are
accessible through the same HTTPS domain.

```mermaid
flowchart TD
    A["Customer / Administrator Browser"]

    subgraph Azure["Microsoft Azure VM - Ubuntu Linux"]
        B["Apache Web Server"]
        C["React Frontend - Vite Production Build"]
        D["Node.js and Express Backend - Port 3000"]
        E[("MariaDB - hauska_production")]

        B -->|Static files| C
        B -->|REST API requests| D
        D -->|SQL queries| E
    end

    A -->|HTTPS Port 443| B
```

The deployment architecture operates as follows:

1. Customers and administrators access the application through a web browser using HTTPS
2. Apache receives incoming HTTPS requests
3. Frontend requests are served from the React production build located in `/var/www/html`
4. Backend API requests are forwarded to the Express application running on port 3000
5. The backend processes requests, applies authentication, validation and business logic, and
   communicates with the MariaDB production database
6. The backend application is managed by systemd

This architecture allows the frontend and backend to operate under the same domain, simplifies API
communication and supports secure cookie-based authentication.

### Frontend Deployment

The React frontend is deployed as a production build generated using Vite

The frontend production environment is configured using the `.env.production` file

```env
VITE_API_URL=/api/v1
VITE_SITE_URL=https://my-web-server-2026.swedencentral.cloudapp.azure.com
```

The relative API URL allows the frontend to communicate with the backend through the same HTTPS domain.

#### Building the Frontend

The frontend dependencies are installed and the production build is generated using the following commands:

```bash
cd frontend
npm ci
npm run build
```

The production build generates a `dist` directory containing the optimized application files.

These include:

- HTML files
- JavaScript bundles
- CSS stylesheets
- Images and static assets
- Application icons and favicon
- robots.txt

#### Publishing the Frontend

The generated production files are deployed to the Apache web server document root:

```text
/var/www/html
```

Apache serves these files to customers and restaurant administrators through the published HTTPS domain.

The production build eliminates the need to run the Vite development server in the production environment.

### Backend Deployment

The backend REST API is developed using Node.js and Express.js and runs on port 3000 on the Azure virtual
machine.

The backend handles:

- User registration and authentication
- Customer profile management
- Menu product management
- Order processing and validation
- Restaurant administration
- Restaurant operational settings
- Database communication

#### Backend Installation

The backend dependencies are installed using:

```bash
cd api
npm ci
```

The backend production configuration is stored in a protected `.env` file containing database connection
settings, authentication configuration and other environment variables.

Sensitive configuration values are not included in the GitHub repository.

#### Apache Reverse Proxy

Apache acts as a reverse proxy between the public HTTPS domain and the Express backend.

API requests sent to `/api/v1` are forwarded to the backend application running on port 3000.

This allows the frontend and backend to communicate through the same HTTPS domain.

#### Backend Service Management

The backend application is managed using a systemd service named:

```text
hauska-pizza.service
```

The service is enabled to start automatically when the Azure virtual machine starts.

The following commands are used to manage and monitor the backend service:

```bash
sudo systemctl status hauska-pizza
sudo systemctl start hauska-pizza
sudo systemctl stop hauska-pizza
sudo systemctl restart hauska-pizza
```

Backend service logs can be monitored using:

```bash
sudo journalctl -u hauska-pizza -f
```

Using systemd allows the backend application to operate independently of an active SSH session.

### Production Database

The production environment uses MariaDB as its relational database management system

A seperate production database named `hauska_production` was created for the updated Hauska Pizza application

The original database was prepared to prevent the loss of existing data during deployment.

#### Database Configuration

| Configuration   | Value                      |
| --------------- | -------------------------- |
| Database server | MariaDB 10.11.14           |
| Database name   | hauska_production          |
| Database host   | localhost                  |
| Character set   | utf8mb4                    |
| Collation       | utf8mb4_unicode_ci         |
| Database access | Dedicated application user |

#### Database Access and Security

A dedicated database user was created for the Hauska Pizza backend application

The application database user has access to the production database without requiring database root privileges.

Database connection credentials are stored in the protected backend `.env` configuration file.

Sensitive database credentials are excluded from GitHub repository.

#### Production Data Storage

The production database stores:

- Registered customer accounts
- Customer contact information
- User roles and permissions
- Menu products and prices
- Customer orders
- Order items
- Restaurant operational settings
- Registered customer favourites
- Database migration revision information

The database provides persistent storage, allowing application data to remain available after backend
service restarts and virtual machine shutdowns.

### Production Database Initialization

The production databse was initialized using the automated database migration system including in the
backend application

Database migration are executed automatically when the backend starts. They can also executed manually
using the following command:

```bash
cd api
npm run migrate
```

#### Production Database Migrations

During the deployment, following database migrations were successfully applied:

| Migration | Purpose                                             | Status  |
| --------- | --------------------------------------------------- | ------- |
| 001       | Create the user table                               | Applied |
| 002       | Create the orders and order_items tables            | Applied |
| 003       | Create the menu_items table                         | Applied |
| 004       | Insert initial menu products                        | Applied |
| 005       | Add order request ID for duplicate order prevention | Applied |
| 006       | Create the restaurant_settings table                | Applied |
| 007       | Create the favorites table                          | Applied |

All seven database migrations have been successfully applied to the production database.

The production database with all 7 database tables successfully verified.

#### Database Migration Verification

![Successful production database migration](docs/deployment/database-migration.png)

#### Production Database Tables

![Production database revision and tables](docs/deployment/database-tables.png)

The production database contains the following tables:

- user
- menu_items
- orders
- order_items
- restaurant_settings
- favorites
- revision

#### Initial Menu Data

The initial database migration populated the restuarant menu with the following products:

| Product Category   | Quantity |
| ------------------ | -------: |
| Pizzas             |       18 |
| Drinks             |        6 |
| **Total Products** |   **24** |

#### Production Database Verification

The following results were verified in the production environment:

- Successful connection to the production database
- Successful execution of all seven database migrations
- Availability of all seven database tables
- Availability of initial restaurant menu products
- Availability of restaurant operational settings
- Persistence of updated restaurant settings
- Successful assignment of administrator permissions
- Successful backend restart with database revision 7
- Successful login using customer and administrator demo accounts

The database migration system maintains a revision record to track applied migrations
and supports future database schema updates.

### Production Security

The production environment incorporates seversl security measures to protect application data, customer accounts
and backend services

#### HTTPS and Secure Communication

- The application is accessible through HTTPS.
- A Let's Encrypt SSL/TLS certificate is used to encrypt communication between the browser and the web server
- Apache manages HTTPS connections and forwards API requests to the Express backend
- The frontend and backend operate under the same HTTPS domain

#### Authentication and Authorization

- User authentication is implemented using JSON Web Tokens (JWT)
- Authentication tokens are stored in HTTP-only cookies
- Secure cookies are enabled in the production environment
- Customer passwords are hashed using bcrypt
- Protected API routes require authentication
- Administrative operations require administrator permissions
- Backend authorization prevents unauthorized access to protected resources

#### Database Security

- The backend uses a dedicated database account
- The application does not require database root privileges
- Database connection credentials are stored in environment variables
- Parameterized SQL queries are used to reduce the risk of SQL injection
- Database backups are stored outside the Git repository with restricted file permissions

#### Environment Configuration

Sensitive production configuration is stored in the backend `.env` file

This includes:

- Database connection credentials
- JWT signing secret
- Authentication token expiration settings
- Cookie security configuration
- Allowed CORS origins

The production environment configuration file is protected using restricted file permissions and
excluded from version control.

Passwords, private keys, authentication secrets and production database backups must not be
committed to the GitHub repository.

#### Server-Side Validation

The backend uses Zod validation and server-side business logic to validate incoming requests.

Order prices, product availability, minimum delivery amounts and restaurant operational restrictions
are validated by the backend rather than relying solely on frontend validation.

#### Application Updates

The production application is maintained using Git and GitHub version control

Application updates are retrieved from the main branch of the project repository and deployed
to the Azure virtul machine

#### Deployment Update Procedure

The application update process consists of the following steps:

1. Connect to the Azure virtual machine using SSH
2. Check the existing production services
3. Create a backup of the production database
4. Retrieve the latest GitHub updates
5. Temporarily stop the backend services
6. Install updated backend dependencies
7. Apply database migrations if required
8. Execute backend automated tests
9. Install updated frontend dependencies
10. Execute frontend automated tests and ESLint
11. Generate the frontend production build
12. Publish the updated frontend files to Apache
13. Restart the backend service
14. Verify the public API and application functionality

The latest repository updates are retrieved using:

```bash
git fetch origin
git pull --ff-only origin main
```

The fast-forward only option prevents unexpected merge commits in the production environment

This deployment procedure ensures that application updates are tested before publication and that
existing production data is preserved

### Deployment Backups

Backups are used to protect application data and server configuration during production deployment
and application updates

#### Backup Components

The following backups have been created:

- MariaDB database backup
- Apache HTTPS configuration backup
- Frontend website directory backup

#### Database Backup

| Backup Information | Details               |
| ------------------ | --------------------- |
| Database           | hauska_production     |
| Backup tool        | MariaDB Dump          |
| Backup format      | SQL                   |
| Storage            | Azure virtual machine |
| File permissions   | 600                   |
| Backup status      | Successfully created  |

#### Backup Management

- Database backups are created before major database migrations
- Backup files are stored outside the project repository
- Restricted file permissions protect sensitive backup data
- Existing frontend assets are preserved during application updates
- Backups provide a recovery option if a deployment or database migration fails

Backup restoration has not yet been tested.

#### Database Backup Verification

![Production database backup](docs/deployment/database-backup.png)

### Production Verification

The production environment was verified to ensure that that frontend, backend and database operate together
correctly on the Azure virtual machine

#### Production Services

| Service                   | Status                 |
| ------------------------- | ---------------------- |
| Apache Web Server         | Active                 |
| Express Backend API       | Active                 |
| MariaDB Database          | Active                 |
| HTTPS Connection          | Working                |
| Database Revision         | 7                      |
| Backend Systemd Service   | Enabled and active     |
| Frontend Production Build | Successfully published |

#### Application Verification

The production verification covers:

- Public application accessibility through HTTPS
- Frontend and backend communication
- Database connectivity and data persistence
- Restaurant menu availability
- Customer authentication and authorization
- Customer profile and favourites functionality
- Restaurant operational settings
- Administrator dashboard accessibility
- Customer ordering functionality

#### Backend Service Verification

![Production backend service](docs/deployment/backend-service.png)

The backend is managed by systemd, allowing the application to operate independently of the SSH
session and start automatically when the server boots.

### Production Testing Results

The application was tested in the Azure production environment to verify backend functionality,
frontend functionality and successful application compilation

#### Automated Test Results

| Test Category  | Total Tests | Passed | Failed |
| -------------- | ----------: | -----: | -----: |
| Backend Tests  |          14 |     14 |      0 |
| Frontend Tests |          14 |     14 |      0 |
| **Total**      |      **28** | **28** |  **0** |

All automated tests passed successfully, achieving 100% test pass rate.

#### Backend Test Verification

![Backend automated test results](docs/deployment/backend-tests.png)

#### Frontend Test Verification

![Frontend automated test results](docs/deployment/frontend-tests.png)

#### Code Quality and Dependency Verification

| Verification              | Result                     |
| ------------------------- | -------------------------- |
| ESLint                    | Passed                     |
| Backend dependency audit  | 0 vulnerabilities reported |
| Frontend dependency audit | 0 vulnerabilities reported |
| Database migrations       | Successfully applied       |
| Production build          | Successful                 |

#### Frontend Production Build

The frontend application was successfully compiled using Vite.

| Build Information            | Result     |
| ---------------------------- | ---------- |
| Build tool                   | Vite 8.3.8 |
| Transformed modules          | 394        |
| JavaScript bundle            | 749.04 KB  |
| Compressed JavaScript bundle | 224.07 KB  |
| CSS bundle                   | 17.14 KB   |
| Compressed CSS bundle        | 7.15 KB    |
| Build status                 | Successful |

![Frontend production build](docs/deployment/production-build.png)

The successful production build was published to the Apache web server.

## Application Preview

### Homepage

![Hauska Pizza Homepage](docs/preview/homepage.png)

### Restaurant Menu

![Restaurant Menu](docs/preview/menu.png)

### Shopping Cart

![Shopping Cart](docs/preview/shopping-cart.png)

### Checkout

![Checkout](docs/preview/checkout.png)

### Customer Profile

![Customer Profile](docs/preview/customer-profile.png)

### Customer Orders

![Customer Orders](docs/preview/customer-orders.png)

### Customer Favourites

![Customer Favourites](docs/preview/customer-favourites.png)

### Administrator Dashboard

![Administrator Dashboard](docs/preview/admin-dashboard.png)

### Restaurant Settings

![Restaurant Settings](docs/preview/restaurant-settings.png)

### Mobile Interface

![Mobile Interface](docs/preview/mobile-view.png)

## Demo Accounts

The following test accounts are provided for application testing and evaluation

| Account Type  | Email                 | Password                     |
| ------------- | --------------------- | ---------------------------- |
| Customer      | test.hauska@gmail.com | Provided during presentation |
| Administrator | admin@hauskapizza.fi  | Provided during presentation |

Guest users can browse the restaurant menu and place orders without creating an account, subject
to the restaurant's operational settings.

Both demo accounts have been successfully verified in the production environment.

For detailed testing instructions, refer to the Manual Application Testing Guide.

The provided demo accounts are available in the production environment. For local testing, users
must register an account in their local database.
