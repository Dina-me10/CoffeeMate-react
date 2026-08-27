import React from "react";
import { Box, Container, Typography } from "@mui/material";
import RoomRoundedIcon from "@mui/icons-material/RoomRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";

const hours = [
  { day: "Mon – Fri", time: "06:30 – 22:00" },
  { day: "Saturday", time: "07:30 – 23:00" },
  { day: "Sunday", time: "08:00 – 21:00" },
];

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
            <Typography className="location-eyebrow">Find Us</Typography>
            <Typography className="location-title">
              One address, <em>always open</em> for a chat
            </Typography>

            <Box className="location-row">
              <RoomRoundedIcon className="location-icon" />
              <Typography className="location-text">Kyungsung Univ. St 27, Nam-gu, Busan</Typography>
            </Box>

            <Box className="hours-ticket">
              {hours.map((h) => (
                <div className="hours-row" key={h.day}>
                  <span>{h.day}</span>
                  <span>{h.time}</span>
                </div>
              ))}
            </Box>

            <Box className="location-row" sx={{ mt: "6px" }}>
              <PhoneRoundedIcon className="location-icon" />
              <Typography className="location-text">+82 10 1234 5678</Typography>
            </Box>

            <a
              className="location-cta"
              href="https://maps.google.com/?q=Kyungsung+University+Busan"
              target="_blank"
              rel="noreferrer"
            >
              Get directions →
            </a>
          </Box>
        </Container>
      </Box>
    </div>
  );
}
