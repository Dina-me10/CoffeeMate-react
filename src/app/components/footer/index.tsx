import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { useGlobals } from "../../hooks/useGlobals";

const LinkAny = Link as unknown as React.ComponentType<any>;

const Footers = styled.div`
  width: 100%;
  height: 400px;
  display: flex;
  background: #2e1b12;
`;

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <Footers>
      <Container>
        <Stack flexDirection={"row"} sx={{ mt: "60px" }}>
          <Stack flexDirection={"column"} style={{ width: "340px" }}>
            <Box className={"foot-brand"}>CoffeeMate</Box>
            <Box className={"foot-desc-txt"}>
              Freshly roasted coffee and a warm place to slow down.
            </Box>
            <Box className="sns-context">
              <img src={"/icons/facebook.svg"} alt="Facebook" />
              <img src={"/icons/twitter.svg"} alt="Twitter" />
              <img src={"/icons/instagram.svg"} alt="Instagram" />
              <img src={"/icons/youtube.svg"} alt="YouTube" />
            </Box>
          </Stack>
          <Stack sx={{ ml: "288px" }} flexDirection={"row"}>
            <Stack>
              <Box>
                <Box className={"foot-category-title"}>Sections</Box>
                <Box className={"foot-category-link"}>
                  <LinkAny to="/">Home</LinkAny>
                  <LinkAny to="/products">Products</LinkAny>
                  {authMember && <LinkAny to="/orders">Orders</LinkAny>}
                  <LinkAny to="/help">Help</LinkAny>
                </Box>
              </Box>
            </Stack>
            <Stack sx={{ ml: "100px" }}>
              <Box>
                <Box className={"foot-category-title"}>Find us</Box>
                <Box
                  flexDirection={"column"}
                  sx={{ mt: "20px" }}
                  className={"foot-category-link"}
                  justifyContent={"space-between"}
                >
                  <Box flexDirection={"row"} className={"find-us"}>
                    <span>L.</span>
                    <div>Sahagu, Busan</div>
                  </Box>
                  <Box className={"find-us"}>
                    <span>P.</span>
                    <div>+8210 32255 0410</div>
                  </Box>
                  <Box className={"find-us"}>
                    <span>E.</span>
                    <div>coffeeMate1@gmail.com</div>
                  </Box>
                  <Box className={"find-us"}>
                    <span>H.</span>
                    <div>10am – 11pm</div>
                  </Box>
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Stack>
        <Stack
          style={{ border: "1px solid #C5C8C9", width: "100%", opacity: "0.2" }}
          sx={{ mt: "50px" }}
        ></Stack>
        <Stack className={"copyright-txt"}>
          © Copyright CoffeeMate, All rights reserved.
        </Stack>
      </Container>
    </Footers>
  );
}