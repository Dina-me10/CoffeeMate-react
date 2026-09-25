import React, { useEffect, useRef, useState } from "react";
import { Box, Button, Container, ListItemIcon, Menu, MenuItem, Stack } from "@mui/material";
import { NavLink, useHistory } from "react-router-dom";
import Logout from "@mui/icons-material/Logout";
import LanguageIcon from "@mui/icons-material/Language";
import Basket from "./Basket";
import MobileMenu from "./MobileMenu";
import SalePopup from "../../screens/homePage/SalePopup";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { navCopy } from "../../../lib/data/navCopy";

const NavLinkAny = NavLink as unknown as React.ComponentType<any>;

const heroSlides = [
  {
    image: "/img/hero-1.jpg",
    en: { line1: "Every good day starts with", line2: "a good mate — ours comes in a cup." },
    ko: { line1: "좋은 하루의 시작은", line2: "정성스레 내린 한 잔의 커피." },
  },
  {
    image: "/img/hero-2.jpg",
    en: { line1: "Roasted weekly,", line2: "poured daily, one cup at a time." },
    ko: { line1: "매주 로스팅하고,", line2: "매일 한 잔씩 정성껏 내립니다." },
  },
  {
    image: "/img/hero-3.jpg",
    en: { line1: "Your table,", line2: "always waiting for you at CoffeeMate." },
    ko: { line1: "당신의 자리는", line2: "CoffeeMate에서 항상 기다리고 있어요." },
  },
];

interface HomeNavbarProps {
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

export default function HomeNavbar(props: HomeNavbarProps) {
  const { handleLogoutClick, anchorEl, handleCloseLogout, handleLogoutRequest } = props;
  const { authMember, lang, setLang } = useGlobals();
  const history = useHistory();

  const [slide, setSlide] = useState(0);
  const [saleOpen, setSaleOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i: number) => setSlide((i + heroSlides.length) % heroSlides.length);
  const handleTouchStart = (e: React.TouchEvent) => (touchStartX.current = e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 50) goTo(slide - 1);
    else if (dx < -50) goTo(slide + 1);
    touchStartX.current = null;
  };

  const copy = heroSlides[slide][lang];
  const t = navCopy[lang];

  return (
    <div className="home-navbar">
      {/* TOP WHITE NAV */}
      <div className="top-nav">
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

            {/* BASKET */}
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

      {/* BANNER: swipeable 3-slide hero, dark */}
      <div
        className="hero-image"
        style={{ backgroundImage: `url(${heroSlides[slide].image})` }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="hero-shade" />

        <button className="sale-floating-badge" onClick={() => setSaleOpen(true)}>
          <span>TODAY&apos;S</span>
          <strong>SALE</strong>
          <em>Click to view</em>
        </button>

        <Stack className="header-frame">
          <Stack className="detail">
            <Box className="head-main-txt">
              "{copy.line1}
              <br />
              {copy.line2}"
            </Box>
            <Box className="wel-txt">— CoffeeMate</Box>
            <Box className="signup">
              {!authMember ? (
                <Button variant="outlined" className="signup-botton" onClick={() => history.push("/auth/signup")}>
                  {t.signUp}
                </Button>
              ) : null}
            </Box>
          </Stack>
        </Stack>

        <div className="hero-dots">
          {heroSlides.map((_, i) => (
            <span key={i} className={`hero-dot ${i === slide ? "active" : ""}`} onClick={() => goTo(i)} />
          ))}
        </div>
      </div>

      <SalePopup open={saleOpen} onClose={() => setSaleOpen(false)} />
    </div>
  );
}
