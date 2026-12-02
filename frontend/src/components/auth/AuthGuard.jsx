import { observer } from "mobx-react-lite";
import { Navigate, Outlet } from "react-router-dom";
import { state } from "@hauska/state";

// If user doesn't have an account
export const GuestOnly = observer(function GuestOnly() {
  if (state.auth.isAuthenticated) {
    return <Navigate to="/profile" replace />;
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
