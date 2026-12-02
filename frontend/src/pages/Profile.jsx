import { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { Container } from "@hauska/Skeleton";
import {
  UserIcon,
  BagIcon,
  HeartIcon,
  LockIcon,
  LogoutIcon,
  OverviewIcon,
} from "@hauska/icons";
import { state } from "@hauska/state";
import { observer } from "mobx-react-lite";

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

export const Profile = observer(function Profile() {
  // Track which dashboard section is selected
  const [activeSection, setActiveSection] = useState("profile");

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

          {/* Admin-only dashboard link */}
          {state.auth.isAdmin && (
            <NavButton as={Link} to="/admin">
              <OverviewIcon size={20} />
              Admin Dashboard
            </NavButton>
          )}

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
});
