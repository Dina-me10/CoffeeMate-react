import React from "react";
import { Box, Container, Typography } from "@mui/material";
import RoomRoundedIcon from "@mui/icons-material/RoomRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";

export default function Location() {
  return (
    <div className="location-frame">
      <Box className="location-map-wrap">
        <Box
          component="iframe"
          className="location-map"
          src="https://www.google.com/maps?q=Busan&output=embed"
          loading="lazy"
        />
        <Container className="location-container">
          <Box className="location-card">
            <Typography className="location-eyebrow">Visit Us</Typography>
            <Typography className="location-title">Find Us Here</Typography>

            <Box className="location-row">
              <RoomRoundedIcon className="location-icon" />
              <Typography className="location-text">
                123 Coffee Street, Busan, South Korea
              </Typography>
            </Box>
            <Box className="location-row">
              <AccessTimeRoundedIcon className="location-icon" />
              <Typography className="location-text">Mon – Sun: 08:00 – 22:00</Typography>
            </Box>
            <Box className="location-row">
              <PhoneRoundedIcon className="location-icon" />
              <Typography className="location-text">+82 10 1234 5678</Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </div>
  );
}