import React, { useState } from "react";
import { Backdrop, Box, Container, Fade, Modal, Typography } from "@mui/material";

const baristas = [
  {
    name: "Aziz Karimov",
    role: "Head Barista",
    img: "/img/martin.webp",
    specialty: "Latte art",
    bio: "Aziz has been pulling shots for six years and trains every new barista who joins the team.",
  },
  {
    name: "Dilnoza Yusupova",
    role: "Barista",
    img: "/img/rose.webp",
    specialty: "Pour-over",
    bio: "Dilnoza runs the single-origin pour-over bar and knows the story behind every bean on the shelf.",
  },
  {
    name: "Sardor Rashidov",
    role: "Barista",
    img: "/img/justin.webp",
    specialty: "Espresso tuning",
    bio: "Sardor dials in the grinder every morning so your first cup and your last cup taste the same.",
  },
  {
    name: "Malika Tosheva",
    role: "Barista",
    img: "/img/rose.webp",
    specialty: "Pastry pairing",
    bio: "Malika bakes the daily specials and always has a pairing suggestion for your order.",
  },
];

export default function Baristas() {
  const [selected, setSelected] = useState<(typeof baristas)[number] | null>(null);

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
                onClick={() => setSelected(b)}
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

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
        className="barista-modal"
      >
        <Fade in={!!selected}>
          <Box className="barista-popup">
            {selected ? (
              <>
                <Box
                  className="barista-popup-photo"
                  style={{ backgroundImage: `url(${selected.img})` }}
                />
                <Box className="barista-popup-body">
                  <Typography className="baristas-eyebrow">{selected.role}</Typography>
                  <Typography className="barista-popup-name">{selected.name}</Typography>
                  <Typography className="barista-popup-specialty">
                    Specialty: {selected.specialty}
                  </Typography>
                  <Typography className="barista-popup-bio">{selected.bio}</Typography>
                </Box>
              </>
            ) : null}
          </Box>
        </Fade>
      </Modal>
    </div>
  );
}
