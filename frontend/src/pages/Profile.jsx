import { useState } from "react";
import styled from "styled-components";
import { Container } from "@hauska/Skeleton";
import {
  UserIcon,
  BagIcon,
  HeartIcon,
  LockIcon,
  LogoutIcon,
} from "@hauska/icons";
import { state } from "@hauska/state";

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
  grid-template-columns: 260px 1fr;
  gap: 30px;
  margin-top: 30px;
  margin-bottom: 50px;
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

// Styles the content section subtitle
const ContentSubtitle = styled.p`
  margin-top: 8px;
  margin-bottom: 24px;
  color: #595959;
  font-size: 15px;
`;

// COntainer for personal information
const ProfileForm = styled.form`
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin-top: 24px;

  /* Arrange form fields vertically */
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

// Style the form submission button
const SaveButton = styled.button`
  background: var(--accent);
  color: var(--ink);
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

  &:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 3px;
  }
`;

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

export function Profile() {
  // Track which dashboard section is selected
  const [activeSection, setActiveSection] = useState("profile");

  // Validate the values entered in the form
  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    // Read the values entered in the form
    const formData = new FormData(e.currentTarget);

    const newPassword = formData.get("newPassword");
    const confirmPassword = formData.get("confirmPassword");

    // Check whether both new passwords match
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    // Actual password update required API integration
    alert("Passwords match.");
  };

  return (
    <ProfileContainer>
      <h1>My Hauska</h1>
      <ContentSubtitle>
        Manage your profile, orders and favourites.
      </ContentSubtitle>
      <DashboardLayout>
        {/* Left sidebar */}
        <Sidebar>
          <h2>Dashboard</h2>

          {/* Customer dashboard navigation */}
          <NavButton
            type="button"
            $active={activeSection === "profile"}
            onClick={() => setActiveSection("profile")}
          >
            <UserIcon size={20} />
            My Profile
          </NavButton>

          <NavButton
            type="button"
            $active={activeSection === "orders"}
            onClick={() => setActiveSection("orders")}
          >
            <BagIcon size={20} />
            My Orders
          </NavButton>

          <NavButton
            type="button"
            $active={activeSection === "favourites"}
            onClick={() => setActiveSection("favourites")}
          >
            <HeartIcon size={20} />
            Favourites
          </NavButton>

          <NavButton
            type="button"
            $active={activeSection === "password"}
            onClick={() => setActiveSection("password")}
          >
            <LockIcon size={20} />
            Change Password
          </NavButton>

          <NavButton type="button" onClick={() => state.auth.logout()}>
            <LogoutIcon size={20} />
            Logout
          </NavButton>
        </Sidebar>

        {/* Right content area */}
        <div>
          {/* Display personal Information */}
          {activeSection === "profile" && (
            <>
              <h2>Personal Information</h2>
              <ContentSubtitle>Manage your account details.</ContentSubtitle>

              {/* Personal information form */}
              <ProfileForm onSubmit={(e) => e.preventDefault()}>
                {/* Full name input field */}
                <label htmlFor="fullName">Full Name</label>

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />

                {/* Email adress input field */}
                <label htmlFor="email">Email Address</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />

                {/* Phone number input field */}
                <label htmlFor="phone">Phone Number</label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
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
                  required
                />

                {/* Button to submit personal information */}
                <SaveButton type="submit">Save Changes</SaveButton>
              </ProfileForm>
            </>
          )}

          {/* Display customer orders */}
          {activeSection === "orders" && (
            <>
              <h2>My Orders</h2>
              <ContentSubtitle>
                View and track your pizza orders.
              </ContentSubtitle>

              {/* Display when the customer has no orders */}
              <EmptyState>
                <BagIcon size={48} />

                <h3>No order yet</h3>

                <ContentSubtitle>
                  You haven't placed any order yet.
                </ContentSubtitle>
              </EmptyState>
            </>
          )}

          {/* Display customer favourites */}
          {activeSection === "favourites" && (
            <>
              <h2>My favourites</h2>
              <ContentSubtitle>
                All your favourite pizzas in one place.
              </ContentSubtitle>

              {/* Display when there are no saved favourite */}
              <EmptyState>
                <HeartIcon size={48} />

                <h3>No favourites yet</h3>
                <ContentSubtitle>
                  You haven't added any favourite pizzas yet.
                </ContentSubtitle>
              </EmptyState>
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
                  required
                />

                {/* Submit the change password form */}
                <SaveButton type="submit">Update Password</SaveButton>
              </ProfileForm>
            </>
          )}
        </div>
      </DashboardLayout>
    </ProfileContainer>
  );
}
