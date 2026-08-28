import React from "react";
import { Box, Container, Typography } from "@mui/material";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";

const hours = [
  { day: "Mon – Fri", time: "09:30 – 22:00" },
  { day: "Saturday", time: "010:30 – 23:00" },
  { day: "Sunday", time: "11:00 – 21:00" },
];

export default function Location() {
  return (
    <div className="location-frame">
      <Container>
      

        <Box className="location-info-row">
          <Box className="location-info-col">
            <Typography className="location-shop-name">CoffeeMate</Typography>
            <Typography className="location-address">
              Gwangan-ro 210
              <br />
              Suyeong-gu, Busan
            </Typography>
            <a className="location-phone" href="tel:+8210-3255-0410">
              <PhoneRoundedIcon fontSize="small" /> +82 10 3255 0410
            </a>
            <Box className="location-socials">
              <a href="#" aria-label="Facebook">
                <FacebookRoundedIcon />
              </a>
              <a href="#" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </Box>
          </Box>

          <Box className="location-illustration" aria-hidden="true">
            <Box component="img" src="/img/cafe-sketch.png" alt="" className="location-illustration-img" />
          </Box>

          <Box className="location-hours-col">
            <Typography className="location-hours-heading">Hours</Typography>
            {hours.map((h) => (
              <div className="location-hours-line" key={h.day}>
                <strong>{h.day}</strong>
                <span>{h.time}</span>
              </div>
            ))}
          </Box>
        </Box>
      </Container>

      <Box className="location-map-frame">
        <Box
          component="iframe"
          className="location-map-dark"
          src="https://www.google.com/maps?q=Busan&output=embed"
          loading="lazy"
        />
      </Box>
    </div>
  );
}