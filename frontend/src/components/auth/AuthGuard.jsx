import { observer } from "mobx-react-lite";
import { Navigate, Outlet } from "react-router-dom";
import { state } from "@hauska/state";

export const GuestOnly = observer(function GuestOnly() {
  if (state.auth.isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  return <Outlet />;
});

export const RequireAuth = observer(function RequireAuth() {
  if (!state.auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
});
