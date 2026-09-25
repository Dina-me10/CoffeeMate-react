import React, { useState } from "react";
import { Button, Drawer, IconButton, Stack } from "@mui/material";
import { NavLink, useHistory } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LanguageIcon from "@mui/icons-material/Language";
import Logout from "@mui/icons-material/Logout";
import { useGlobals } from "../../hooks/useGlobals";
import { navCopy } from "../../../lib/data/navCopy";

const NavLinkAny = NavLink as unknown as React.ComponentType<any>;

interface MobileMenuProps {
  handleLogoutRequest: () => void;
}

export default function MobileMenu(props: MobileMenuProps) {
  const { handleLogoutRequest } = props;
  const { authMember, lang, setLang } = useGlobals();
  const t = navCopy[lang];
  const history = useHistory();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <IconButton className="burger-btn" aria-label="menu" onClick={() => setOpen(true)}>
        <MenuIcon />
      </IconButton>

      <Drawer anchor="right" open={open} onClose={closeMenu} classes={{ paper: "mobile-drawer" }}>
        <Stack className="mobile-drawer-head" direction="row">
          <img className="mobile-drawer-logo" src="/icons/logo.svg" alt="CoffeeMate" />
          <IconButton className="mobile-drawer-close" aria-label="close" onClick={closeMenu}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <Stack className="mobile-drawer-links">
          <NavLinkAny to="/" exact activeClassName="active-link" onClick={closeMenu}>
            {t.home}
          </NavLinkAny>
          <NavLinkAny to="/products" activeClassName="active-link" onClick={closeMenu}>
            {t.products}
          </NavLinkAny>
          {authMember ? (
            <NavLinkAny to="/orders" activeClassName="active-link" onClick={closeMenu}>
              {t.orders}
            </NavLinkAny>
          ) : null}
          {authMember ? (
            <NavLinkAny to="/member-page" activeClassName="active-link" onClick={closeMenu}>
              {t.myPage}
            </NavLinkAny>
          ) : null}
          <NavLinkAny to="/help" activeClassName="active-link" onClick={closeMenu}>
            {t.help}
          </NavLinkAny>
        </Stack>

        <Stack className="mobile-drawer-bottom">
          <button className="lang-toggle" onClick={() => setLang(lang === "en" ? "ko" : "en")}>
            <LanguageIcon fontSize="small" />
            {lang === "en" ? "EN" : "한국어"}
          </button>

          {!authMember ? (
            <Button
              variant="contained"
              className="mobile-drawer-login"
              onClick={() => {
                closeMenu();
                history.push("/auth/login");
              }}
            >
              {t.login}
            </Button>
          ) : (
            <Button
              variant="outlined"
              className="mobile-drawer-logout"
              startIcon={<Logout fontSize="small" />}
              onClick={() => {
                closeMenu();
                handleLogoutRequest();
              }}
            >
              Logout
            </Button>
          )}
        </Stack>
      </Drawer>
    </>
  );
}
