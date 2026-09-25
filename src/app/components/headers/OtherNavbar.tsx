import React from "react";
import { Box, Button, Container, ListItemIcon, Menu, MenuItem, Stack } from "@mui/material";
import { NavLink, useHistory } from "react-router-dom";
import Logout from "@mui/icons-material/Logout";
import LanguageIcon from "@mui/icons-material/Language";
import Basket from "./Basket";
import MobileMenu from "./MobileMenu";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { navCopy } from "../../../lib/data/navCopy";

const NavLinkAny = NavLink as unknown as React.ComponentType<any>;

interface OtherNavbarProps {
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

export default function OtherNavbar(props: OtherNavbarProps) {
  const { handleLogoutClick, anchorEl, handleCloseLogout, handleLogoutRequest } = props;
  const { authMember, lang, setLang } = useGlobals();
  const t = navCopy[lang];
  const history = useHistory();

  return (
    <div className="other-navbar">
      <div className="hero-image-small">
        <Container className="top-nav-container">
          <Box>
            <NavLinkAny to="/">
              <img className="brand-logo" src="/icons/logo.svg" alt="CoffeeMate" />
            </NavLinkAny>
          </Box>
          <Stack className="links" direction="row">
            <Box className="hover-line nav-desktop">
              <NavLinkAny to="/" exact activeClassName="active-link">
                {t.home}
              </NavLinkAny>
            </Box>
            <Box className="hover-line nav-desktop">
              <NavLinkAny to="/products" activeClassName="active-link">
                {t.products}
              </NavLinkAny>
            </Box>
            {authMember ? (
              <Box className="hover-line nav-desktop">
                <NavLinkAny to="/orders" activeClassName="active-link">
                  {t.orders}
                </NavLinkAny>
              </Box>
            ) : null}
            {authMember ? (
              <Box className="hover-line nav-desktop">
                <NavLinkAny to="/member-page" activeClassName="active-link">
                  {t.myPage}
                </NavLinkAny>
              </Box>
            ) : null}
            <Box className="hover-line nav-desktop">
              <NavLinkAny to="/help" activeClassName="active-link">
                {t.help}
              </NavLinkAny>
            </Box>

            <Basket />

            <button className="lang-toggle nav-desktop" onClick={() => setLang(lang === "en" ? "ko" : "en")}>
              <LanguageIcon fontSize="small" />
              {lang === "en" ? "EN" : "한국어"}
            </button>

            {!authMember ? (
              <Box className="nav-desktop">
                <Button variant="contained" className="login-button" onClick={() => history.push("/auth/login")}>
                  {t.login}
                </Button>
              </Box>
            ) : (
              <img
                className="user-avatar"
                src={authMember?.memberImage ? `${serverApi}/${authMember.memberImage}` : "/icons/default-user.svg"}
                alt="account"
                onClick={handleLogoutClick}
              />
            )}

            {/* MOBILE: hamburger + drawer */}
            <MobileMenu handleLogoutRequest={handleLogoutRequest} />

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleCloseLogout}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <MenuItem onClick={handleLogoutRequest}>
                <ListItemIcon>
                  <Logout fontSize="small" style={{ color: "#c89b4a" }} />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Stack>
        </Container>
      </div>
    </div>
  );
}
