import { useState } from "react";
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
} from "@hauska/icons";
import { state } from "@hauska/state";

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
  grid-template-columns: repeat(4, 1fr);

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
`;

// Container for the Recent Orders section
const RecentOrders = styled.div`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin-top: 24px;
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
`;

// Main Admin Dashboard component
export function Admin() {
  // Keep track of the selected admin section
  const [activeSection, setActiveSection] = useState("overview");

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
                  <h2>24</h2>
                </StatsCard>

                {/* Today's Revenue card */}
                <StatsCard>
                  <StatsIcon>
                    <EuroIcon size={24} />
                  </StatsIcon>

                  <p>Today's Revenue</p>
                  <h2>€486.00</h2>
                </StatsCard>

                {/* Pending Orders card */}
                <StatsCard>
                  <StatsIcon>
                    <ClockIcon size={24} />
                  </StatsIcon>

                  <p>Pending Orders</p>
                  <h2>5</h2>
                </StatsCard>

                {/* Total Customers card */}
                <StatsCard>
                  <StatsIcon>
                    <CustomersIcon size={24} />
                  </StatsIcon>

                  <p>Total Customers</p>
                  <h2>129</h2>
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

                  {/* Sample order data */}
                  <tbody>
                    <tr>
                      <td>#1001</td>
                      <td>€24.90</td>
                      <td>
                        <OrderStatus data-status="pending">Pending</OrderStatus>
                      </td>
                    </tr>

                    <tr>
                      <td>#1002</td>
                      <td>€18.50</td>
                      <td>
                        <OrderStatus data-status="preparing">
                          Preparing
                        </OrderStatus>
                      </td>
                    </tr>

                    <tr>
                      <td>#1003</td>
                      <td>€33.00</td>
                      <td>
                        <OrderStatus data-status="completed">
                          Completed
                        </OrderStatus>
                      </td>
                    </tr>
                  </tbody>
                </OrdersTable>
              </RecentOrders>
            </div>
          )}

          {/* Display Manage Orders only when selected */}
          {activeSection === "orders" && (
            <div>
              <h2>Manage Orders</h2>
              <p>View and manage customer orders</p>
            </div>
          )}
          {/* Display Manage Menu only when selected */}
          {activeSection === "menu" && (
            <div>
              <h2>Manage Menu</h2>
              <p>Add, edit and manage pizzas and drinks</p>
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
