import React from "react";
import Sale from "./Sale";
import PopularMenu from "./PopularMenu";
import Advertisement from "./Advertisement";
import Baristas from "./Baristas";
import Location from "./Location";
import Statistics from "./Statistics";
import "../../../css/home.css";

export default function HomePage() {
  return (
    <div className={"homepage"}>
      <Sale />
      <PopularMenu />
      <Advertisement />
      <Baristas />
      <Location />
      <Statistics />
    </div>
  );
}