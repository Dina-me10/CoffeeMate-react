import React from "react";
import { Container, Grid, Typography, Box, Chip, Button } from "@mui/material";

const saleItems = [
  {
    name: "Caramel Latte",
    oldPrice: "$5.50",
    newPrice: "$3.90",
    discount: "-30%",
    img: "/img/sale1.jpg",
  },
  {
    name: "Chocolate Croissant",
    oldPrice: "$4.20",
    newPrice: "$2.90",
    discount: "-25%",
    img: "/img/sale2.jpg",
  },
  {
    name: "Iced Americano",
    oldPrice: "$4.80",
    newPrice: "$3.50",
    discount: "-27%",
    img: "/img/sale3.jpg",
  },
];

export default function Sale() {
  return (
    <div className="sale">
      <Container>
        <Box className="sale-header">
          <Typography variant="h4" className="sale-title">
            Today's Sale
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {saleItems.map((item, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Box className="sale-card">
                <Chip label={item.discount} className="sale-chip" />

                <Box className="sale-img-wrap">
                  <Box
                    component="img"
                    src={item.img}
                    alt={item.name}
                    className="sale-img"
                  />
                </Box>

                <Box className="sale-info">
                  <Typography variant="h6" className="sale-name">
                    {item.name}
                  </Typography>
                  <Box className="sale-prices">
                    <Typography className="sale-old-price">
                      {item.oldPrice}
                    </Typography>
                    <Typography className="sale-new-price">
                      {item.newPrice}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box className="sale-cta">
          <Button variant="outlined" className="sale-btn">
            View All Sale Products
          </Button>
        </Box>
      </Container>
    </div>
  );
}