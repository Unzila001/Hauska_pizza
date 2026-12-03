import { observer } from "mobx-react-lite";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { state } from "@hauska/state";

// If user doesn't have an account
export const GuestOnly = observer(function GuestOnly() {
  const { state: navigationState } = useLocation();

  if (state.auth.isAuthenticated) {
    const destination =
      navigationState?.returnTo === "/checkout" ? "/checkout" : "/profile";
    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
});

// Validate that user has an account
export const RequireAuth = observer(function RequireAuth() {
  if (!state.auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
});

// Only allow accounts listed in ADMIN_EMAILS
export const RequireAdmin = observer(function RequireAdmin() {
  if (!state.auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!state.auth.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
});
