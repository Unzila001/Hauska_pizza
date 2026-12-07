import { useState, useRef, useEffect } from "react";
import { observer } from "mobx-react-lite";
import styled from "styled-components";
import {
  BagIcon,
  PizzaIcon,
  CustomersIcon,
  SalesIcon,
  EuroIcon,
  ClockIcon,
  MenuItemsIcon,
  DrinkIcon,
} from "@hauska/icons";
import { state } from "@hauska/state";
import {
  createMenuItem,
  deleteMenuItem,
  fetchAdminCustomers,
  fetchAdminOrder,
  fetchAdminOrders,
  updateMenuItem,
  updateOrderStatus,
  uploadMenuImage,
} from "@hauska/utils/admin";
import { formatPrice } from "@hauska/utils/price";
import { getCategoryLabel, getPizzaCategories } from "@hauska/utils/menu";

const NEW_CATEGORY_VALUE = "__new_category__";

// Shows admin loading and request errors
const AdminNotice = styled.p`
  margin-top: 16px;
  color: ${({ $error }) => ($error ? "#b42318" : "var(--muted)")};
  font-size: 14px;
`;

// Responsive grid layout for statistics cards
const StatsGrid = styled.div`
  display: grid;

  /* Desktop: use the requested number of columns */
  grid-template-columns: repeat(
    ${({ $columns = 4 }) => $columns},
    minmax(0, 1fr)
  );

  /* Space between statistics cards */
  gap: 20px;
  margin-top: 24px;

  /* Tablets and mobile: display two cards per row */
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 20px;
  }

  /* Very small mobile screens: one card per row */
  @media (max-width: 340px) {
    grid-template-columns: minmax(0, 1fr);
  }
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

  /* Stack search and filter fields on mobile */
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;

    /* Allow both fields to use the available width */
    input,
    select {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }
  }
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

// Checkbox styling for restaurant settings
const SettingsCheckbox = styled.input`
  /* Apply Hauska Pizza theme colour */
  accent-color: var(--accent);

  /* Consistent checkbox size */
  width: 18px;
  height: 18px;

  /* Align checkbox with the label text */
  vertical-align: middle;
  margin-right: 8px;

  /* Show pointer when hovering */
  cursor: pointer;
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

// Plain text action used for view and edit actions
const ActionLink = styled.button`
  background: transparent;
  border: 0;
  padding: 0;
  color: var(--ink);
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  /* Match the text links used across the site */
  &:hover {
    color: var(--accent);
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
`;

// Keep delete visually distinct from view and edit actions
const DeleteActionLink = styled(ActionLink)`
  color: #b42318;

  &:hover {
    color: #b42318;
  }
`;

// Popup container for individual order details
const OrderDetailsDialog = styled.dialog`
  /* Popup size */
  width: 90%;
  max-width: 550px;
  max-height: 90vh;
  overflow-y: auto;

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

  /* Include padding and border within the popup width */
  box-sizing: border-box;

  /* Adjust popup size for mobile screens */
  @media (max-width: 768px) {
    width: calc(100% - 24px);
    max-height: 85dvh;
    padding: 16px;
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

// Responsive two-column layout for details and settings
const OrderDetailsGrid = styled.div`
  display: grid;

  /* Desktop: two equal columns */
  grid-template-columns: repeat(2, minmax(0, 1fr));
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

  /* Keep input fields inside their containers */
  input,
  select {
    max-width: 100%;
    box-sizing: border-box;
  }

  /* Mobile: display fields in a single column */
  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
`;

const OrderInfoSection = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--line);

  strong {
    color: var(--ink);
    font-size: 16px;
    font-weight: 600;
  }
`;

const OrderInfoLabel = styled.p`
  color: var(--muted);
  font-size: 14px;
  margin-bottom: 6px;
`;

const OrderComment = styled.p`
  margin: 0;
  color: var(--ink);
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

const OrderItemsToggle = styled.button`
  padding: 8px 18px;
  border: 1px solid var(--line);
  border-radius: var(--radius-pill);
  background: var(--surface-soft);
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: var(--blush);
  }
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
  width: 64px;
  height: 64px;
  flex: none;
  border-radius: 10px;
  object-fit: cover;
`;

const OrderItemPlaceholder = styled.div`
  width: 64px;
  height: 64px;
  flex: none;
  display: grid;
  place-items: center;
  padding: 6px;
  border-radius: 10px;
  background: var(--blush);
  color: var(--muted);
  font-size: 11px;
  text-align: center;
`;

const OrderItemInfo = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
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
  white-space: nowrap;
  font-size: 15px;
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

  &:disabled {
    cursor: wait;
    opacity: 0.6;
  }
`;
// Responsive wrapper for admin tables
const TableWrapper = styled.div`
  width: 100%;
  min-width: 0;

  /* Allow horizontal scrolling on smaller screens */
  overflow-x: auto;

  /* Smooth scrolling on mobile devices */
  -webkit-overflow-scrolling: touch;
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
  preparing: "Preparing",
  ready: "Ready for Pickup",
  delivery: "Out for Delivery",
  completed: "Completed",
  cancelled: "Cancelled",
};

// Check whether a timestamp belongs to today
function isToday(value) {
  if (!value) return false;

  const date = new Date(value);
  const today = new Date();

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

// Convert shared restaurant settings into form values
function getRestaurantSettings() {
  const settings = state.restaurantSettings;

  return {
    restaurantName: settings.restaurantName,
    phoneNumber: settings.phoneNumber,
    email: settings.email,
    address: settings.address,

    weekdayOpening: settings.weekdayOpening,
    weekdayClosing: settings.weekdayClosing,
    weekendOpening: settings.weekendOpening,
    weekendClosing: settings.weekendClosing,

    isRestaurantOpen: settings.isRestaurantOpen,
    acceptOnlineOrders: settings.acceptOnlineOrders,
    pickupAvailable: settings.pickupAvailable,
    deliveryAvailable: settings.deliveryAvailable,
    preparationTime: settings.preparationTime,

    // Convert cents into euros for the admin form
    deliveryFee: settings.deliveryFee / 100,
    minimumOrder: settings.minimumOrder / 100,
  };
}

// Main Admin Dashboard component, rendered inside the profile dashboard
export const AdminDashboard = observer(function AdminDashboard({
  activeSection,
  onNavigate,
}) {
  // Store editable restaurant settings from MobX
  const [restaurantSettings, setRestaurantSettings] = useState(
    getRestaurantSettings,
  );

  // Read the saved settings from the shared MobX store
  const savedSettings = getRestaurantSettings();
  // Check whether the restaurant can actually accept orders
  const canAcceptOrders =
    savedSettings.isRestaurantOpen &&
    savedSettings.acceptOnlineOrders &&
    (savedSettings.pickupAvailable || savedSettings.deliveryAvailable);
  // Handle changes to restaurant settings
  const handleSettingsChange = (event) => {
    const { name, value, type, checked } = event.target;

    // Update only the setting that was changed
    setRestaurantSettings((previousSettings) => ({
      ...previousSettings,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Save restaurant settings to the database
  const handleSaveSettings = async () => {
    // Convert form values into numbers and cents
    const preparationTime = Number(restaurantSettings.preparationTime);
    const deliveryFee = Math.round(
      Number(restaurantSettings.deliveryFee) * 100,
    );
    const minimumOrder = Math.round(
      Number(restaurantSettings.minimumOrder) * 100,
    );

    // Validate numeric settings
    if (
      String(restaurantSettings.preparationTime).trim() === "" ||
      String(restaurantSettings.deliveryFee).trim() === "" ||
      String(restaurantSettings.minimumOrder).trim() === "" ||
      !Number.isSafeInteger(preparationTime) ||
      preparationTime < 1 ||
      !Number.isSafeInteger(deliveryFee) ||
      deliveryFee < 0 ||
      !Number.isSafeInteger(minimumOrder) ||
      minimumOrder < 0
    ) {
      alert("Please enter valid restaurant settings.");
      return;
    }

    try {
      // Save restaurant settings to the database
      await state.restaurantSettings.saveSettings({
        ...restaurantSettings,
        preparationTime,
        deliveryFee,
        minimumOrder,
      });

      // Refresh the form with saved database values
      setRestaurantSettings(getRestaurantSettings());

      alert("Restaurant settings saved successfully.");
    } catch (error) {
      alert(error.message || "Failed to save restaurant settings.");
    }
  };
  // Cancel unsaved changes and return to Overview
  const handleCancelSettings = () => {
    setRestaurantSettings(getRestaurantSettings());
    onNavigate("admin-overview");

    // Scroll to the top of the page
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  // Store live customer orders
  const [orders, setOrders] = useState([]);
  const [adminError, setAdminError] = useState(null);
  const [updatingOrder, setUpdatingOrder] = useState(false);
  const [orderUpdateError, setOrderUpdateError] = useState(null);

  // Store registered customers received from the API
  const [customers, setCustomers] = useState([]);

  // Store the customer search input
  const [customerSearchQuery, setCustomerSearchQuery] = useState("");

  // Store the customer selected for viewing details
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  // Reference to the customer details popup
  const customerDialogRef = useRef(null);

  // Load customers and orders from the API
  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setAdminError(null);

      try {
        const [ordersResponse, customersResponse] = await Promise.all([
          fetchAdminOrders(),
          fetchAdminCustomers(),
        ]);

        if (!active) return;

        setOrders(
          Array.isArray(ordersResponse?.orders) ? ordersResponse.orders : [],
        );
        setCustomers(
          Array.isArray(customersResponse?.customers)
            ? customersResponse.customers
            : [],
        );
      } catch (error) {
        if (!active) return;

        setAdminError(
          error instanceof Error
            ? error.message
            : "Unable to load dashboard data.",
        );
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  //   Calculate the total number of registered customers
  const registeredCustomerCount = customers.length;

  // Calculate the number of registered customers
  const registeredCityCount = new Set(
    customers
      .map((customer) => customer.city?.trim().toLowerCase())
      .filter(Boolean),
  ).size;

  // Filter customers by name, email or city
  const filteredCustomers = customers.filter((customer) => {
    // Convert the search text to lowercase
    const query = customerSearchQuery.trim().toLowerCase();

    // Combine first name and last name
    const fullName =
      `${customer.firstName ?? ""} ${customer.lastName ?? ""}`.toLowerCase();

    // Check whether the customer matches the search
    return (
      fullName.includes(query) ||
      (customer.email ?? "").toLowerCase().includes(query) ||
      (customer.phoneNumber ?? "").includes(query) ||
      (customer.city ?? "").toLowerCase().includes(query)
    );
  });

  // Live menu items from the shared menu store, newest first
  const menuItems = [...state.menu.items].sort(
    (left, right) => right.id - left.id,
  );

  // Existing pizza categories, used in the add and edit form
  const pizzaCategories = getPizzaCategories(state.menu.pizzas);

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
  // Store the menu item currently being edited
  const [editingMenuItem, setEditingMenuItem] = useState(null);
  const [savingMenuItem, setSavingMenuItem] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  //   Reference to the Add Item popup
  const addItemDialogRef = useRef(null);
  const imageInputRef = useRef(null);

  useEffect(() => {
    if (!imageFile) return undefined;

    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  // Store the details of the new menu item
  const [newMenuItem, setNewMenuItem] = useState({
    name: "",
    itemType: "Pizza",
    category: "",
    price: "",
    description: "",
  });
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  // Update the new menu item form fields
  const handleMenuItemChange = (event) => {
    const { name, value } = event.target;

    if (name === "itemType") {
      setIsNewCategory(false);
      setNewCategoryName("");
      setNewMenuItem((previousItem) => ({
        ...previousItem,
        itemType: value,
        category: value === "Drink" ? "Drinks" : "",
      }));
      return;
    }

    setNewMenuItem((previousItem) => ({
      ...previousItem,
      [name]: value,
    }));
  };

  // Open the popup with the selected menu item's details
  const handleEditMenuItem = (item) => {
    setEditingMenuItem(item);
    setImageFile(null);
    setImagePreview(item.image ?? null);
    setIsNewCategory(false);
    setNewCategoryName("");

    setNewMenuItem({
      name: item.name,
      itemType: item.itemType,
      category: item.category,
      price:
        item.priceCents != null
          ? (item.priceCents / 100).toFixed(2)
          : item.price.replace("€", "").trim(),
      description: item.description,
    });

    setIsAddItemOpen(true);
  };

  // Close the popup and reset all form fields
  const handleCloseMenuItem = () => {
    setEditingMenuItem(null);
    setImageFile(null);
    setImagePreview(null);
    setIsNewCategory(false);
    setNewCategoryName("");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }

    setNewMenuItem({
      name: "",
      itemType: "Pizza",
      category: "",
      price: "",
      description: "",
    });

    setIsAddItemOpen(false);
  };

  // Validate and remember the selected image file
  const handleImageChange = (event) => {
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      setImageFile(null);
      setImagePreview(editingMenuItem?.image ?? null);
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Only JPEG, PNG and WebP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setImageFile(file);
  };

  // Add a new item or update an existing item
  const handleAddMenuItem = async (event) => {
    event.preventDefault();

    // Convert the entered price into cents
    const priceCents = Math.round(Number(newMenuItem.price) * 100);

    // Reuse an existing category if the typed name only differs by case
    const enteredCategory = newCategoryName.trim();
    const matchingCategory = pizzaCategories.find(
      (category) =>
        category.toLowerCase() === enteredCategory.toLowerCase() ||
        getCategoryLabel(category).toLowerCase() ===
          enteredCategory.toLowerCase(),
    );
    const category =
      newMenuItem.itemType === "Drink"
        ? "Drinks"
        : isNewCategory
          ? (matchingCategory ?? enteredCategory)
          : newMenuItem.category;

    // Validate the entered information
    if (
      !newMenuItem.name.trim() ||
      !newMenuItem.description.trim() ||
      !Number.isSafeInteger(priceCents) ||
      priceCents <= 0 ||
      (newMenuItem.itemType === "Pizza" &&
        (!category || category.toLowerCase() === "drinks"))
    ) {
      alert("Please enter valid menu item details.");
      return;
    }

    const payload = {
      name: newMenuItem.name.trim(),
      description: newMenuItem.description.trim(),
      priceCents,
      tag:
        newMenuItem.itemType === "Drink"
          ? "Drink"
          : editingMenuItem?.itemType === "Pizza"
            ? (editingMenuItem.tag ?? null)
            : null,
      category,
      itemType: newMenuItem.itemType,
      image: editingMenuItem?.image ?? null,
      canColor: editingMenuItem?.canColor ?? null,
      canAccent: editingMenuItem?.canAccent ?? null,
    };

    setSavingMenuItem(true);

    try {
      if (imageFile) {
        payload.image = await uploadMenuImage(imageFile);
      }

      const response = editingMenuItem
        ? await updateMenuItem(editingMenuItem.id, payload)
        : await createMenuItem(payload);

      if (response?.item) {
        state.menu.upsertItem(response.item);
      }

      handleCloseMenuItem();
    } catch (error) {
      alert(
        error instanceof Error ? error.message : "Unable to save menu item.",
      );
    } finally {
      setSavingMenuItem(false);
    }
  };

  // Delete the selected menu item
  const handleDeleteMenuItem = async (item) => {
    // Ask for confirmation before deleting
    const shouldDelete = window.confirm(
      `Are you sure you want to delete ${item.name}?`,
    );

    // Stop if the administrator cancels
    if (!shouldDelete) return;

    try {
      await deleteMenuItem(item.id);
      state.menu.removeItem(item.id);
    } catch (error) {
      alert(
        error instanceof Error ? error.message : "Unable to delete menu item.",
      );
    }
  };

  // Open or close the customer details popup
  useEffect(() => {
    const dialog = customerDialogRef.current;

    // Stop if the dialog does not exist
    if (!dialog) return;

    // Open the popup when a customer is selected
    if (selectedCustomer && !dialog.open) {
      dialog.showModal();
    }

    // Close the popup when no customer is selected
    else if (!selectedCustomer && dialog.open) {
      dialog.close();
    }
  }, [selectedCustomer, activeSection]);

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

  // Calculate today's orders and completed revenue
  const todayOrders = orders.filter((order) => isToday(order.createdAt));
  const todayRevenue = todayOrders
    .filter((order) => order.status === "completed")
    .reduce((total, order) => total + order.amount, 0);

  // Show only the newest orders in the overview
  const recentOrders = orders.slice(0, 5);

  // Calculate the average value of completed orders
  const averageOrderValue =
    completedCount > 0 ? totalRevenue / completedCount : 0;

  // Calculate the number of orders for each status
  const orderStatusBreakdown = Object.entries(statusLabels).map(
    ([status, label]) => {
      // Count orders matching the current status
      const count = orders.filter((order) => order.status === status).length;

      // Calculate the percentage of total orders
      const percentage = orders.length > 0 ? (count / orders.length) * 100 : 0;

      return { status, label, count, percentage };
    },
  );

  // Count cancelled orders
  const cancelledOrders = orders.filter(
    (order) => order.status === "cancelled",
  ).length;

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

  //   Track loading and errors for the full order details request
  const [orderDetailsLoading, setOrderDetailsLoading] = useState(false);
  const [orderDetailsError, setOrderDetailsError] = useState(null);

  //   Track whether the order items section is expanded
  const [itemsOpen, setItemsOpen] = useState(true);

  // Reference to the order details dialog
  const orderDialogRef = useRef(null);

  // Ignore stale detail responses after the dialog is closed or reopened
  const orderDetailsRequestRef = useRef(0);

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

  // Load the full order and its items, then show the details popup
  const handleViewOrder = async (order) => {
    const requestId = orderDetailsRequestRef.current + 1;
    orderDetailsRequestRef.current = requestId;

    setSelectedOrder(order);
    setNewStatus(order.status);
    setOrderUpdateError(null);
    setOrderDetailsError(null);
    setOrderDetailsLoading(true);
    setItemsOpen(true);

    try {
      const response = await fetchAdminOrder(order.id);

      // Ignore the response if the popup was closed or another order opened
      if (orderDetailsRequestRef.current !== requestId) return;

      if (response?.order) {
        setSelectedOrder(response.order);
        setNewStatus(response.order.status);
      }
    } catch (error) {
      if (orderDetailsRequestRef.current !== requestId) return;

      setOrderDetailsError(
        error instanceof Error
          ? error.message
          : "Unable to load order details.",
      );
    } finally {
      if (orderDetailsRequestRef.current === requestId) {
        setOrderDetailsLoading(false);
      }
    }
  };

  // Close the details popup and clear its request state
  const closeOrderDetails = () => {
    orderDetailsRequestRef.current += 1;
    setSelectedOrder(null);
    setOrderDetailsLoading(false);
    setOrderDetailsError(null);
    setItemsOpen(true);
  };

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

  // Full item list and item subtotal for the selected order
  const orderItems = selectedOrder?.items ?? [];
  const orderItemsTotal = orderItems.reduce(
    (total, item) => total + (item.lineTotal ?? 0),
    0,
  );

  // Delivery fee paid on the order, based on the saved order total
  const orderDeliveryFee =
    selectedOrder?.orderType === "delivery"
      ? Math.max(selectedOrder.amount - orderItemsTotal / 100, 0)
      : 0;

  // Update the status of the selected order through the API
  const handleUpdateStatus = async () => {
    if (!selectedOrder) return;

    setUpdatingOrder(true);
    setOrderUpdateError(null);

    try {
      const response = await updateOrderStatus(selectedOrder.id, newStatus);
      const updatedOrder = response?.order;

      if (updatedOrder) {
        setOrders((previousOrders) =>
          previousOrders.map((order) =>
            order.id === updatedOrder.id ? updatedOrder : order,
          ),
        );
      }

      closeOrderDetails();
    } catch (error) {
      setOrderUpdateError(
        error instanceof Error ? error.message : "Unable to update order.",
      );
    } finally {
      setUpdatingOrder(false);
    }
  };

  return (
    <div>
      {adminError && <AdminNotice $error>{adminError}</AdminNotice>}

      {/* Display Overview only when selected */}
      {activeSection === "admin-overview" && (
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
              <h2>{todayOrders.length}</h2>
            </StatsCard>

            {/* Today's Revenue card */}
            <StatsCard>
              <StatsIcon>
                <EuroIcon size={24} />
              </StatsIcon>

              <p>Today's Revenue</p>
              <h2>€{todayRevenue.toFixed(2)}</h2>
            </StatsCard>

            {/* Pending Orders card */}
            <StatsCard>
              <StatsIcon>
                <ClockIcon size={24} />
              </StatsIcon>

              <p>Pending Orders</p>
              <h2>{pendingCount}</h2>
            </StatsCard>

            {/* Total Users card */}
            <StatsCard>
              <StatsIcon>
                <CustomersIcon size={24} />
              </StatsIcon>

              <p>Total Users</p>
              <h2>{registeredCustomerCount}</h2>
            </StatsCard>
          </StatsGrid>

          {/* Current restaurant operational status */}
          <AllOrders>
            <h2>Restaurant Status</h2>

            <OrderDetailsGrid style={{ marginTop: "20px" }}>
              {/* Restaurant open or closed */}
              <div>
                <p>Restaurant</p>
                <strong
                  style={{
                    color: savedSettings.isRestaurantOpen ? "green" : "red",
                  }}
                >
                  {savedSettings.isRestaurantOpen ? "Open" : "Closed"}
                </strong>
              </div>

              {/* Online ordering status */}
              <div>
                <p>Online Orders</p>
                <strong
                  style={{
                    color: canAcceptOrders ? "green" : "red",
                  }}
                >
                  {canAcceptOrders
                    ? "Accepting Orders"
                    : "Not Accepting Orders"}
                </strong>
              </div>
            </OrderDetailsGrid>
          </AllOrders>

          {/* Recent Orders section */}
          <RecentOrders>
            <RecentOrdersHeader>
              <h2>Recent Orders</h2>

              {/* Open Manage Orders when clicked */}
              <ViewAllButton
                type="button"
                onClick={() => onNavigate?.("admin-orders")}
              >
                View All
              </ViewAllButton>
            </RecentOrdersHeader>

            {/* Recent Orders table */}
            <TableWrapper>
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
                  {recentOrders.map((order) => (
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

                  {recentOrders.length === 0 && (
                    <tr>
                      <td colSpan={3} style={{ textAlign: "center" }}>
                        No orders yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </OrdersTable>
            </TableWrapper>
          </RecentOrders>
        </div>
      )}

      {/* ==================== MANAGE ORDERS BUTTON ======================== */}

      {/* Display Manage Orders only when selected */}
      {activeSection === "admin-orders" && (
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
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </StatusFilter>
            </OrderFilters>
            {/* Customer orders table */}
            <TableWrapper>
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
                        <ActionLink
                          type="button"
                          onClick={() => handleViewOrder(order)}
                        >
                          View
                        </ActionLink>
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
            </TableWrapper>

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
            onClose={closeOrderDetails}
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
                    onClick={closeOrderDetails}
                  >
                    ×
                  </CloseDialogButton>
                </OrderDetailsHeader>

                {orderDetailsLoading && (
                  <p role="status" style={{ color: "var(--muted)" }}>
                    Loading order details...
                  </p>
                )}

                {orderDetailsError && (
                  <p role="alert" style={{ color: "#b42318" }}>
                    {orderDetailsError}
                  </p>
                )}

                {!orderDetailsLoading && !orderDetailsError && (
                  <>
                    {/* Customer order information */}
                    <OrderDetailsGrid>
                      {/* Customer name */}
                      <div>
                        <p>Customer Name</p>
                        <strong>{selectedOrder.customer}</strong>
                      </div>

                      {/* Order placement time */}
                      <div>
                        <p>Placed</p>
                        <strong>
                          {new Date(selectedOrder.createdAt).toLocaleString()}
                        </strong>
                      </div>

                      {/* Order identification number */}
                      <div>
                        <p>Order ID</p>
                        <strong>#{selectedOrder.id}</strong>
                      </div>

                      {/* Pickup or delivery */}
                      <div>
                        <p>Order Type</p>
                        <strong>
                          {selectedOrder.orderType === "pickup"
                            ? "Pickup"
                            : "Delivery"}
                        </strong>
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

                    {/* Customer contact information */}
                    <OrderInfoSection>
                      <OrderInfoLabel>Contact</OrderInfoLabel>
                      <strong>
                        {selectedOrder.phoneNumber || "No phone number"}
                      </strong>
                      <OrderItemMeta
                        style={{ display: "block", marginTop: "4px" }}
                      >
                        {selectedOrder.email || "No email address"}
                      </OrderItemMeta>
                    </OrderInfoSection>

                    {/* Delivery address */}
                    <OrderInfoSection>
                      <OrderInfoLabel>Address</OrderInfoLabel>
                      <strong>
                        {[
                          selectedOrder.address,
                          selectedOrder.city,
                          selectedOrder.postalCode,
                        ]
                          .filter(Boolean)
                          .join(", ") || "No address provided"}
                      </strong>
                    </OrderInfoSection>

                    {/* Customer comment */}
                    <OrderInfoSection>
                      <OrderInfoLabel>Customer Comment</OrderInfoLabel>
                      {selectedOrder.comment ? (
                        <OrderComment>{selectedOrder.comment}</OrderComment>
                      ) : (
                        <OrderItemMeta>No comment provided.</OrderItemMeta>
                      )}
                    </OrderInfoSection>

                    {/* Ordered items with a show/hide control */}
                    <OrderInfoSection>
                      <OrderItemsHeader>
                        <div>
                          <OrderInfoLabel>Items</OrderInfoLabel>
                          <strong>
                            {selectedOrder.itemCount}{" "}
                            {selectedOrder.itemCount === 1 ? "item" : "items"}
                          </strong>
                        </div>

                        <OrderItemsToggle
                          type="button"
                          onClick={() => setItemsOpen((open) => !open)}
                          aria-expanded={itemsOpen}
                          aria-controls="admin-order-items"
                        >
                          {itemsOpen ? "Hide items" : "Show items"}
                        </OrderItemsToggle>
                      </OrderItemsHeader>

                      {itemsOpen && (
                        <OrderItemsList id="admin-order-items">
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
                                €
                                {(Number(item.lineTotal ?? 0) / 100).toFixed(2)}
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

                      {/* Item subtotal and order total */}
                      <OrderTotals>
                        <OrderTotalRow>
                          <span>Items total</span>
                          <span>€{(orderItemsTotal / 100).toFixed(2)}</span>
                        </OrderTotalRow>

                        {orderDeliveryFee > 0 && (
                          <OrderTotalRow>
                            <span>Delivery fee</span>
                            <span>€{orderDeliveryFee.toFixed(2)}</span>
                          </OrderTotalRow>
                        )}

                        <OrderTotalRow>
                          <span>Order total</span>
                          <strong>€{selectedOrder.amount.toFixed(2)}</strong>
                        </OrderTotalRow>
                      </OrderTotals>
                    </OrderInfoSection>
                  </>
                )}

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

                {orderUpdateError && (
                  <p
                    role="alert"
                    style={{ marginTop: "12px", color: "#b42318" }}
                  >
                    {orderUpdateError}
                  </p>
                )}

                {/* Popup action buttons */}
                <OrderDialogActions>
                  {/* Close the popup without saving changes */}
                  <CancelOrderButton type="button" onClick={closeOrderDetails}>
                    Close
                  </CancelOrderButton>

                  {/* Save the new order status */}
                  <UpdateStatusButton
                    type="button"
                    onClick={handleUpdateStatus}
                    disabled={updatingOrder}
                  >
                    {updatingOrder ? "Updating..." : "Update Status"}
                  </UpdateStatusButton>
                </OrderDialogActions>
              </>
            )}
          </OrderDetailsDialog>
        </div>
      )}
      {/* ==================================MANAGE MENU================================  */}

      {/* Display Manage Menu only when selected */}
      {activeSection === "admin-menu" && (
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

              {/* Reset the form before opening the Add Item popup */}
              <UpdateStatusButton
                type="button"
                onClick={() => {
                  handleCloseMenuItem();
                  setIsAddItemOpen(true);
                }}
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
                onChange={(event) => setSelectedMenuType(event.target.value)}
              >
                <option value="all">All Types</option>
                <option value="Pizza">Pizzas</option>
                <option value="Drink">Drinks</option>
              </StatusFilter>
            </OrderFilters>

            <TableWrapper>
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
                        <ActionLink
                          type="button"
                          onClick={() => handleEditMenuItem(item)}
                        >
                          Edit
                        </ActionLink>

                        {/* Delete the selected menu item */}
                        <DeleteActionLink
                          type="button"
                          onClick={() => handleDeleteMenuItem(item)}
                          style={{ marginLeft: "16px" }}
                        >
                          Delete
                        </DeleteActionLink>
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
            </TableWrapper>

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
            onClose={handleCloseMenuItem}
            aria-labelledby="add-item-title"
          >
            {/* Popup header */}
            <OrderDetailsHeader>
              <h2 id="add-item-title">
                {editingMenuItem ? "Edit Menu Item" : "Add Menu Item"}
              </h2>

              <CloseDialogButton
                type="button"
                aria-label="Close add item popup"
                onClick={handleCloseMenuItem}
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
                      : isNewCategory
                        ? NEW_CATEGORY_VALUE
                        : newMenuItem.category
                  }
                  onChange={(event) => {
                    if (event.target.value === NEW_CATEGORY_VALUE) {
                      setIsNewCategory(true);
                      setNewCategoryName("");
                      return;
                    }

                    setIsNewCategory(false);
                    setNewCategoryName("");
                    handleMenuItemChange(event);
                  }}
                  disabled={newMenuItem.itemType === "Drink"}
                  required
                  style={{ width: "100%", marginTop: "8px" }}
                >
                  {newMenuItem.itemType === "Pizza" ? (
                    <>
                      <option value="">Select category</option>
                      {pizzaCategories.map((category) => (
                        <option key={category} value={category}>
                          {getCategoryLabel(category)}
                        </option>
                      ))}
                      <option value={NEW_CATEGORY_VALUE}>+ New category</option>
                    </>
                  ) : (
                    <option value="Drinks">Drinks</option>
                  )}
                </StatusFilter>

                {/* Allow the administrator to name a new pizza category */}
                {newMenuItem.itemType === "Pizza" && isNewCategory && (
                  <div style={{ marginTop: "10px" }}>
                    <label htmlFor="menu-item-new-category">
                      New category name
                    </label>

                    <OrderSearch
                      id="menu-item-new-category"
                      type="text"
                      value={newCategoryName}
                      onChange={(event) =>
                        setNewCategoryName(event.target.value)
                      }
                      placeholder="e.g. Spicy"
                      maxLength={50}
                      required
                      style={{ width: "100%", marginTop: "8px" }}
                    />
                  </div>
                )}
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

              {/* Image upload */}
              <div style={{ marginTop: "16px" }}>
                <label htmlFor="menu-item-image">
                  Image (JPEG, PNG or WebP, max 5 MB)
                </label>

                <input
                  ref={imageInputRef}
                  id="menu-item-image"
                  name="image"
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  disabled={savingMenuItem}
                  style={{ display: "block", width: "100%", marginTop: "8px" }}
                />

                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Menu item preview"
                    style={{
                      width: "100%",
                      maxWidth: "220px",
                      marginTop: "12px",
                      borderRadius: "10px",
                      objectFit: "cover",
                    }}
                  />
                )}
              </div>

              {/* Add menu item action buttons */}
              <OrderDialogActions>
                <CancelOrderButton type="button" onClick={handleCloseMenuItem}>
                  Cancel
                </CancelOrderButton>

                <UpdateStatusButton type="submit" disabled={savingMenuItem}>
                  {savingMenuItem
                    ? "Saving..."
                    : editingMenuItem
                      ? "Save Changes"
                      : "Add Item"}
                </UpdateStatusButton>
              </OrderDialogActions>
            </form>
          </OrderDetailsDialog>
        </div>
      )}
      {/* ===================================== MANAGE CUSTOMERS ================================ */}

      {/* Display Manage Customers only when selected */}
      {activeSection === "admin-customers" && (
        <div>
          <h2>Manage Customers</h2>
          <p>View and manage registered customers</p>

          {/* Customer statistics cards */}
          <StatsGrid $columns={2}>
            <StatsCard>
              <StatsIcon>
                <CustomersIcon size={24} />
              </StatsIcon>
              <p>Total Users</p>
              <h2>{registeredCustomerCount}</h2>
            </StatsCard>

            <StatsCard>
              <StatsIcon>
                <CustomersIcon size={24} />
              </StatsIcon>
              <p>Customer Cities</p>
              <h2>{registeredCityCount}</h2>
            </StatsCard>
          </StatsGrid>
          {/* All registered customers */}
          <AllOrders>
            <h2>All Customers</h2>

            {/* Customer search */}
            <OrderFilters>
              <OrderSearch
                type="search"
                placeholder="Search customers..."
                aria-label="Search customers"
                value={customerSearchQuery}
                onChange={(event) => setCustomerSearchQuery(event.target.value)}
              />
            </OrderFilters>

            {/* Customer table */}
            <TableWrapper>
              <OrdersTable>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Phone Number</th>
                    <th>City</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {/* Display registered customers */}
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>#{customer.id}</td>
                      <td>
                        {customer.firstName} {customer.lastName}
                      </td>
                      <td>{customer.phoneNumber || "—"}</td>
                      <td>{customer.city || "—"}</td>
                      <td>
                        <ActionLink
                          type="button"
                          onClick={() => setSelectedCustomer(customer)}
                        >
                          View
                        </ActionLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </OrdersTable>
            </TableWrapper>

            {/* Display the number of matching customers */}
            <p style={{ marginTop: "16px", color: "var(--muted)" }}>
              Showing {filteredCustomers.length} of {customers.length} customers
            </p>
          </AllOrders>

          {/* Customer details popup */}
          <OrderDetailsDialog
            ref={customerDialogRef}
            onClose={() => setSelectedCustomer(null)}
          >
            {selectedCustomer && (
              <>
                {/* Popup heading */}
                <OrderDetailsHeader>
                  <h2>Customer Details #{selectedCustomer.id}</h2>

                  <CloseDialogButton
                    type="button"
                    aria-label="Close customer details"
                    onClick={() => setSelectedCustomer(null)}
                  >
                    ×
                  </CloseDialogButton>
                </OrderDetailsHeader>

                {/* Customer personal information */}
                <OrderDetailsGrid>
                  <div>
                    <p>Full Name</p>
                    <strong>
                      {selectedCustomer.firstName} {selectedCustomer.lastName}
                    </strong>
                  </div>

                  <div>
                    <p>Phone Number</p>
                    <strong>{selectedCustomer.phoneNumber || "—"}</strong>
                  </div>

                  <div>
                    <p>Email Address</p>
                    <strong>{selectedCustomer.email || "—"}</strong>
                  </div>

                  <div>
                    <p>Street Address</p>
                    <strong>{selectedCustomer.address || "—"}</strong>
                  </div>

                  <div>
                    <p>City</p>
                    <strong>{selectedCustomer.city || "—"}</strong>
                  </div>

                  <div>
                    <p>Postal Code</p>
                    <strong>{selectedCustomer.postalCode || "—"}</strong>
                  </div>
                </OrderDetailsGrid>

                {/* Close popup button */}
                <OrderDialogActions>
                  <CancelOrderButton
                    type="button"
                    onClick={() => setSelectedCustomer(null)}
                  >
                    Close
                  </CancelOrderButton>
                </OrderDialogActions>
              </>
            )}
          </OrderDetailsDialog>
        </div>
      )}
      {/* Display Sales Reports only when selected */}
      {activeSection === "admin-sales" && (
        <div>
          <h2>Sales Reports</h2>
          <p>Monitor sales and restaurant revenue</p>
          {/* Sales statistics cards */}
          <StatsGrid $columns={4}>
            {/* Total revenue */}
            <StatsCard>
              <StatsIcon>
                <EuroIcon size={24} />
              </StatsIcon>
              <p>Total Revenue</p>
              <h2>€{totalRevenue.toFixed(2)}</h2>
            </StatsCard>

            {/* Completed orders */}
            <StatsCard>
              <StatsIcon>
                <BagIcon size={24} />
              </StatsIcon>
              <p>Completed Orders</p>
              <h2>{completedCount}</h2>
            </StatsCard>

            {/* Average order value */}
            <StatsCard>
              <StatsIcon>
                <SalesIcon size={24} />
              </StatsIcon>
              <p>Average Order Value</p>
              <h2>€{averageOrderValue.toFixed(2)}</h2>
            </StatsCard>

            {/* Cancelled orders */}
            <StatsCard>
              <StatsIcon>
                <BagIcon size={24} />
              </StatsIcon>
              <p>Cancelled Orders</p>
              <h2>{cancelledOrders}</h2>
            </StatsCard>
          </StatsGrid>

          {/* Order status breakdown chart */}
          <AllOrders>
            <h2>Order Status Breakdown</h2>
            <p>Distribution of all orders by status</p>

            {/* Display each order status */}
            {orderStatusBreakdown.map((item) => (
              <div key={item.status} style={{ marginTop: "20px" }}>
                {/* Status name, count and percentage */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <span>{item.label}</span>
                  <strong>
                    {item.count} ({Math.round(item.percentage)}%)
                  </strong>
                </div>

                {/* Background of the progress bar */}
                <div
                  style={{
                    background: "var(--blush)",
                    borderRadius: "10px",
                    height: "12px",
                  }}
                >
                  {/* Dynamic progress bar */}
                  <div
                    style={{
                      width: `${item.percentage}%`,
                      background: "var(--accent)",
                      height: "100%",
                      borderRadius: "10px",
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Total number of orders */}
            <p style={{ marginTop: "24px" }}>
              Total Orders: <strong>{orders.length}</strong>
            </p>
          </AllOrders>
          <p style={{ marginTop: "16px", color: "var(--muted)" }}>
            Sales statistics are based on orders stored in the database.
          </p>
        </div>
      )}
      {/* Display Settings only when selected */}
      {activeSection === "admin-settings" && (
        <div>
          <h2>Settings</h2>
          <p>Manage restaurant information and opening hours</p>

          {/* Restaurant information */}
          <AllOrders>
            <h2>Restaurant Information</h2>

            <OrderDetailsGrid style={{ marginTop: "24px" }}>
              {/* Restaurant name */}
              <div>
                <label htmlFor="restaurantName">Restaurant Name</label>
                <OrderSearch
                  id="restaurantName"
                  name="restaurantName"
                  type="text"
                  value={restaurantSettings.restaurantName}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>

              {/* Restaurant phone number */}
              <div>
                <label htmlFor="restaurantPhone">Phone Number</label>
                <OrderSearch
                  id="restaurantPhone"
                  name="phoneNumber"
                  type="tel"
                  placeholder="Enter phone number"
                  value={restaurantSettings.phoneNumber}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>

              {/* Restaurant email */}
              <div>
                <label htmlFor="restaurantEmail">Email Address</label>
                <OrderSearch
                  id="restaurantEmail"
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  value={restaurantSettings.email}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>

              {/* Restaurant address */}
              <div>
                <label htmlFor="restaurantAddress">Address</label>
                <OrderSearch
                  id="restaurantAddress"
                  name="address"
                  type="text"
                  value={restaurantSettings.address}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>
            </OrderDetailsGrid>
          </AllOrders>

          {/* Restaurant opening hours */}
          <AllOrders>
            <h2>Opening Hours</h2>

            <OrderDetailsGrid style={{ marginTop: "24px" }}>
              {/* Monday to Thursday opening time */}
              <div>
                <label htmlFor="weekdayOpening">
                  Monday – Thursday Opening
                </label>
                <OrderSearch
                  id="weekdayOpening"
                  name="weekdayOpening"
                  type="time"
                  value={restaurantSettings.weekdayOpening}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>

              {/* Monday to Thursday closing time */}
              <div>
                <label htmlFor="weekdayClosing">
                  Monday – Thursday Closing
                </label>
                <OrderSearch
                  id="weekdayClosing"
                  name="weekdayClosing"
                  type="time"
                  value={restaurantSettings.weekdayClosing}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>

              {/* Friday to Sunday opening time */}
              <div>
                <label htmlFor="weekendOpening">Friday – Sunday Opening</label>
                <OrderSearch
                  id="weekendOpening"
                  name="weekendOpening"
                  type="time"
                  value={restaurantSettings.weekendOpening}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>

              {/* Friday to Sunday closing time */}
              <div>
                <label htmlFor="weekendClosing">Friday – Sunday Closing</label>
                <OrderSearch
                  id="weekendClosing"
                  name="weekendClosing"
                  type="time"
                  value={restaurantSettings.weekendClosing}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>
            </OrderDetailsGrid>
          </AllOrders>

          {/* Restaurant order settings */}
          <AllOrders>
            <h2>Order Settings</h2>

            <div style={{ marginTop: "24px" }}>
              {/* Restaurant status */}
              <label>
                <SettingsCheckbox
                  type="checkbox"
                  name="isRestaurantOpen"
                  checked={restaurantSettings.isRestaurantOpen}
                  onChange={handleSettingsChange}
                />{" "}
                Restaurant Open
              </label>
              <p>Temporarily open or close the restaurant.</p>
            </div>

            {/* Online orders */}
            <div style={{ marginTop: "20px" }}>
              <label>
                <SettingsCheckbox
                  type="checkbox"
                  name="acceptOnlineOrders"
                  checked={restaurantSettings.acceptOnlineOrders}
                  onChange={handleSettingsChange}
                />{" "}
                Accept Online Orders
              </label>
              <p>Allow customers to place online orders.</p>
            </div>

            {/* Pickup service */}
            <div style={{ marginTop: "20px" }}>
              <label>
                <SettingsCheckbox
                  type="checkbox"
                  name="pickupAvailable"
                  checked={restaurantSettings.pickupAvailable}
                  onChange={handleSettingsChange}
                />{" "}
                Pickup Available
              </label>
              <p>Allow customers to collect their orders.</p>
            </div>

            {/* Delivery service */}
            <div style={{ marginTop: "20px" }}>
              <label>
                <SettingsCheckbox
                  type="checkbox"
                  name="deliveryAvailable"
                  checked={restaurantSettings.deliveryAvailable}
                  onChange={handleSettingsChange}
                />{" "}
                Delivery Available
              </label>
              <p>Allow customers to order for delivery.</p>
            </div>

            {/* Estimated preparation time */}
            <div style={{ marginTop: "24px" }}>
              <label htmlFor="preparationTime">
                Estimated Preparation Time (minutes)
              </label>
              <OrderSearch
                id="preparationTime"
                name="preparationTime"
                type="number"
                min="1"
                value={restaurantSettings.preparationTime}
                onChange={handleSettingsChange}
                style={{ width: "100%" }}
              />
            </div>
          </AllOrders>

          {/* Restaurant delivery settings */}
          <AllOrders>
            <h2>Delivery Settings</h2>

            <OrderDetailsGrid style={{ marginTop: "24px" }}>
              {/* Delivery fee */}
              <div>
                <label htmlFor="deliveryFee">Delivery Fee (€)</label>
                <OrderSearch
                  id="deliveryFee"
                  name="deliveryFee"
                  type="number"
                  min="0"
                  step="0.01"
                  value={restaurantSettings.deliveryFee}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>

              {/* Minimum delivery order amount */}
              <div>
                <label htmlFor="minimumOrder">Minimum Order (€)</label>
                <OrderSearch
                  id="minimumOrder"
                  name="minimumOrder"
                  type="number"
                  min="0"
                  step="0.01"
                  value={restaurantSettings.minimumOrder}
                  onChange={handleSettingsChange}
                  style={{ width: "100%" }}
                />
              </div>
            </OrderDetailsGrid>

            <p style={{ marginTop: "16px", color: "var(--muted)" }}>
              These settings apply to delivery orders.
            </p>
          </AllOrders>

          {/* Settings action buttons */}
          <OrderDialogActions>
            <CancelOrderButton type="button" onClick={handleCancelSettings}>
              Cancel
            </CancelOrderButton>

            <UpdateStatusButton type="button" onClick={handleSaveSettings}>
              Save Changes
            </UpdateStatusButton>
          </OrderDialogActions>
        </div>
      )}
    </div>
  );
});
