import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@hauska/Layout";
import { Login } from "@hauska/auth/Login";
import { Register } from "@hauska/auth/Register";
import { GuestOnly, RequireAdmin, RequireAuth } from "@hauska/auth/AuthGuard";
import { Home } from "./pages/Home";
import { Profile } from "./pages/Profile";
import { Admin } from "./pages/Admin";
import { Menu } from "./pages/Menu";
import { CartPage } from "@hauska/cart/CartPage";
import { CheckoutPage } from "@hauska/cart/CheckoutPage";
import { EnjoyPage } from "@hauska/cart/EnjoyPage";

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
          <Route element={<Layout />}>
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>

        <Route element={<RequireAdmin />}>
          <Route element={<Layout />}>
            <Route path="admin" element={<Admin />} />

            {/* Temporary admin preview for local development */}
            {import.meta.env.DEV && (
              <Route path="admin-preview" element={<Admin />} />
            )}
          </Route>
        </Route>

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="enjoy" element={<EnjoyPage />} />

          {/* Temporary dashboard preview for local development */}
          {import.meta.env.DEV && (
            <Route path="profile-preview" element={<Profile />} />
          )}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
