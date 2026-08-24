import React from "react";
import { Container } from "@mui/material";
import Advertisement from "./Advertisement";
import Baristas from "./Baristas";
import Location from "./Location";
import NewMenu from "./NewMenu";
import PopularMenu from "./PopularMenu";
import Sale from "./Sale";
import Statistics from "./Statistics";
import "../../../css/home.css";

export default function HomePage() {
  return (
    <div className={"homepage"}>
      <Sale />
      <PopularMenu />
      <NewMenu />
      <Advertisement />
      <Baristas />
      <Location />
      <Statistics />
    </div>
  );
}