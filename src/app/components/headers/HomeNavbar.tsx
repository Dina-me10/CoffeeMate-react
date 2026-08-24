import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";

export default function HomeNavbar() {
  const authMember = null;

  return (
    <div className="home-navbar">
      {/* TOP WHITE NAV */}
      <div className="top-nav">
        <Container className="top-nav-container">
          <Stack className="links">
            <Box className="hover-line">
              <NavLink to="/" exact activeClassName="active-link">
                Home
              </NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/products" activeClassName="active-link">
                Products
              </NavLink>
            </Box>
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/orders" activeClassName="active-link">
                  Orders
                </NavLink>
              </Box>
            ) : null}
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/member-page" activeClassName="active-link">
                  My Page
                </NavLink>
              </Box>
            ) : null}
            <Box className="hover-line">
              <NavLink to="/help" activeClassName="active-link">
                Help
              </NavLink>
            </Box>

            {/* BASKET */}
            <Basket />

            {!authMember ? (
              <Box>
                <Button variant="contained" className="login-button">
                  Login
                </Button>
              </Box>
            ) : (
              <img
                className="user-avatar"
                src="/icons/default-user.svg"
                aria-haspopup={"true"}
              />
            )}
          </Stack>
        </Container>
      </div>

      {/* BANNER IMAGE + DETAIL CARD */}
      <div className="hero-image">
        <Stack className="header-frame">
          <Stack className="detail">
            <Box className="head-main-txt">
              "Every good day starts with a good mate — ours comes in a cup."
            </Box>
            <Box className="wel-txt">— CoffeeMate</Box>
            <Box className="signup">
              {!authMember ? (
                <Button variant="outlined" className="signup-botton">
                  Sign Up
                </Button>
              ) : null}
            </Box>
          </Stack>
        </Stack>
      </div>
    </div>
  );
}