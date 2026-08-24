import React from "react";
import { Box, Container, Typography } from "@mui/material";

const baristas = [
  { name: "Aziz Karimov", role: "Head Barista", img: "/img/martin.webp" },
  { name: "Dilnoza Yusupova", role: "Barista", img: "/img/rose.webp" },
  { name: "Sardor Rashidov", role: "Barista", img: "/img/justin.webp" },
  { name: "Malika Tosheva", role: "Barista", img: "/img/rose.webp" },
];

export default function Baristas() {
  return (
    <div className="baristas-frame">
      <Container>
        <Box className="baristas-header">
          <Typography className="baristas-eyebrow">The Team</Typography>
          <Typography className="category-title">Meet Our Baristas</Typography>
        </Box>

        {baristas.length > 0 ? (
          <Box className="baristas-grid">
            {baristas.map((b, i) => (
              <Box
                className="barista-card"
                key={i}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <Box className="barista-photo-wrap">
                  <Box component="img" src={b.img} alt={b.name} className="barista-photo" />
                </Box>
                <Typography className="barista-name">{b.name}</Typography>
                <Typography className="barista-role">{b.role}</Typography>
              </Box>
            ))}
          </Box>
        ) : (
          <Box className="no-data">No Baristas Available!</Box>
        )}
      </Container>
    </div>
  );
}