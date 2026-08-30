import React, { useEffect, useState } from "react";
import { Container, Stack, Box, Button, Typography } from "@mui/material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Divider from "../../components/divider";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { setRestaurant, setChosenProduct } from "./slice";
import { retrieveChosenProduct, retrieveRestaurant } from "./selector";
import { useParams } from "react-router-dom";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { serverApi } from "../../../lib/config";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { useGlobals } from "../../hooks/useGlobals";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

type Temp = "HOT" | "ICE";
const sizeMultiplier: Record<string, number> = { SMALL: 0.85, NORMAL: 1, LARGE: 1.2 };

export default function ChosenProduct() {
  const { productId } = useParams<{ productId: string }>();
  const dispatch = useAppDispatch();
  const chosenProduct = useAppSelector(retrieveChosenProduct);
  const restaurant = useAppSelector(retrieveRestaurant);
  const { onAdd } = useGlobals();

  const [activeImage, setActiveImage] = useState(0);
  const [temp, setTemp] = useState<Temp>("HOT");
  const [size, setSize] = useState<string>("NORMAL");

  useEffect(() => {
    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => dispatch(setChosenProduct(data)))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getRestaurant()
      .then((data) => dispatch(setRestaurant(data)))
      .catch((err) => console.log(err));
  }, [productId, dispatch]);

  useEffect(() => {
    if (chosenProduct) {
      setSize(chosenProduct.productSize || "NORMAL");
      setActiveImage(0);
    }
  }, [chosenProduct]);

  const images = chosenProduct?.productImages?.length ? chosenProduct.productImages : ["sale1.jpg"];

  useEffect(() => {
    if (!chosenProduct || images.length <= 1) return;
    const timer = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 1500);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosenProduct?._id, images.length]);

  if (!chosenProduct) return null;

  const isDrink =
    chosenProduct.productCollection === ProductCollection.TEA ||
    chosenProduct.productCollection === ProductCollection.SMOOTHIES ||
    chosenProduct.productCollection === ProductCollection.COFFEE;

  const adjustedPrice = Math.round(chosenProduct.productPrice * (sizeMultiplier[size] || 1));

  const handleAdd = () => {
    const label = isDrink ? `${temp === "ICE" ? "Iced" : "Hot"} ${chosenProduct.productName}` : chosenProduct.productName;
    onAdd({
      _id: chosenProduct._id,
      quantity: 1,
      name: `${label}${isDrink ? ` (${size})` : ""}`,
      price: adjustedPrice,
      image: chosenProduct.productImages?.[0] || "",
    });
    sweetTopSmallSuccessAlert("Added to your cart", 1000);
  };

  return (
    <div className={"chosen-product-frame"}>
      <div className="chosen-product-hero">
        <Container>
          <Typography className="products-eyebrow">Product detail</Typography>
          <Typography className="products-title">{chosenProduct.productName}</Typography>
        </Container>
      </div>

      <Container className={"product-container"}>
        <Stack className={"chosen-gallery"}>
          <Box className="chosen-main-img-wrap" key={chosenProduct._id}>
            {images.map((img: string, i: number) => {
              const src = img.startsWith("sale") ? `/img/${img}` : `${serverApi}/${img}`;
              return (
                <Box
                  key={i}
                  className={`chosen-main-img ${i === activeImage ? "active" : ""}`}
                  sx={{ backgroundImage: `url(${src})` }}
                />
              );
            })}
          </Box>
          {images.length > 1 ? (
            <Stack direction="row" className="chosen-thumb-row">
              {images.map((img: string, i: number) => {
                const thumbSrc = img.startsWith("sale") ? `/img/${img}` : `${serverApi}/${img}`;
                return (
                  <Box
                    key={i}
                    className={`chosen-thumb ${i === activeImage ? "active" : ""}`}
                    sx={{ backgroundImage: `url(${thumbSrc})` }}
                    onClick={() => setActiveImage(i)}
                  />
                );
              })}
            </Stack>
          ) : null}
        </Stack>

        <Stack className={"chosen-info"}>
          <strong className={"chosen-name"}>{chosenProduct.productName}</strong>
          <span className={"chosen-resto"}>{restaurant?.memberNick || "CoffeeMate"}</span>

          <div className={"chosen-views"}>
            <RemoveRedEyeIcon sx={{ mr: "8px", fontSize: 18 }} />
            <span>{chosenProduct.productViews} views</span>
          </div>

          <p className={"chosen-desc"}>{chosenProduct.productDesc ? chosenProduct.productDesc : "No description yet."}</p>

          <Divider height="1" width="100%" bg="#e6dac2" />

          {isDrink ? (
            <div className="chosen-option-group">
              <span className="chosen-option-label">Temperature</span>
              <div className="chosen-option-row">
                <button className={`option-chip ${temp === "HOT" ? "active" : ""}`} onClick={() => setTemp("HOT")}>
                  Hot
                </button>
                <button className={`option-chip ${temp === "ICE" ? "active" : ""}`} onClick={() => setTemp("ICE")}>
                  Iced
                </button>
              </div>
            </div>
          ) : null}

          <div className="chosen-option-group">
            <span className="chosen-option-label">Size</span>
            <div className="chosen-option-row">
              {Object.keys(sizeMultiplier).map((s) => (
                <button key={s} className={`option-chip ${size === s ? "active" : ""}`} onClick={() => setSize(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <Divider height="1" width="100%" bg="#e6dac2" />

          <div className={"chosen-price-row"}>
            <span>Price</span>
            <span className="chosen-price-value">{adjustedPrice.toLocaleString()}₩</span>
          </div>

          <Button variant="contained" className="add-to-cart-btn" onClick={handleAdd}>
            Add to cart
          </Button>
        </Stack>
      </Container>
    </div>
  );
}