import React from "react";
import { Container } from "@mui/material";
import Advertisement from "./Advertisement";
import Baristas from "./Baristas";
import Location from "./Location";
import NewMenu from "./NewMenu";
import PopularMenu from "./PopularMenu";
import Statistics from "./Statistics";

export default function HomePage() {
  return (
    <div className={"homepage"}>
       <Statistics />
      <PopularMenu />
      <NewMenu />
      <Advertisement />
      <Baristas />
      <Location />
    
    </div>
  );
}