import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

const NavLinkAny = NavLink as unknown as React.ComponentType<any>;

/** curated fallback so the section never looks empty before real menu data exists **/
const fallbackList = [
  { productName: "Caramel Latte", price: "3.90", imagePath: "/img/sale1.jpg" },
  { productName: "Cappuccino", price: "3.50", imagePath: "/img/martin.webp" },
  { productName: "Croissant", price: "2.90", imagePath: "/img/sale2.jpg" },
  { productName: "Iced Americano", price: "3.50", imagePath: "/img/sale3.jpg" },
  { productName: "Flat White", price: "4.00", imagePath: "/img/rose.webp" },
  { productName: "Mocha", price: "4.20", imagePath: "/img/justin.webp" },
  { productName: "Cold Brew", price: "3.80", imagePath: "/img/sale1.jpg" },
  { productName: "Vanilla Latte", price: "4.10", imagePath: "/img/sale2.jpg" },
];

interface PopularMenuProps {
  popularProducts?: Product[];
}

export default function PopularMenu(props: PopularMenuProps) {
  const { popularProducts = [] } = props;

  const list =
    popularProducts.length > 0
      ? popularProducts.map((p) => ({
          _id: p._id,
          productName: p.productName,
          price: p.productPrice.toLocaleString(),
          imagePath: p.productImages?.[0] ? `${serverApi}/${p.productImages[0]}` : "/img/sale1.jpg",
        }))
      : fallbackList.map((f, i) => ({ ...f, _id: `fallback-${i}` }));

  return (
    <div className="popular-dishes-frame">
      <Container>
        <Box className="popular-header">
          <Typography className="category-title">Trending Coffee Menu</Typography>
        </Box>

        {list.length > 0 ? (
          <Grid container spacing={3}>
            {list.map((item, i) => (
              <Grid item xs={6} sm={4} md={3} key={item._id || i}>
                <NavLinkAny
                  to={item._id.startsWith("fallback") ? "/products" : `/products/${item._id}`}
                  className="popular-card"
                  style={{ textDecoration: "none" }}
                >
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
                  <Typography className="popular-price">{item.price}₩</Typography>
                </NavLinkAny>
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
