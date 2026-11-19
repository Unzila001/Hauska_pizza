import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@hauska/Layout";
import { Login } from "@hauska/auth/Login";
import { Register } from "@hauska/auth/Register";
import { GuestOnly, RequireAuth } from "@hauska/auth/AuthGuard";
import { Home } from "./pages/Home";
import { Profile } from "./pages/Profile";
import { Menu } from "./pages/Menu";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestOnly />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route element={<RequireAuth />}>
          <Route element={<Layout />}>
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
