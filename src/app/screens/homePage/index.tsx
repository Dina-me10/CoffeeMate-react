import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { retrievePopularProducts } from "./selector";
import { setPopularProducts } from "./slice";
import ProductService from "../../services/ProductService";
import PopularMenu from "./PopularMenu";
import Advertisement from "./Advertisement";
import Baristas from "./Baristas";
import Location from "./Location";
import Statistics from "./Statistics";
import "../../../css/home.css";

export default function HomePage() {
  const dispatch = useAppDispatch();
  const popularProducts = useAppSelector(retrievePopularProducts);

  useEffect(() => {
    const productService = new ProductService();

    productService
      .getProducts({ order: "productViews", page: 1, limit: 8 })
      .then((data) => dispatch(setPopularProducts(data)))
      .catch((err) => console.log("popularProducts err:", err));
  }, [dispatch]);

  return (
    <div className={"homepage"}>
      <PopularMenu popularProducts={popularProducts} />
      <Advertisement />
      <Baristas />
      <Location />
      <Statistics />
    </div>
  );
}

