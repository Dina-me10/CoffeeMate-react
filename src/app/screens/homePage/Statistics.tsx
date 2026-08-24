import React from "react";
import { Box, Container, Stack } from "@mui/material";
import Divider from "../../components/divider";

export default function Statistics() {
  return (
    <div className={"static-frame"}>
      <Container>
        <Stack className="info">
          <Stack className="static-box">
            <Box className="static-num">3</Box>
            <Box className="static-text">Coffee Shops </Box>
          </Stack>

          <Divider width="1" height="80" bg="#d7b686" />

          <Stack className="static-box">
            <Box className="static-num">4y</Box>
            <Box className="static-text">Experience</Box>
          </Stack>

          <Divider width="1" height="80" bg="#d7b686" />

          <Stack className="static-box">
            <Box className="static-num">50+</Box>
            <Box className="static-text">Menu</Box>
          </Stack>

          <Divider width="1" height="80" bg="#d7b686" />

          <Stack className="static-box">
            <Box className="static-num">200+</Box>
            <Box className="static-text">Clients</Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}