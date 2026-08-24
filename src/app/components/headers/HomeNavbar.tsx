import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";

export function HomeNavbar() {
  const authMember = null;

  return (
    <div className="home-navbar">
      <Container sx={{ pt: "40px", pb: "60px", minHeight: "642px" }}>
        <Stack
          sx={{ height: "50px" }}
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Box>
            <NavLink to="/" style={{ display: "flex", alignItems: "center" }}>
              <img
                src={"/icons/logo.svg"}
                style={{ width: "190px", height: "auto" }}
                alt="CoffeeMate"
              />
            </NavLink>
          </Box>
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            minWidth={"700px"}
            alignItems={"center"}
          >
            <Box className="hover-line">
              <NavLink to="/">Home</NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/products">Products</NavLink>
            </Box>

            {authMember && (
              <Box className="hover-line">
                <NavLink to="/orders">Orders</NavLink>
              </Box>
            )}
            {authMember && (
              <Box className="hover-line">
                <NavLink to="/member-page">My Page</NavLink>
              </Box>
            )}

            <Box className="hover-line">
              <NavLink to="/help">Help</NavLink>
            </Box>

            {authMember && (
              <Box>
                <img
                  src={"/icons/shopping-cart.svg"}
                  style={{ width: "24px" }}
                  alt="cart"
                />
              </Box>
            )}

            {!authMember ? (
              <Box>
                <Button sx={{ color: "#ebbd74", fontWeight: 600 }}>
                  Login
                </Button>
              </Box>
            ) : (
              <img
                src={"/icons/default-user.svg"}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                }}
                alt="profile"
              />
            )}
          </Stack>
        </Stack>
        <Stack sx={{ color: "#F5E9D6", mt: "40px" }}>DETAIL</Stack>
      </Container>
    </div>
  );
}