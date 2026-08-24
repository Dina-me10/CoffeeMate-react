import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

const list = [
  { productName: "Caramel Latte", price: "$3.90", imagePath: "/img/sale1.jpg" },
  { productName: "Cappuccino", price: "$3.50", imagePath: "/img/martin.webp" },
  { productName: "Croissant", price: "$2.90", imagePath: "/img/sale2.jpg" },
  { productName: "Iced Americano", price: "$3.50", imagePath: "/img/sale3.jpg" },
  { productName: "Flat White", price: "$4.00", imagePath: "/img/rose.webp" },
  { productName: "Mocha", price: "$4.20", imagePath: "/img/justin.webp" },
  { productName: "Cold Brew", price: "$3.80", imagePath: "/img/sale1.jpg" },
  { productName: "Vanilla Latte", price: "$4.10", imagePath: "/img/sale2.jpg" },
];

export default function PopularMenu() {
  return (
    <div className="popular-dishes-frame">
      <Container>
        <Box className="popular-header">
          <Typography className="category-title">Trending Coffee Menu</Typography>
        </Box>

        {list.length > 0 ? (
          <Grid container spacing={3}>
            {list.map((item, i) => (
              <Grid item xs={6} sm={4} md={3} key={i}>
                <Box className="popular-card">
                  <Box className="popular-blob-wrap">
                    <Box className="popular-blob" />
                    <Box
                      component="img"
                      src={item.imagePath}
                      alt={item.productName}
                      className="popular-img"
                    />
                  </Box>
                  <Typography className="popular-name">{item.productName}</Typography>
                  <Typography className="popular-price">{item.price}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box className="no-data">Popular menu is not available!</Box>
        )}
      </Container>
    </div>
  );
}