import React from "react";
import { Route, Switch, useRouteMatch } from "react-router-dom";
import ChosenProduct from "./ChosenProduct";
import Products from "./Products";
import "../../../css/products.css";

const RouterSwitch = Switch as unknown as React.ComponentType<any>;
const RouterRoute = Route as unknown as React.ComponentType<any>;

export default function ProductsPage() {
  const match = useRouteMatch();

  return (
    <div className={"products-page"}>
      <RouterSwitch>
        <RouterRoute path={`${match.path}/:productId`}>
          <ChosenProduct />
        </RouterRoute>
        <RouterRoute path={`${match.path}`}>
          <Products />
        </RouterRoute>
      </RouterSwitch>
    </div>
  );
}
