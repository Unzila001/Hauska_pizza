import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { ActionButton, TextLinkButton } from "@hauska/ActionButton";
import { AddToCartButton } from "@hauska/cart/AddToCartButton";
import { FavoriteButton } from "@hauska/favorites/FavoriteButton";
import { Layout } from "@hauska/Layout";
import { Container } from "@hauska/Skeleton";
import {
  UserIcon,
  BagIcon,
  HeartIcon,
  LockIcon,
  LogoutIcon,
  OverviewIcon,
  ClockIcon,
  PizzaIcon,
  CustomersIcon,
  SalesIcon,
  SettingsIcon,
  MenuIcon,
  CloseIcon,
} from "@hauska/icons";
import { state } from "@hauska/state";
import { observer } from "mobx-react-lite";
import { fetchMyOrder, fetchMyOrders } from "@hauska/utils/orders";
import { formatPrice } from "@hauska/utils/price";
const AdminDashboard = lazy(() =>
  import("./AdminDashboard").then((module) => ({
    default: module.AdminDashboard,
  })),
);

// DM Sans only to customer dashboard
const ProfileContainer = styled(Container)`
  font-family: "DM Sans", sans-serif;
  /* Use softer heading weight */
  h1,
  h2 {
    font-weight: 600;
  }
`;

// Create the main two-column dashboard layout
const DashboardLayout = styled.div`
  display: grid;

  /* Desktop: sidebar and main content */
  grid-template-columns: 260px minmax(0, 1fr);

  gap: 30px;
  margin-top: 30px;
  margin-bottom: 50px;

  /* Tablet and mobile layout */
  @media (max-width: 768px) {
    /* Display sidebar above the main content */
    grid-template-columns: minmax(0, 1fr);

    /* Reduce spacing on smaller screens */
    gap: 20px;
    margin-top: 20px;
    margin-bottom: 30px;
  }
`;

const MobileMenuButton = styled(ActionButton)`
  display: none;
  flex: none;
  width: 44px;
  height: 44px;
  padding: 0;
  background: var(--accent);
  color: #fff;
  border-radius: 10px;

  &:hover {
    background: var(--accent-hover);
  }

  @media (max-width: 768px) {
    display: inline-flex;
  }
`;

// Creates the white sidebar card
const Sidebar = styled.aside`
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 16px;
  padding: 24px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  align-self: start;

  /* Mobile slide-out sidebar */
  @media (max-width: 768px) {
    /* Position the sidebar over the page */
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;

    /* Extend the sidebar to the full screen height */
    height: 100dvh;

    /* Set the sidebar width */
    width: min(300px, 85vw);
    box-sizing: border-box;
    border-radius: 0;

    /* Keep the sidebar above the page content */
    z-index: 1001;

    /* Allow scrolling for longer admin menus */
    overflow-y: auto;

    /* Show or hide based on React state */
    transform: ${({ $open }) => ($open ? "translateX(0)" : "translateX(100%)")};

    visibility: ${({ $open }) => ($open ? "visible" : "hidden")};

    /* Smooth sliding animation */
    transition:
      transform 0.3s ease,
      visibility 0.3s;
  }
`;

// Dark background behind the opened mobile sidebar
const SidebarOverlay = styled.div`
  /* Hide on desktop */
  display: none;

  @media (max-width: 768px) {
    display: block;

    /* Cover the entire screen */
    position: fixed;
    inset: 0;

    /* Darken the background */
    background: rgba(0, 0, 0, 0.4);

    /* Position behind the sidebar */
    z-index: 1000;
  }
`;

// Close button inside the mobile sidebar
const SidebarCloseButton = styled.button`
  /* Hide on desktop */
  display: none;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;

    /* Position in the upper-right corner */
    align-self: flex-end;

    /* Button size */
    width: 36px;
    height: 36px;
    padding: 0;

    /* Match the website theme */
    background: var(--blush);
    color: var(--accent);
    border: none;
    border-radius: 8px;

    cursor: pointer;
  }
`;

// Styles the sidebar navigation buttons
const NavButton = styled.button`
  /* Highlight the selected section */
  background: ${({ $active }) => ($active ? "var(--blush)" : "transparent")};

  color: var(--ink);
  border: none;

  /* Coral indicator for the selected section */
  border-left: 4px solid
    ${({ $active }) => ($active ? "var(--accent)" : "transparent")};

  border-radius: var(--radius-md);
  padding: 12px 16px;
  text-align: left;
  font-family: inherit;
  font-size: 15px;

  /* Make the selected button slightly bolder */
  font-weight: ${({ $active }) => ($active ? 600 : 500)};

  cursor: pointer;

  /* Align icons and text horizontally */
  display: flex;
  align-items: center;
  gap: 12px;

  /* Highlight when hovering */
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

const SidebarDivider = styled.hr`
  width: 100%;
  margin: 14px 0 8px;
  border: 0;
  border-top: 1px solid var(--line);
`;

const SidebarHeading = styled.h2`
  && {
    color: var(--ink);
    font-weight: 700;
  }

  margin: 0 0 4px;
  padding: 0 16px;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

// Styles the content section subtitle
const ContentSubtitle = styled.p`
  margin-top: 8px;
  margin-bottom: 24px;
  color: #595959;
  font-size: 15px;
`;

// Container for personal information and password forms
const ProfileForm = styled.form`
  max-width: 36rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin-top: 24px;

  /* Arrange form fields vertically */
  display: flex;
  flex-direction: column;
  gap: 12px;

  /* Style form labels */
  label {
    font-size: 14px;
    font-weight: 500;
    color: var(--ink);
  }

  /* Style all input fields */
  input {
    width: 100%;
    box-sizing: border-box;
    padding: 12px 14px;
    font-family: inherit;
    font-size: 16px;
    color: var(--ink);
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
  }

  /* Highlight the selected input */
  input:focus {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
  }

  /* Reduce padding on mobile devices */
  @media (max-width: 768px) {
    padding: 16px;
  }
`;

// Style the form submission button
const SaveButton = styled.button`
  background: var(--accent);
  color: #ffffff;
  border: none;
  border-radius: var(--radius-pill);
  padding: 12px 28px;
  font-weight: 600;
  cursor: pointer;

  /* Prevent the button from stretching across the form */
  align-self: flex-start;

  /* Hover effect */
  &:hover {
    opacity: 0.85;
  }

  &:disabled {
    cursor: wait;
    opacity: 0.6;
  }

  &:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 3px;
  }
`;

const FormMessage = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${({ $error }) => ($error ? "#b42318" : "#067647")};
`;

function profileFromUser(user) {
  return {
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    email: user?.email ?? "",
    phoneNumber: user?.phoneNumber ?? "",
    address: user?.address ?? user?.adress ?? "",
    city: user?.city ?? "",
    postalCode:
      user?.postalCode === null || user?.postalCode === undefined
        ? ""
        : String(user.postalCode),
  };
}

// Container for empty orders ad favourite sections
const EmptyState = styled.div`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 40px;
  margin-top: 24px;

  /* Center the content vertically and horizontally */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
`;

const FavoritesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 24px;
`;

const FavoriteCard = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
`;

const FavoriteImage = styled.img`
  width: 100%;
  aspect-ratio: 1.6 / 1;
  object-fit: cover;
`;

const FavoritePlaceholder = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1.6 / 1;
  background: var(--blush);
  color: var(--muted);
  font-size: 12px;
`;

const FavoriteBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px 0;

  h3 {
    margin: 0;
    font-size: 17px;
  }

  p {
    margin: 0;
    color: var(--muted);
    font-size: 13px;
    line-height: 1.4;
  }
`;

const FavoriteFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding: 14px 18px 18px;

  strong {
    font-size: 16px;
  }
`;

const OrdersHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
  }
`;

const OrderHeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const OrdersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 24px;
`;

const OrderCard = styled.article`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const OrderHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

const OrderMeta = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  color: var(--muted);
  font-size: 14px;
`;

const OrderFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
`;

const OrderStatus = styled.span`
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  background: var(--blush);
  color: var(--accent);

  &[data-status="preparing"] {
    background: #dbeafe;
    color: #1d4ed8;
  }

  &[data-status="completed"] {
    background: #dcfce7;
    color: #15803d;
  }

  &[data-status="cancelled"] {
    background: #fee2e2;
    color: #b91c1c;
  }
`;

const OrdersMessage = styled.p`
  margin-top: 24px;
  color: ${({ $error }) => ($error ? "#b42318" : "var(--muted)")};
  font-size: 14px;
`;

const OrderDetailsDialog = styled.dialog`
  width: 90%;
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  margin: auto;
  padding: 28px;
  color: var(--ink);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);

  &::backdrop {
    background: rgba(0, 0, 0, 0.5);
  }
`;

const OrderDialogHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);

  h2 {
    margin: 0;
  }
`;

const OrderDialogClose = styled.button`
  border: 0;
  background: transparent;
  color: var(--ink);
  font-size: 26px;
  cursor: pointer;

  &:hover {
    color: var(--accent);
  }
`;

const OrderDialogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 22px;

  strong {
    font-size: 15px;
  }
`;

const OrderDialogLabel = styled.p`
  margin: 0 0 4px;
  color: var(--muted);
  font-size: 13px;
`;

const OrderDialogSection = styled.section`
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--line);

  > strong {
    font-size: 16px;
  }
`;

const OrderDialogComment = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  white-space: pre-wrap;
`;

const OrderItemsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

const OrderItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 16px;
`;

const OrderItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`;

const OrderItemImage = styled.img`
  width: 60px;
  height: 60px;
  flex: none;
  border-radius: 10px;
  object-fit: cover;
`;

const OrderItemPlaceholder = styled.div`
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  flex: none;
  padding: 6px;
  border-radius: 10px;
  background: var(--blush);
  color: var(--muted);
  font-size: 11px;
  text-align: center;
`;

const OrderItemInfo = styled.div`
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 4px;
`;

const OrderItemMeta = styled.span`
  color: var(--muted);
  font-size: 13px;
`;

const OrderItemDescription = styled.p`
  margin: 2px 0 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.4;
`;

const OrderItemPrice = styled.strong`
  font-size: 15px;
  white-space: nowrap;
`;

const OrderTotals = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
`;

const OrderTotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  color: var(--muted);
  font-size: 14px;

  strong {
    color: var(--ink);
  }
`;

const orderStatusLabels = {
  pending: "Pending",
  preparing: "Preparing",
  ready: "Ready for Pickup",
  delivery: "Out for Delivery",
  completed: "Completed",
  cancelled: "Cancelled",
};

const COMPLETED_VISIBLE_MS = 60 * 60 * 1000;

function OrderCards({ orders, onView }) {
  return (
    <OrdersList>
      {orders.map((order) => (
        <OrderCard key={order.id}>
          <OrderHeader>
            <strong>Order #{order.id}</strong>
            <OrderHeaderActions>
              <OrderStatus data-status={order.status}>
                {orderStatusLabels[order.status] ?? order.status}
              </OrderStatus>
              <TextLinkButton type="button" onClick={() => onView(order)}>
                View Order
              </TextLinkButton>
            </OrderHeaderActions>
          </OrderHeader>

          <OrderMeta>
            <span>{new Date(order.createdAt).toLocaleString()}</span>
            <span>
              {order.itemCount} {order.itemCount === 1 ? "item" : "items"}
            </span>
            <span>{order.orderType === "pickup" ? "Pickup" : "Delivery"}</span>
          </OrderMeta>

          <OrderFooter>
            <span>Total</span>
            <strong>{formatPrice(Math.round(order.amount * 100))}</strong>
          </OrderFooter>
        </OrderCard>
      ))}
    </OrdersList>
  );
}

export const Profile = observer(function Profile() {
  const [searchParams] = useSearchParams();
  const requestedSection = searchParams.get("section");
  const customerSections = ["profile", "orders", "favourites", "password"];
  const adminSections = [
    "admin-overview",
    "admin-orders",
    "admin-menu",
    "admin-customers",
    "admin-sales",
    "admin-settings",
  ];
  const canOpenRequestedSection =
    customerSections.includes(requestedSection) ||
    (state.auth.isAdmin && adminSections.includes(requestedSection));

  // Track which dashboard section is selected
  const [activeSection, setActiveSection] = useState(() =>
    canOpenRequestedSection ? requestedSection : "profile",
  );
  // Control the visibility of the mobile dashboard menu
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Editable copy of the current account details
  const [profile, setProfile] = useState(() =>
    profileFromUser(state.auth.user),
  );
  const [saving, setSaving] = useState(false);
  const [formMessage, setFormMessage] = useState(null);
  const [formError, setFormError] = useState(null);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState(null);
  const [passwordError, setPasswordError] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState(null);
  const [ordersView, setOrdersView] = useState("current");
  const [now, setNow] = useState(() => Date.now());
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderDetailsLoading, setOrderDetailsLoading] = useState(false);
  const [orderDetailsError, setOrderDetailsError] = useState(null);
  const [itemsOpen, setItemsOpen] = useState(true);
  const orderDialogRef = useRef(null);
  const orderDetailsRequestRef = useRef(0);

  // Change the dashboard section and close the mobile sidebar
  function handleSectionChange(section) {
    setActiveSection(section);
    setIsSidebarOpen(false);
  }

  // Open or close the customer order details popup
  useEffect(() => {
    const dialog = orderDialogRef.current;
    if (!dialog) return;

    if (selectedOrder && !dialog.open) {
      dialog.showModal();
    } else if (!selectedOrder && dialog.open) {
      dialog.close();
    }
  }, [selectedOrder]);

  // Load the full customer-safe order details
  const handleViewOrder = async (order) => {
    const requestId = orderDetailsRequestRef.current + 1;
    orderDetailsRequestRef.current = requestId;

    setSelectedOrder(order);
    setOrderDetailsError(null);
    setOrderDetailsLoading(true);
    setItemsOpen(true);

    try {
      const response = await fetchMyOrder(order.id);

      if (orderDetailsRequestRef.current !== requestId) return;

      if (response) {
        setSelectedOrder(response);
      }
    } catch (error) {
      if (orderDetailsRequestRef.current !== requestId) return;

      setOrderDetailsError(
        error instanceof TypeError
          ? "Unable to reach the server. Please try again."
          : error instanceof Error
            ? error.message
            : "Unable to load order details.",
      );
    } finally {
      if (orderDetailsRequestRef.current === requestId) {
        setOrderDetailsLoading(false);
      }
    }
  };

  // Reset the popup state
  const closeOrderDetails = () => {
    orderDetailsRequestRef.current += 1;
    setSelectedOrder(null);
    setOrderDetailsLoading(false);
    setOrderDetailsError(null);
    setItemsOpen(true);
  };

  function updateField(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));

    if (formError) setFormError(null);
    if (formMessage) setFormMessage(null);
  }

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setFormError(null);
    setFormMessage(null);

    try {
      const updated = await state.auth.updateProfile(profile);
      setProfile(profileFromUser(updated));
      setFormMessage("Profile updated");
    } catch (error) {
      setFormError(
        error instanceof TypeError
          ? "Unable to reach the server. Please try again."
          : error instanceof Error
            ? error.message
            : "Unable to update profile",
      );
    } finally {
      setSaving(false);
    }
  }

  // Update the password through the API
  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    setPasswordError(null);
    setPasswordMessage(null);

    if (!currentPassword) {
      setPasswordError("Current password is required.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Use at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setPasswordSaving(true);

    try {
      await state.auth.changePassword({ currentPassword, newPassword });
      form.reset();
      setPasswordMessage("Password updated");
    } catch (error) {
      setPasswordError(
        error instanceof TypeError
          ? "Unable to reach the server. Please try again."
          : error instanceof Error
            ? error.message
            : "Unable to update password",
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  // Load the customer's orders when the orders section is opened
  const ordersVisible = activeSection === "orders";

  useEffect(() => {
    if (!ordersVisible) return undefined;

    let active = true;
    setOrdersLoading(true);
    setOrdersError(null);
    setNow(Date.now());

    fetchMyOrders()
      .then((items) => {
        if (active) setOrders(items);
      })
      .catch((error) => {
        if (!active) return;

        setOrdersError(
          error instanceof TypeError
            ? "Unable to reach the server. Please try again."
            : error instanceof Error
              ? error.message
              : "Unable to load orders.",
        );
      })
      .finally(() => {
        if (active) setOrdersLoading(false);
      });

    return () => {
      active = false;
    };
  }, [ordersVisible]);

  // Keep the one-hour completed-order window up to date
  useEffect(() => {
    if (!ordersVisible) return undefined;

    const interval = window.setInterval(() => setNow(Date.now()), 60_000);

    return () => window.clearInterval(interval);
  }, [ordersVisible]);

  const isRecentCompletion = (order) => {
    if (order.status !== "completed") return false;

    const completedAt = new Date(order.updatedAt ?? order.createdAt).getTime();

    return now - completedAt < COMPLETED_VISIBLE_MS;
  };

  const activeOrders = orders.filter((order) => {
    if (order.status === "cancelled") return false;
    if (order.status === "completed") return isRecentCompletion(order);

    return true;
  });

  const historyOrders = orders.filter(
    (order) =>
      order.status === "cancelled" ||
      (order.status === "completed" && !isRecentCompletion(order)),
  );

  const favoriteItems = state.favorites.ids
    .map((menuItemId) => state.menu.getItem(menuItemId))
    .filter(Boolean);

  // Refresh favourites when the section is opened
  useEffect(() => {
    if (activeSection !== "favourites" || !state.auth.isAuthenticated) {
      return;
    }

    state.favorites.load().catch((error) => {
      console.error("Could not load favourites", error);
    });
  }, [activeSection]);

  const orderItems = selectedOrder?.items ?? [];
  const orderItemsTotal = orderItems.reduce(
    (total, item) => total + (item.lineTotal ?? 0),
    0,
  );
  const orderTotalCents = Math.round((selectedOrder?.amount ?? 0) * 100);
  const orderDeliveryFee =
    selectedOrder?.orderType === "delivery"
      ? Math.max(orderTotalCents - orderItemsTotal, 0)
      : 0;

  const menuButton = (
    <MobileMenuButton
      type="button"
      onClick={() => setIsSidebarOpen((open) => !open)}
      aria-label={
        isSidebarOpen ? "Close dashboard menu" : "Open dashboard menu"
      }
      aria-expanded={isSidebarOpen}
      aria-controls="dashboard-sidebar"
    >
      {isSidebarOpen ? <CloseIcon /> : <MenuIcon />}
    </MobileMenuButton>
  );

  const content = (
    <ProfileContainer>
      <DashboardLayout>
        {/* Display overlay when the mobile sidebar is open */}
        {isSidebarOpen && (
          <SidebarOverlay onClick={() => setIsSidebarOpen(false)} />
        )}

        <Sidebar id="dashboard-sidebar" $open={isSidebarOpen}>
          {/* Close the mobile sidebar */}
          <SidebarCloseButton
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close dashboard menu"
          >
            <CloseIcon size={20} />
          </SidebarCloseButton>

          <SidebarHeading>Dashboard</SidebarHeading>

          {/* Customer dashboard navigation */}
          <NavButton
            type="button"
            $active={activeSection === "profile"}
            onClick={() => handleSectionChange("profile")}
          >
            <UserIcon size={20} />
            My Profile
          </NavButton>

          <NavButton
            type="button"
            $active={activeSection === "orders"}
            onClick={() => {
              setOrdersView("current");
              handleSectionChange("orders");
            }}
          >
            <BagIcon size={20} />
            My Orders
          </NavButton>

          <NavButton
            type="button"
            $active={activeSection === "favourites"}
            onClick={() => handleSectionChange("favourites")}
          >
            <HeartIcon size={20} />
            Favourites
          </NavButton>

          <NavButton
            type="button"
            $active={activeSection === "password"}
            onClick={() => handleSectionChange("password")}
          >
            <LockIcon size={20} />
            Change Password
          </NavButton>

          {/* Admin-only dashboard navigation */}
          {state.auth.isAdmin && (
            <>
              <SidebarDivider />
              <SidebarHeading>Admin Dashboard</SidebarHeading>

              <NavButton
                type="button"
                $active={activeSection === "admin-overview"}
                onClick={() => handleSectionChange("admin-overview")}
              >
                <OverviewIcon size={20} />
                Overview
              </NavButton>

              <NavButton
                type="button"
                $active={activeSection === "admin-orders"}
                onClick={() => handleSectionChange("admin-orders")}
              >
                <BagIcon size={20} />
                Manage Orders
              </NavButton>

              <NavButton
                type="button"
                $active={activeSection === "admin-menu"}
                onClick={() => handleSectionChange("admin-menu")}
              >
                <PizzaIcon size={20} />
                Manage Menu
              </NavButton>

              <NavButton
                type="button"
                $active={activeSection === "admin-customers"}
                onClick={() => handleSectionChange("admin-customers")}
              >
                <CustomersIcon size={20} />
                Manage Customers
              </NavButton>

              <NavButton
                type="button"
                $active={activeSection === "admin-sales"}
                onClick={() => handleSectionChange("admin-sales")}
              >
                <SalesIcon size={20} />
                Sales Reports
              </NavButton>

              <NavButton
                type="button"
                $active={activeSection === "admin-settings"}
                onClick={() => handleSectionChange("admin-settings")}
              >
                <SettingsIcon size={20} />
                Settings
              </NavButton>
            </>
          )}

          <SidebarDivider />

          <NavButton type="button" onClick={() => state.auth.logout()}>
            <LogoutIcon size={20} />
            Logout
          </NavButton>
        </Sidebar>

        {/* Right content area */}
        <div>
          {/* Admin sections are rendered inside the profile dashboard */}
          {state.auth.isAdmin && activeSection.startsWith("admin-") && (
            <Suspense
              fallback={
                <OrdersMessage>Loading admin dashboard...</OrdersMessage>
              }
            >
              <AdminDashboard
                activeSection={activeSection}
                onNavigate={setActiveSection}
              />
            </Suspense>
          )}

          {/* Display personal Information */}
          {activeSection === "profile" && (
            <>
              <h2>Personal Information</h2>
              <ContentSubtitle>Manage your account details.</ContentSubtitle>

              {/* Personal information form */}
              <ProfileForm onSubmit={handleProfileSubmit}>
                {/* First name input field */}
                <label htmlFor="firstName">First Name</label>

                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="Enter your first name"
                  autoComplete="given-name"
                  value={profile.firstName}
                  onChange={(event) =>
                    updateField("firstName", event.target.value)
                  }
                  disabled={saving}
                  required
                />

                {/* Last name input field */}
                <label htmlFor="lastName">Last Name</label>

                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Enter your last name"
                  autoComplete="family-name"
                  value={profile.lastName}
                  onChange={(event) =>
                    updateField("lastName", event.target.value)
                  }
                  disabled={saving}
                  required
                />

                {/* Email address input field */}
                <label htmlFor="email">Email Address</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  value={profile.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  disabled={saving}
                  required
                />

                {/* Phone number input field */}
                <label htmlFor="phoneNumber">Phone Number</label>

                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  value={profile.phoneNumber}
                  onChange={(event) =>
                    updateField("phoneNumber", event.target.value)
                  }
                  disabled={saving}
                  required
                />

                {/* Delivery address input field */}
                <label htmlFor="address">Delivery Address</label>

                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Enter your delivery address"
                  autoComplete="street-address"
                  value={profile.address}
                  onChange={(event) =>
                    updateField("address", event.target.value)
                  }
                  disabled={saving}
                  required
                />

                {/* City input field */}
                <label htmlFor="city">City</label>

                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="Enter your city"
                  autoComplete="address-level2"
                  value={profile.city}
                  onChange={(event) => updateField("city", event.target.value)}
                  disabled={saving}
                  required
                />

                {/* Postal code input field */}
                <label htmlFor="postalCode">Postal Code</label>

                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  placeholder="00100"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  pattern="[0-9]{5}"
                  maxLength={5}
                  value={profile.postalCode}
                  onChange={(event) =>
                    updateField("postalCode", event.target.value)
                  }
                  disabled={saving}
                  required
                />

                {formError && <FormMessage $error>{formError}</FormMessage>}
                {formMessage && <FormMessage>{formMessage}</FormMessage>}

                {/* Button to submit personal information */}
                <SaveButton type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </SaveButton>
              </ProfileForm>
            </>
          )}

          {/* Display current orders and order history */}
          {activeSection === "orders" && (
            <>
              <OrdersHeaderRow>
                <h2>
                  {ordersView === "history" ? "Order History" : "My Orders"}
                </h2>

                <TextLinkButton
                  type="button"
                  onClick={() =>
                    setOrdersView((view) =>
                      view === "history" ? "current" : "history",
                    )
                  }
                >
                  {ordersView === "history" ? "Back to orders" : "History"}
                </TextLinkButton>
              </OrdersHeaderRow>

              <ContentSubtitle>
                {ordersView === "history"
                  ? "Cancelled orders and completed orders older than one hour."
                  : "Track current orders. Completed orders stay here for one hour."}
              </ContentSubtitle>

              {ordersLoading && (
                <OrdersMessage>Loading orders...</OrdersMessage>
              )}

              {ordersError && (
                <OrdersMessage $error role="alert">
                  {ordersError}
                </OrdersMessage>
              )}

              {!ordersLoading &&
                !ordersError &&
                ordersView === "current" &&
                activeOrders.length > 0 && (
                  <OrderCards orders={activeOrders} onView={handleViewOrder} />
                )}

              {!ordersLoading &&
                !ordersError &&
                ordersView === "current" &&
                activeOrders.length === 0 && (
                  <EmptyState>
                    <BagIcon size={48} />

                    <h3>No active orders</h3>

                    <ContentSubtitle>
                      You don't have any orders in progress.
                    </ContentSubtitle>
                  </EmptyState>
                )}

              {!ordersLoading &&
                !ordersError &&
                ordersView === "history" &&
                historyOrders.length > 0 && (
                  <OrderCards orders={historyOrders} onView={handleViewOrder} />
                )}

              {!ordersLoading &&
                !ordersError &&
                ordersView === "history" &&
                historyOrders.length === 0 && (
                  <EmptyState>
                    <ClockIcon size={48} />

                    <h3>No order history yet</h3>

                    <ContentSubtitle>
                      Cancelled and expired completed orders will appear here.
                    </ContentSubtitle>
                  </EmptyState>
                )}

              <OrderDetailsDialog
                ref={orderDialogRef}
                onClose={closeOrderDetails}
                aria-labelledby="customer-order-details-title"
              >
                {selectedOrder && (
                  <>
                    <OrderDialogHeader>
                      <h2 id="customer-order-details-title">
                        Order #{selectedOrder.id}
                      </h2>

                      <OrderDialogClose
                        type="button"
                        aria-label="Close order details"
                        onClick={closeOrderDetails}
                      >
                        ×
                      </OrderDialogClose>
                    </OrderDialogHeader>

                    {orderDetailsLoading && (
                      <OrdersMessage>Loading order details...</OrdersMessage>
                    )}

                    {orderDetailsError && (
                      <OrdersMessage $error role="alert">
                        {orderDetailsError}
                      </OrdersMessage>
                    )}

                    {!orderDetailsLoading && !orderDetailsError && (
                      <>
                        <OrderDialogGrid>
                          <div>
                            <OrderDialogLabel>Placed</OrderDialogLabel>
                            <strong>
                              {new Date(
                                selectedOrder.createdAt,
                              ).toLocaleString()}
                            </strong>
                          </div>

                          <div>
                            <OrderDialogLabel>Order Type</OrderDialogLabel>
                            <strong>
                              {selectedOrder.orderType === "pickup"
                                ? "Pickup"
                                : "Delivery"}
                            </strong>
                          </div>

                          <div>
                            <OrderDialogLabel>Status</OrderDialogLabel>
                            <OrderStatus data-status={selectedOrder.status}>
                              {orderStatusLabels[selectedOrder.status] ??
                                selectedOrder.status}
                            </OrderStatus>
                          </div>

                          <div>
                            <OrderDialogLabel>Total</OrderDialogLabel>
                            <strong>{formatPrice(orderTotalCents)}</strong>
                          </div>
                        </OrderDialogGrid>

                        <OrderDialogSection>
                          <OrderDialogLabel>Your comment</OrderDialogLabel>

                          {selectedOrder.comment ? (
                            <OrderDialogComment>
                              {selectedOrder.comment}
                            </OrderDialogComment>
                          ) : (
                            <OrderItemMeta>No comment provided.</OrderItemMeta>
                          )}
                        </OrderDialogSection>

                        <OrderDialogSection>
                          <OrderItemsHeader>
                            <div>
                              <OrderDialogLabel>Items</OrderDialogLabel>
                              <strong>
                                {selectedOrder.itemCount}{" "}
                                {selectedOrder.itemCount === 1
                                  ? "item"
                                  : "items"}
                              </strong>
                            </div>

                            <TextLinkButton
                              type="button"
                              onClick={() => setItemsOpen((open) => !open)}
                              aria-expanded={itemsOpen}
                              aria-controls="customer-order-items"
                            >
                              {itemsOpen ? "Hide items" : "Show items"}
                            </TextLinkButton>
                          </OrderItemsHeader>

                          {itemsOpen && (
                            <OrderItemsList id="customer-order-items">
                              {orderItems.map((item) => (
                                <OrderItem key={item.id}>
                                  {item.image ? (
                                    <OrderItemImage
                                      src={item.image}
                                      alt={item.name}
                                    />
                                  ) : (
                                    <OrderItemPlaceholder>
                                      No image
                                    </OrderItemPlaceholder>
                                  )}

                                  <OrderItemInfo>
                                    <strong>{item.name}</strong>

                                    <OrderItemMeta>
                                      Qty {item.quantity} ·{" "}
                                      {item.size === null ||
                                      item.size === undefined ||
                                      item.size === 1
                                        ? "Regular"
                                        : `Size ${item.size}`}
                                    </OrderItemMeta>

                                    {item.toppingIds.length > 0 && (
                                      <OrderItemMeta>
                                        Toppings: {item.toppingIds.length} added
                                      </OrderItemMeta>
                                    )}

                                    {item.description && (
                                      <OrderItemDescription>
                                        {item.description}
                                      </OrderItemDescription>
                                    )}
                                  </OrderItemInfo>

                                  <OrderItemPrice>
                                    {formatPrice(item.lineTotal ?? 0)}
                                  </OrderItemPrice>
                                </OrderItem>
                              ))}

                              {orderItems.length === 0 && (
                                <OrderItemMeta>
                                  No items found for this order.
                                </OrderItemMeta>
                              )}
                            </OrderItemsList>
                          )}

                          <OrderTotals>
                            <OrderTotalRow>
                              <span>Items total</span>
                              <span>{formatPrice(orderItemsTotal)}</span>
                            </OrderTotalRow>

                            {orderDeliveryFee > 0 && (
                              <OrderTotalRow>
                                <span>Delivery fee</span>
                                <span>{formatPrice(orderDeliveryFee)}</span>
                              </OrderTotalRow>
                            )}

                            <OrderTotalRow>
                              <span>Order total</span>
                              <strong>{formatPrice(orderTotalCents)}</strong>
                            </OrderTotalRow>
                          </OrderTotals>
                        </OrderDialogSection>
                      </>
                    )}
                  </>
                )}
              </OrderDetailsDialog>
            </>
          )}

          {/* Display customer favourites */}
          {activeSection === "favourites" && (
            <>
              <h2>My favourites</h2>
              <ContentSubtitle>
                All your favourite menu items in one place.
              </ContentSubtitle>

              {state.favorites.status === "loading" && (
                <OrdersMessage>Loading favourites...</OrdersMessage>
              )}

              {state.favorites.error && (
                <OrdersMessage $error role="alert">
                  {state.favorites.error}
                </OrdersMessage>
              )}

              {state.favorites.status !== "loading" &&
                !state.favorites.error &&
                favoriteItems.length > 0 && (
                  <FavoritesGrid>
                    {favoriteItems.map((item) => (
                      <FavoriteCard key={item.id}>
                        <FavoriteButton
                          menuItemId={item.id}
                          label={item.name}
                        />

                        {item.image ? (
                          <FavoriteImage src={item.image} alt={item.name} />
                        ) : (
                          <FavoritePlaceholder>
                            Photo unavailable
                          </FavoritePlaceholder>
                        )}

                        <FavoriteBody>
                          <h3>{item.name}</h3>
                          <p>{item.description}</p>
                        </FavoriteBody>

                        <FavoriteFooter>
                          <strong>{formatPrice(item.priceCents)}</strong>
                          <AddToCartButton
                            menuItemId={item.id}
                            label={item.name}
                          />
                        </FavoriteFooter>
                      </FavoriteCard>
                    ))}
                  </FavoritesGrid>
                )}

              {state.favorites.status !== "loading" &&
                !state.favorites.error &&
                favoriteItems.length === 0 && (
                  <EmptyState>
                    <HeartIcon size={48} />

                    <h3>No favourites yet</h3>
                    <ContentSubtitle>
                      You haven't added any favourite menu items yet.
                    </ContentSubtitle>
                  </EmptyState>
                )}
            </>
          )}

          {/* Display change password section */}
          {activeSection === "password" && (
            <>
              <h2>Change Password</h2>
              <ContentSubtitle>
                Keep your account safe and secure.
              </ContentSubtitle>

              <ProfileForm onSubmit={handlePasswordSubmit}>
                {/* Current password input field */}
                <label htmlFor="currentPassword">Current Password</label>

                <input
                  type="password"
                  id="currentPassword"
                  name="currentPassword"
                  placeholder="Enter your current password"
                  autoComplete="current-password"
                  disabled={passwordSaving}
                  required
                />

                {/* New Password input field */}
                <label htmlFor="newPassword">New Password</label>

                <input
                  type="password"
                  id="newPassword"
                  name="newPassword"
                  placeholder="Enter your new password"
                  autoComplete="new-password"
                  disabled={passwordSaving}
                  required
                />

                {/* Confirm new Password input field */}
                <label htmlFor="confirmPassword">Confirm New Password</label>

                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your new password"
                  autoComplete="new-password"
                  disabled={passwordSaving}
                  required
                />

                {passwordError && (
                  <FormMessage $error>{passwordError}</FormMessage>
                )}
                {passwordMessage && (
                  <FormMessage>{passwordMessage}</FormMessage>
                )}

                {/* Submit the change password form */}
                <SaveButton type="submit" disabled={passwordSaving}>
                  {passwordSaving ? "Updating..." : "Update Password"}
                </SaveButton>
              </ProfileForm>
            </>
          )}
        </div>
      </DashboardLayout>
    </ProfileContainer>
  );

  return <Layout headerAction={menuButton}>{content}</Layout>;
});
