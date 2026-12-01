import { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import { Container } from "@hauska/Skeleton";
import {
  OverviewIcon,
  BagIcon,
  PizzaIcon,
  CustomersIcon,
  SalesIcon,
  SettingsIcon,
  LogoutIcon,
  EuroIcon,
  ClockIcon,
  MenuItemsIcon,
  DrinkIcon,
} from "@hauska/icons";
import { state } from "@hauska/state";
// Import existing pizzas, drinks and price formatter
import { drinkItems, formatPrice, pizzas } from "@hauska/data/menu";

// Styles the main admin sidebar container
const AdminSidebar = styled.aside`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 24px;

  /* Arrange navigation buttons vertically */
  display: flex;
  flex-direction: column;
  gap: 12px;

  /* Prevent the sidebar from stretching vertically */
  align-self: start;
`;

// APPLY FONTS - DM Sans to the Admin Dashboard
const AdminContainer = styled(Container)`
  font-family: "DM Sans", sans-serif;

  /* Use softer heading weights */
  h1,
  h2,
  h3 {
    font-weight: 600;
  }
`;

const AdminLayout = styled.div`
  display: grid;

  /* Sidebar and main content area */
  grid-template-columns: 260px 1fr;

  gap: 30px;
  margin-top: 30px;
  margin-bottom: 50px;
`;

// Styles the admin sidebar navigation buttons
const AdminNavButton = styled.button`
  /* Highlight the selected section */
  background: ${({ $active }) => ($active ? "var(--blush)" : "transparent")};

  color: var(--ink);
  border: none;

  /* Coral indicator for tge selected section */
  border-left: 4px solid
    ${({ $active }) => ($active ? "var(--accent)" : "transparent")};

  border-radius: var(--radius-md);
  padding: 12px 16px;
  text-align: left;
  font-family: inherit;
  font-size: 15px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  cursor: pointer;

  /* Arrange icon and text horizontally */
  display: flex;
  align-items: center;
  gap: 12px;

  /* Hover effect */
  &:hover {
    background: var(--blush);
    border-left-color: var(--accent);
  }

  /* Keyboard accessibility */
  &:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 3px;
  }
`;

// Grid layout for Overview statistics cards - 4 smaller cards
const StatsGrid = styled.div`
  display: grid;

  /* Create four equally sized columns */
  grid-template-columns: repeat(${({ $columns = 4 }) => $columns}, 1fr);

  /* Space between statistics cards */
  gap: 20px;

  /* Space below the Overview heading */
  margin-top: 24px;
`;

// Individual statistics card - 4 rectangle big cards
const StatsCard = styled.div`
  /* Card background and border */
  background: var(--surface);
  border: 1px solid var(--line);

  /* Rounded corner */
  border-radius: var(--radius-lg);

  /* Internal spacing */
  padding: 20px;

  /* Arrange card content vertically */
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

// Coloured background for Statistics ICONS
const StatsIcon = styled.div`
  width: 44px;
  height: 44px;

  /* Apply Hauska theme colour */
  background: var(--blush);
  color: var(--accent);

  /* Rounded corners */
  border-radius: 12px;

  /* Centre the icon */
  display: flex;
  align-items: center;
  justify-content: center;

  /* Align the icon to the right side */
  align-self: flex-end;

  /* Pending orders - yellow */
  &[data-status="pending"] {
    background: #fef3c7;
    color: #a16207;
  }

  /* Preparing orders - blue */
  &[data-status="preparing"] {
    background: #dbeafe;
    color: #1d4ed8;
  }

  /* completed orders - green */
  &[data-status="completed"] {
    background: #dcfce7;
    color: #15803d;
  }
`;

// Container for the Recent Orders section
const RecentOrders = styled.div`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin-top: 24px;
`;

// Container for all customer orders
const AllOrders = styled(RecentOrders)`
  /* Inherits styling from RecentOrders */
`;

// Layout for orders search and status filter
const OrderFilters = styled.div`
  /* Display search and filter in one row */
  display: flex;

  /* Space between search and filter */
  gap: 16px;

  /* ALign both elements vertically */
  align-items: center;

  /* Space above and below the filters */
  margin-top: 20px;
  margin-bottom: 20px;
`;

// Serach input for customers orders
const OrderSearch = styled.input`
  /* Fill the available space */
  flex: 1;
  min-width: 0;

  /* Input appearance */
  bakcground: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 12px 16px;

  /* Texting styling */
  font-family: inherit;
  font-size: 14px;
  color: var(--ink);

  /* Highlight input when selected */
  &:focus {
    outline: 1px solid var(--accent);
    border-color: var(--accent);
  }
`;

// Dropdown for filtering orders by status
const StatusFilter = styled.select`
  /* Dropdown appearance */
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 12px 16px;

  /* Text styling */
  font-family: inherit;
  font-size: 14px;
  color: var(--ink);

  /* Show pointer when hovering */
  cursor: pointer;

  /* Highlight dropdown when selected */
  &:focus {
    outline: 1px solid var(--accent);
    border-color: var(--accent);
  }
`;

// Header layout for Recent Orders
const RecentOrdersHeader = styled.div`
  display: flex;

  /* Place heading on the left and button on the right */
  justify-content: space-between;

  /* Vertically align */
  align-items: center;

  /* Space between header and table */
  margin-bottom: 20px;
`;

// View ALL button
const ViewAllButton = styled.button`
  /* Remove default button background and border */
  background: transparent;
  border: none;

  /* Use coral colour */
  color: var(--accent);

  font-size: 14px;
  font-weight: 700;
  cursor: pointer;

  /* Underline when hovering */
  &:hover {
    text-decoration: underline;
  }
`;

// Button for viewing individual customer orders
const ViewOrderButton = styled(ViewAllButton)`
  /* Light coral background */
  background: var(--blush);

  /* Button spacing and rounded corners */
  padding: 8px 18px;
  border-radius: var(--radius-pill);

  /* Hover effect */
  &:hover {
    background: var(--blush-strong);
    text-decoration: none;
  }
`;

// Popup container for individual order details
const OrderDetailsDialog = styled.dialog`
  /* Popup size */
  width: 90%;
  max-width: 550px;

  /* Popup appearance */
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 30px;

  /* Position the popup in the centre */
  margin: auto;

  /* Dark background behind the popup */
  &::backdrop {
    background: rgba(0, 0, 0, 0.5);
  }
`;

// Header layout for the order details popup
const OrderDetailsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--line);
`;

// Close button for the popup
const CloseDialogButton = styled.button`
  background: transparent;
  border: none;
  color: var(--ink);
  font-size: 26px;
  cursor: pointer;

  &:hover {
    color: var(--accent);
  }
`;

// Two-column layout for customer order information
const OrderDetailsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;

  /* Information labels */
  p {
    color: var(--muted);
    font-size: 14px;
    margin-bottom: 6px;
  }

  /* Information values */
  strong {
    color: var(--ink);
    font-size: 16px;
    font-weight: 600;
  }
`;

// Layout for the popup action buttons
const OrderDialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
`;

// Secondary button for closing the popup
const CancelOrderButton = styled.button`
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--radius-pill);
  padding: 10px 24px;
  cursor: pointer;

  &:hover {
    background: var(--surface-soft);
  }
`;

// Primary button for updating the order status
const UpdateStatusButton = styled(CancelOrderButton)`
  background: var(--accent);
  color: white;
  border: none;
  font-weight: 600;

  &:hover {
    opacity: 0.85;
    background: var(--accent);
  }
`;

// Table for displaying recent orders
const OrdersTable = styled.table`
  /* Use the full available width */
  width: 100%;

  /* Combine left rigjt cell borders */
  border-collapse: collapse;

  /* Style table headings and data cells */
  th,
  td {
    text-align: left;
    padding: 14px 12px;
    border-bottom: 1px solid var(--line);
  }

  /* Style table headings */
  th {
    color: var(--muted);
    font-size: 14px;
    font-weight: 600;
  }
`;

// Coloured label for order status
const OrderStatus = styled.span`
  display: inline-block;
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  font-size: 13px;
  font-weight: 600;

  /* Pending orders - yellow */
  &[data-status="pending"] {
    background: #fef3c7;
    color: #a16207;
  }

  /* Preparing orders - blue */
  &[data-status="preparing"] {
    background: #dbeafe;
    color: #1d4ed8;
  }

  /* Completed orders - green */
  &[data-status="completed"] {
    background: #dcfce7;
    color: #15803d;
  }

  /* confirmed orders - purple */
  &[data-status="confirmed"] {
    background: #ede9fe;
    color: #6d28d9;
  }

  /* Ready for pickup orders - Orange */
  &[data-status="ready"] {
    background: #ffedd5;
    color: #c2410c;
  }

  /* Completed orders - green */
  &[data-status="completed"] {
    background: #dcfce7;
    color: #15803d;
  }

  /* Out for delivery orders - light blue */
  &[data-status="delivery"] {
    background: #cffafe;
    color: #0e7490;
  }

  /* Cancelled orders - red */
  &[data-status="cancelled"] {
    background: #fee2e2;
    color: #b91c1c;
  }
`;

// Display names for order status
const statusLabels = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparing: "Preparing",
  ready: "Ready for Pickup",
  delivery: "Out for Delivery",
  completed: "Completed",
  cancelled: "Cancelled",
};

// Temporary customer orders for frontend testing
const sampleOrders = [
  {
    id: 1001,
    customer: "Mikko Virtanen",
    amount: 24.9,
    status: "pending",
  },
  {
    id: 1002,
    customer: "Anna Korhonen",
    amount: 18.5,
    status: "preparing",
  },
  {
    id: 1003,
    customer: "Emma Mäkinen",
    amount: 33.0,
    status: "completed",
  },
  {
    id: 1004,
    customer: "Juhani Nieminen",
    amount: 28.5,
    status: "pending",
  },
  {
    id: 1005,
    customer: "Laura Lahtinen",
    amount: 21.9,
    status: "ready",
  },
  {
    id: 1006,
    customer: "Oskari Heikkinen",
    amount: 36.5,
    status: "delivery",
  },
];

// Main Admin Dashboard component
export function Admin() {
  // Keep track of the selected admin section
  const [activeSection, setActiveSection] = useState("overview");

  // Store customer orders so their statuses can be updated
  const [orders, setOrders] = useState(sampleOrders);

  //   Store all existing pizzas and drinks in the admin menu
  const [menuItems, setMenuItems] = useState([
    ...pizzas.map((pizza) => ({
      ...pizza,
      itemType: "Pizza",
    })),
    ...drinkItems.map((drink) => ({
      ...drink,
      itemType: "Drink",
    })),
  ]);

  //   Calculate total menu items
  const totalMenuItems = menuItems.length;

  // Count all pizzas
  const pizzaCount = menuItems.filter(
    (item) => item.itemType === "Pizza",
  ).length;

  // Count all drinks
  const drinkCount = menuItems.filter(
    (item) => item.itemType === "Drink",
  ).length;

  //   Store the menu search input
  const [menuSearchQuery, setMenuSearchQuery] = useState("");

  //   Store the selected menu item type
  const [selectedMenuType, setSelectedMenuType] = useState("all");

  // Control whether the Add Item popup is open
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);

  //   Reference to the Add Item popup
  const addItemDialogRef = useRef(null);

  // Store the details of the new menu item
  const [newMenuItem, setNewMenuItem] = useState({
    name: "",
    itemType: "Pizza",
    category: "",
    price: "",
    description: "",
    tag: "",
  });

  // Update the new menu item form fields
  const handleMenuItemChange = (event) => {
    const { name, value } = event.target;

    setNewMenuItem((previousItem) => ({
      ...previousItem,
      [name]: value,
    }));
  };

  // Add a new item to the menu
  const handleAddMenuItem = (event) => {
    // Prevent the page from reloading
    event.preventDefault();

    // Convert the entered price into cents
    const priceCents = Math.round(Number(newMenuItem.price) * 100);

    // Validate the entered information
    if (
      !newMenuItem.name.trim() ||
      !newMenuItem.description.trim() ||
      !Number.isSafeInteger(priceCents) ||
      priceCents <= 0 ||
      (newMenuItem.itemType === "Pizza" && !newMenuItem.category)
    ) {
      alert("Please enter valid menu item details.");
      return;
    }

    // Create the new menu item
    const item = {
      id: Date.now(),
      name: newMenuItem.name.trim(),
      itemType: newMenuItem.itemType,
      category:
        newMenuItem.itemType === "Drink" ? "Drinks" : newMenuItem.category,
      price: formatPrice(priceCents),
      priceCents: priceCents,
      description: newMenuItem.description.trim(),
      tag: newMenuItem.itemType === "Drink" ? "Drink" : newMenuItem.tag.trim(),
      image: null,
    };

    // Add the new item without removing existing items
    setMenuItems((previousItems) => [...previousItems, item]);

    // Reset the form fields
    setNewMenuItem({
      name: "",
      itemType: "Pizza",
      category: "",
      price: "",
      description: "",
      tag: "",
    });

    // Close the popup
    setIsAddItemOpen(false);
  };

  // Open or close the Add Item popup
  useEffect(() => {
    const dialog = addItemDialogRef.current;

    // Stop if the dialog does not exist
    if (!dialog) return;

    // Open the popup
    if (isAddItemOpen && !dialog.open) {
      dialog.showModal();
    }

    // Close the popup
    else if (!isAddItemOpen && dialog.open) {
      dialog.close();
    }
  }, [isAddItemOpen]);

  //   Filter menu items by name and type
  const filteredMenuItems = menuItems.filter((item) => {
    // Check whether the item matches the selected type
    const matchesType =
      selectedMenuType === "all" || item.itemType === selectedMenuType;

    // Check whether the item matches the search text
    const matchesSearch = item.name
      .toLowerCase()
      .includes(menuSearchQuery.trim().toLowerCase());

    // Both conditions must be true
    return matchesType && matchesSearch;
  });

  //   Calculate the number of pending orders
  const pendingCount = orders.filter(
    (order) => order.status === "pending",
  ).length;

  //   Calculate the number of completed orders
  const completedCount = orders.filter(
    (order) => order.status === "completed",
  ).length;

  //   Calculate revenue from completed orders only
  const totalRevenue = orders
    .filter((order) => order.status === "completed")
    .reduce((total, order) => total + order.amount, 0);

  // Calculate the number of unique customers
  const totalCustomers = new Set(orders.map((order) => order.customer)).size;

  //   Calculate the number of orders being prepared
  const preparingCount = orders.filter(
    (order) => order.status === "preparing",
  ).length;

  // Store the selected order status
  const [selectedStatus, setSelectedStatus] = useState("all");

  //   Store the text entered in the order search field
  const [searchQuery, setSearchQuery] = useState("");

  //   Store the order selected by the administrator
  const [selectedOrder, setSelectedOrder] = useState(null);

  //   Store the new status selected by the administrator
  const [newStatus, setNewStatus] = useState("");

  // Reference to the order details dialog
  const orderDialogRef = useRef(null);

  // Open or close the popup when the selected order changes
  useEffect(() => {
    const dialog = orderDialogRef.current;
    if (!dialog) return;

    if (selectedOrder && !dialog.open) {
      dialog.showModal();
    } else if (!selectedOrder && dialog.open) {
      dialog.close();
    }
  }, [selectedOrder]);

  // Filter orders by status and search text
  const filteredOrders = orders.filter((order) => {
    // Check whether the order matches the selected status
    const matchesStatus =
      selectedStatus === "all" || order.status === selectedStatus;

    // Convert search text to lowercase
    const query = searchQuery.trim().toLowerCase();

    // Check customer name or order ID
    const matchesSearch =
      order.customer.toLowerCase().includes(query) ||
      `#${order.id}`.includes(query);

    // Both conditions must be true
    return matchesStatus && matchesSearch;
  });

  // Update the status of the selected order
  const handleUpdateStatus = () => {
    // Stop if no order is selected
    if (!selectedOrder) return;

    // Update only the selected order
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === selectedOrder.id ? { ...order, status: newStatus } : order,
      ),
    );

    // Close the popup after updating
    setSelectedOrder(null);
  };

  return (
    <AdminContainer>
      <h1>Hauska Admin</h1>
      <p>Manage your restaurant, orders and customers.</p>

      {/* =====================================LEFT SIDEBAR======================================= */}
      <AdminLayout>
        {/* Left sidebar */}
        <AdminSidebar>
          <h2>Admin Dashboard</h2>
          {/* Overview navigation button */}
          <AdminNavButton
            type="button"
            $active={activeSection === "overview"}
            onClick={() => setActiveSection("overview")}
          >
            <OverviewIcon size={20} />
            Overview
          </AdminNavButton>

          {/* Manage orders navigation button */}
          <AdminNavButton
            type="button"
            $active={activeSection === "orders"}
            onClick={() => setActiveSection("orders")}
          >
            <BagIcon size={20} />
            Manage Orders
          </AdminNavButton>
          {/* Manage Menu navigation button */}
          <AdminNavButton
            type="button"
            $active={activeSection === "menu"}
            onClick={() => setActiveSection("menu")}
          >
            <PizzaIcon size={20} />
            Manage Menu
          </AdminNavButton>
          {/* Manage Customers navigation button */}
          <AdminNavButton
            type="button"
            $active={activeSection === "customers"}
            onClick={() => setActiveSection("customers")}
          >
            <CustomersIcon size={20} />
            Manage Customers
          </AdminNavButton>
          {/* Sales Reports navigation button */}
          <AdminNavButton
            type="button"
            $active={activeSection === "sales"}
            onClick={() => setActiveSection("sales")}
          >
            <SalesIcon size={20} />
            Sales Reports
          </AdminNavButton>
          {/* Settings navigation button */}
          <AdminNavButton
            type="button"
            $active={activeSection === "settings"}
            onClick={() => setActiveSection("settings")}
          >
            <SettingsIcon size={20} />
            Settings
          </AdminNavButton>
          {/* Logout button - ends the current user session */}
          <AdminNavButton type="button" onClick={() => state.auth.logout()}>
            <LogoutIcon size={20} />
            Logout
          </AdminNavButton>
        </AdminSidebar>

        {/* =======================================RIGHT SIDEBAR====================================================== */}

        {/* Right content area */}
        <div>
          {/* Display Overview only when selected */}
          {activeSection === "overview" && (
            <div>
              <h2>Overview</h2>
              <p>Monitor your restaurant performance</p>

              {/* OVERVIEW statistics cards */}
              <StatsGrid>
                {/* Today's Orders card */}
                <StatsCard>
                  <StatsIcon>
                    <BagIcon size={24} />
                  </StatsIcon>
                  <p>Today's Orders</p>
                  <h2>{orders.length}</h2>
                </StatsCard>

                {/* Today's Revenue card */}
                <StatsCard>
                  <StatsIcon>
                    <EuroIcon size={24} />
                  </StatsIcon>

                  <p>Today's Revenue</p>
                  <h2>€{totalRevenue.toFixed(2)}</h2>
                </StatsCard>

                {/* Pending Orders card */}
                <StatsCard>
                  <StatsIcon>
                    <ClockIcon size={24} />
                  </StatsIcon>

                  <p>Pending Orders</p>
                  <h2>{pendingCount}</h2>
                </StatsCard>

                {/* Total Customers card */}
                <StatsCard>
                  <StatsIcon>
                    <CustomersIcon size={24} />
                  </StatsIcon>

                  <p>Total Customers</p>
                  <h2>{totalCustomers}</h2>
                </StatsCard>
              </StatsGrid>
              {/* Recent Orders section */}
              <RecentOrders>
                <RecentOrdersHeader>
                  <h2>Recent Orders</h2>

                  {/* Open Manage Orders when clicked */}
                  <ViewAllButton
                    type="button"
                    onClick={() => setActiveSection("orders")}
                  >
                    View All
                  </ViewAllButton>
                </RecentOrdersHeader>

                {/* Recent Orders table */}
                <OrdersTable>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  {/* Display recent orders */}
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td>€{order.amount.toFixed(2)}</td>
                        <td>
                          <OrderStatus data-status={order.status}>
                            {statusLabels[order.status]}
                          </OrderStatus>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </OrdersTable>
              </RecentOrders>
            </div>
          )}

          {/* ==================== MANAGE ORDERS BUTTON ======================== */}

          {/* Display Manage Orders only when selected */}
          {activeSection === "orders" && (
            <div>
              <h2>Manage Orders</h2>
              <p>View and manage customer orders</p>

              {/* ORDER summary cards */}
              <StatsGrid $columns={3}>
                {/* Pending orders */}
                <StatsCard>
                  <StatsIcon data-status="pending">
                    <ClockIcon size={24} />
                  </StatsIcon>
                  <p>Pending Orders</p>
                  <h2>{pendingCount}</h2>
                </StatsCard>

                {/* Preparing Orders */}
                <StatsCard>
                  <StatsIcon data-status="preparing">
                    <PizzaIcon size={24} />
                  </StatsIcon>
                  <p>Preparing</p>
                  <h2>{preparingCount}</h2>
                </StatsCard>

                {/* Completed orders */}
                <StatsCard>
                  <StatsIcon data-status="completed">
                    <BagIcon size={24} />
                  </StatsIcon>
                  <p>Completed</p>
                  <h2>{completedCount}</h2>
                </StatsCard>
              </StatsGrid>

              {/* All Orders section */}
              <AllOrders>
                <h2>All Orders</h2>

                {/* Search and filter section */}
                <OrderFilters>
                  {/* Search orders */}
                  <OrderSearch
                    type="search"
                    placeholder="Search orders..."
                    aria-label="Search orders"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                  />

                  {/* Filter orders by status */}
                  <StatusFilter
                    aria-label="Filter by order status"
                    value={selectedStatus}
                    onChange={(event) => setSelectedStatus(event.target.value)}
                  >
                    <option value="all">Filter by Status</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready">Ready for Pickup</option>
                    <option value="delivery">Out for Delivery</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </StatusFilter>
                </OrderFilters>
                {/* Customer orders table */}
                <OrdersTable>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {/* Display each order from the array */}
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td>{order.customer}</td>
                        <td>€{order.amount.toFixed(2)}</td>
                        <td>
                          <OrderStatus data-status={order.status}>
                            {statusLabels[order.status]}
                          </OrderStatus>
                        </td>
                        {/* View individual order */}
                        <td>
                          <ViewOrderButton
                            type="button"
                            onClick={() => {
                              setSelectedOrder(order);
                              setNewStatus(order.status);
                            }}
                          >
                            View
                          </ViewOrderButton>
                        </td>
                      </tr>
                    ))}

                    {/* Display a message when no orders match */}
                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ textAlign: "center" }}>
                          No matching orders found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </OrdersTable>

                {/* Display the number of matching orders */}
                <p
                  style={{
                    marginTop: "16px",
                    color: "var(--muted)",
                    fontSize: "14px",
                  }}
                >
                  Showing {filteredOrders.length} of {orders.length} orders
                </p>
              </AllOrders>

              {/* Order details popup */}
              <OrderDetailsDialog
                ref={orderDialogRef}
                onClose={() => setSelectedOrder(null)}
                aria-labelledby="order-details-title"
              >
                {selectedOrder && (
                  <>
                    {/* Popup header */}
                    <OrderDetailsHeader>
                      <h2 id="order-details-title">
                        Order Details #{selectedOrder.id}
                      </h2>

                      <CloseDialogButton
                        type="button"
                        aria-label="Close order details"
                        onClick={() => setSelectedOrder(null)}
                      >
                        ×
                      </CloseDialogButton>
                    </OrderDetailsHeader>

                    {/* Customer order information */}
                    <OrderDetailsGrid>
                      {/* Customer name */}
                      <div>
                        <p>Customer Name</p>
                        <strong>{selectedOrder.customer}</strong>
                      </div>

                      {/* Order identification number */}
                      <div>
                        <p>Order ID</p>
                        <strong>#{selectedOrder.id}</strong>
                      </div>

                      {/* Total order amount */}
                      <div>
                        <p>Total Amount</p>
                        <strong>€{selectedOrder.amount.toFixed(2)}</strong>
                      </div>

                      {/* Current order status */}
                      <div>
                        <p>Current Status</p>
                        <OrderStatus data-status={selectedOrder.status}>
                          {statusLabels[selectedOrder.status]}
                        </OrderStatus>
                      </div>
                    </OrderDetailsGrid>

                    {/* Select a new order status */}
                    <div style={{ marginTop: "24px" }}>
                      <label htmlFor="update-order-status">
                        Update Order Status
                      </label>

                      <StatusFilter
                        id="update-order-status"
                        value={newStatus}
                        onChange={(event) => setNewStatus(event.target.value)}
                        style={{ width: "100%", marginTop: "10px" }}
                      >
                        {Object.entries(statusLabels).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </StatusFilter>
                    </div>

                    {/* Popup action buttons */}
                    <OrderDialogActions>
                      {/* Close the popup without saving changes */}
                      <CancelOrderButton
                        type="button"
                        onClick={() => setSelectedOrder(null)}
                      >
                        Close
                      </CancelOrderButton>

                      {/* Save the new order status */}
                      <UpdateStatusButton
                        type="button"
                        onClick={handleUpdateStatus}
                      >
                        Update Status
                      </UpdateStatusButton>
                    </OrderDialogActions>
                  </>
                )}
              </OrderDetailsDialog>
            </div>
          )}
          {/* ==================================MANAGE MENU================================  */}

          {/* Display Manage Menu only when selected */}
          {activeSection === "menu" && (
            <div>
              <h2>Manage Menu</h2>
              <p>Add, edit and manage pizzas and drinks</p>

              {/* <Menu statistics cards */}
              <StatsGrid $columns={3}>
                {/* Total menu items */}
                <StatsCard>
                  <StatsIcon>
                    <MenuItemsIcon />
                  </StatsIcon>
                  <p>Total Items</p>
                  <h2>{totalMenuItems}</h2>
                </StatsCard>

                {/* Total pizzas */}
                <StatsCard>
                  <StatsIcon>
                    <PizzaIcon />
                  </StatsIcon>
                  <p>Pizzas</p>
                  <h2>{pizzaCount}</h2>
                </StatsCard>

                {/* Total drinks */}
                <StatsCard>
                  <StatsIcon>
                    <DrinkIcon />
                  </StatsIcon>
                  <p>Drinks</p>
                  <h2>{drinkCount}</h2>
                </StatsCard>
              </StatsGrid>

              {/* All menu items */}
              <AllOrders>
                <RecentOrdersHeader>
                  <h3>All Menu Items</h3>

                  {/* Open the Add Item popup */}
                  <UpdateStatusButton
                    type="button"
                    onClick={() => setIsAddItemOpen(true)}
                  >
                    + Add Item
                  </UpdateStatusButton>
                </RecentOrdersHeader>

                {/* Search menu items */}
                <OrderFilters>
                  {/* Search menu items by name */}
                  <OrderSearch
                    type="search"
                    placeholder="Search menu items..."
                    aria-label="Search menu items"
                    value={menuSearchQuery}
                    onChange={(event) => setMenuSearchQuery(event.target.value)}
                  />

                  {/* Filter menu items by type */}

                  <StatusFilter
                    aria-label="Filter menu items by type"
                    value={selectedMenuType}
                    onChange={(event) =>
                      setSelectedMenuType(event.target.value)
                    }
                  >
                    <option value="all">All Types</option>
                    <option value="Pizza">Pizzas</option>
                    <option value="Drink">Drinks</option>
                  </StatusFilter>
                </OrderFilters>

                <OrdersTable>
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Type</th>
                      <th>Price</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredMenuItems.map((item) => (
                      <tr key={`${item.itemType}-${item.id}`}>
                        <td>{item.name}</td>
                        <td>{item.itemType}</td>
                        <td>
                          {item.itemType === "Pizza"
                            ? item.price
                            : formatPrice(item.priceCents)}
                        </td>
                        <td>
                          <ViewOrderButton type="button">Edit</ViewOrderButton>
                        </td>
                      </tr>
                    ))}

                    {/* Display a message when no menu items match */}
                    {filteredMenuItems.length === 0 && (
                      <tr>
                        <td colSpan={4} style={{ textAlign: "center" }}>
                          No matching menu items found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </OrdersTable>

                {/* Display the number of matching menu items */}
                <p
                  style={{
                    marginTop: "16px",
                    color: "var(--muted)",
                    fontSize: "14px",
                  }}
                >
                  Showing {filteredMenuItems.length} of {menuItems.length} menu
                  items
                </p>
              </AllOrders>

              {/* Add menu item popup */}
              <OrderDetailsDialog
                ref={addItemDialogRef}
                onClose={() => setIsAddItemOpen(false)}
                aria-labelledby="add-item-title"
              >
                {/* Popup header */}
                <OrderDetailsHeader>
                  <h2 id="add-item-title">Add Menu Item</h2>

                  <CloseDialogButton
                    type="button"
                    aria-label="Close add item popup"
                    onClick={() => setIsAddItemOpen(false)}
                  >
                    ×
                  </CloseDialogButton>
                </OrderDetailsHeader>

                {/* Add menu item form */}
                <form onSubmit={handleAddMenuItem}>
                  {/* Item name */}
                  <div>
                    <label htmlFor="menu-item-name">Item Name</label>

                    <OrderSearch
                      id="menu-item-name"
                      type="text"
                      name="name"
                      placeholder="Enter item name"
                      value={newMenuItem.name}
                      onChange={handleMenuItemChange}
                      required
                      style={{ width: "100%", marginTop: "8px" }}
                    />
                  </div>

                  {/* Select item type */}
                  <div style={{ marginTop: "16px" }}>
                    <label htmlFor="menu-item-type">Item Type</label>

                    <StatusFilter
                      id="menu-item-type"
                      name="itemType"
                      value={newMenuItem.itemType}
                      onChange={handleMenuItemChange}
                      style={{ width: "100%", marginTop: "8px" }}
                    >
                      <option value="Pizza">Pizza</option>
                      <option value="Drink">Drink</option>
                    </StatusFilter>
                  </div>

                  {/* Select item category */}
                  <div style={{ marginTop: "16px" }}>
                    <label htmlFor="menu-item-category">Category</label>

                    <StatusFilter
                      id="menu-item-category"
                      name="category"
                      value={
                        newMenuItem.itemType === "Drink"
                          ? "Drinks"
                          : newMenuItem.category
                      }
                      onChange={handleMenuItemChange}
                      disabled={newMenuItem.itemType === "Drink"}
                      required
                      style={{ width: "100%", marginTop: "8px" }}
                    >
                      {newMenuItem.itemType === "Pizza" ? (
                        <>
                          <option value="">Select category</option>
                          <option value="BestSellers">Best Sellers</option>
                          <option value="Vegetarian">Vegetarian</option>
                          <option value="Something different">
                            Something different
                          </option>
                        </>
                      ) : (
                        <option value="Drinks">Drinks</option>
                      )}
                    </StatusFilter>
                  </div>

                  {/* Enter item price */}
                  <div style={{ marginTop: "16px" }}>
                    <label htmlFor="menu-item-price">Price (€)</label>

                    <OrderSearch
                      id="menu-item-price"
                      type="number"
                      name="price"
                      placeholder="0.00"
                      min="0.01"
                      step="0.01"
                      value={newMenuItem.price}
                      onChange={handleMenuItemChange}
                      required
                      style={{ width: "100%", marginTop: "8px" }}
                    />
                  </div>

                  {/* Enter item description */}
                  <div style={{ marginTop: "16px" }}>
                    <label htmlFor="menu-item-description">Description</label>

                    <OrderSearch
                      as="textarea"
                      id="menu-item-description"
                      name="description"
                      placeholder={
                        newMenuItem.itemType === "Pizza"
                          ? "Enter pizza ingredients"
                          : "Enter drink size and details"
                      }
                      value={newMenuItem.description}
                      onChange={handleMenuItemChange}
                      rows={3}
                      required
                      style={{ width: "100%", marginTop: "8px" }}
                    />
                  </div>

                  {/* Display tag field only for pizzas */}
                  {newMenuItem.itemType === "Pizza" && (
                    <div style={{ marginTop: "16px" }}>
                      <label htmlFor="menu-item-tag">Tag</label>

                      <OrderSearch
                        id="menu-item-tag"
                        type="text"
                        name="tag"
                        placeholder="e.g. Classic, Popular, Spicy"
                        value={newMenuItem.tag}
                        onChange={handleMenuItemChange}
                        style={{ width: "100%", marginTop: "8px" }}
                      />
                    </div>
                  )}

                  {/* Add menu item action buttons */}
                  <OrderDialogActions>
                    <CancelOrderButton
                      type="button"
                      onClick={() => setIsAddItemOpen(false)}
                    >
                      Cancel
                    </CancelOrderButton>

                    <UpdateStatusButton type="submit">
                      Add Item
                    </UpdateStatusButton>
                  </OrderDialogActions>
                </form>
              </OrderDetailsDialog>
            </div>
          )}

          {/* Display Manage Customers only when selected */}
          {activeSection === "customers" && (
            <div>
              <h2>Manage Customers</h2>
              <p>View and manage registered customer</p>
            </div>
          )}
          {/* Display Sales Reports only when selected */}
          {activeSection === "sales" && (
            <div>
              <h2>Sales Reports</h2>
              <p>Monitor sales and restaurant revenue</p>
            </div>
          )}
          {/* Display Settings only when selected */}
          {activeSection === "settings" && (
            <div>
              <h2>Settings</h2>
              <p>Manage restaurant information and opening hours</p>
            </div>
          )}
        </div>
      </AdminLayout>
    </AdminContainer>
  );
}
