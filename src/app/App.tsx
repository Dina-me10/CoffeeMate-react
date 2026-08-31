import React, { useState } from "react";
import { Route, Switch, useLocation } from "react-router-dom";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage";
import UserPage from "./screens/userPage";
import AuthPage from "./screens/authPage";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";
import HelpPage from "./screens/helpPage";
import { Messages } from "../lib/config";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../lib/sweetAlert";
import MemberService from "./services/MemberService";
import { useGlobals } from "./hooks/useGlobals";

/** react-router-dom v5 + React18 type mismatch cast **/
const RouterSwitch = Switch as unknown as React.ComponentType<any>;
const RouterRoute = Route as unknown as React.ComponentType<any>;

function App() {
  const location = useLocation();
  const { setAuthMember } = useGlobals();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  /** HANDLERS **/
  const handleLogoutClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleCloseLogout = () => setAnchorEl(null);
  const handleLogoutRequest = async () => {
    try {
      const member = new MemberService();
      await member.logout();
      await sweetTopSuccessAlert("See you soon!", 700);
      setAuthMember(null);
      handleCloseLogout();
    } catch (err) {
      console.log(err);
      sweetErrorHandling(Messages.error1);
    }
  };

  const isAuthRoute = location.pathname.startsWith("/auth");

  return (
    <>
      {!isAuthRoute ? (
        location.pathname === "/" ? (
          <HomeNavbar
            anchorEl={anchorEl}
            handleLogoutClick={handleLogoutClick}
            handleCloseLogout={handleCloseLogout}
            handleLogoutRequest={handleLogoutRequest}
          />
        ) : (
          <OtherNavbar
            anchorEl={anchorEl}
            handleLogoutClick={handleLogoutClick}
            handleCloseLogout={handleCloseLogout}
            handleLogoutRequest={handleLogoutRequest}
          />
        )
      ) : null}

      <RouterSwitch>
        <RouterRoute path="/auth/:mode?">
          <AuthPage />
        </RouterRoute>
        <RouterRoute path="/products">
          <ProductsPage />
        </RouterRoute>
        <RouterRoute path="/orders">
          <OrdersPage />
        </RouterRoute>
        <RouterRoute path="/member-page">
          <UserPage />
        </RouterRoute>
        <RouterRoute path="/help">
          <HelpPage />
        </RouterRoute>
        <RouterRoute path="/">
          <HomePage />
        </RouterRoute>
      </RouterSwitch>

      {!isAuthRoute ? <Footer /> : null}
    </>
  );
}

export default App;