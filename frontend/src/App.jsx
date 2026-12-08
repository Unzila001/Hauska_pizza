import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@hauska/Layout";
import { Login } from "@hauska/auth/Login";
import { Register } from "@hauska/auth/Register";
import { GuestOnly, RequireAuth } from "@hauska/auth/AuthGuard";
import { Home } from "./pages/Home";

const Profile = lazy(() =>
  import("./pages/Profile").then((module) => ({ default: module.Profile })),
);
const Menu = lazy(() =>
  import("./pages/Menu").then((module) => ({ default: module.Menu })),
);
const CartPage = lazy(() =>
  import("@hauska/cart/CartPage").then((module) => ({
    default: module.CartPage,
  })),
);
const CheckoutPage = lazy(() =>
  import("@hauska/cart/CheckoutPage").then((module) => ({
    default: module.CheckoutPage,
  })),
);
const EnjoyPage = lazy(() =>
  import("@hauska/cart/EnjoyPage").then((module) => ({
    default: module.EnjoyPage,
  })),
);

function PageLoading() {
  return <div style={{ minHeight: "100vh" }} aria-label="Loading page" />;
}

function SuspensePage({ children }) {
  return <Suspense fallback={<PageLoading />}>{children}</Suspense>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* These pages are only for guest who are not logged in */}
        <Route element={<GuestOnly />}>
          {/* Show loggin page */}
          <Route path="login" element={<Login />} />
          {/* Show registration page */}
          <Route path="register" element={<Register />} />
        </Route>

        <Route element={<RequireAuth />}>
          <Route
            path="profile"
            element={
              <SuspensePage>
                <Profile />
              </SuspensePage>
            }
          />
        </Route>

        {/* Temporary dashboard preview for local development */}
        {import.meta.env.DEV && (
          <Route
            path="profile-preview"
            element={
              <SuspensePage>
                <Profile />
              </SuspensePage>
            }
          />
        )}

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="menu"
            element={
              <SuspensePage>
                <Menu />
              </SuspensePage>
            }
          />
          <Route
            path="cart"
            element={
              <SuspensePage>
                <CartPage />
              </SuspensePage>
            }
          />
          <Route
            path="checkout"
            element={
              <SuspensePage>
                <CheckoutPage />
              </SuspensePage>
            }
          />
          <Route
            path="enjoy"
            element={
              <SuspensePage>
                <EnjoyPage />
              </SuspensePage>
            }
          />
        </Route>

        {/* The admin dashboard now lives inside the profile page */}
        <Route path="admin" element={<Navigate to="/profile" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
