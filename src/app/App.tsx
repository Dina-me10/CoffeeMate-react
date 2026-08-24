import React from "react";
import "../css/app.css";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { RippleBadge } from "./MaterialTheme/styled";
import { Link, Route, Switch } from "react-router-dom";
import { Home } from "./screens/homePage";
import { ProductsPage } from "./screens/productsPage";
import { OrdersPage } from "./screens/ordersPage";
import { UserPage } from "./screens/userPage";

const RouterLink = Link as unknown as React.ComponentType<any>;
const RouterSwitch = Switch as unknown as React.ComponentType<any>;
const RouterRoute = Route as unknown as React.ComponentType<any>;

function App() {
  return (
    <div>
      <nav>
        <ul>
           <li>
            <RouterLink to="/">HomePage</RouterLink>
          </li>
          <li>
            <RouterLink to="/products">ProductsPage</RouterLink>
          </li>
          <li>
            <RouterLink to="/orders">OrdersPage</RouterLink>
          </li>
          <li>
            <RouterLink to="/member-page">UserPage</RouterLink>
          </li>
         
        </ul>
      </nav>

      {/* A <Switch> looks through its children <Route>s and
          renders the first one that matches the current URL. */}
      <RouterSwitch>
        <RouterRoute path="/products">
          <ProductsPage />
        </RouterRoute>
        <RouterRoute path="/orders">
          <OrdersPage />
        </RouterRoute>
        <RouterRoute path="/member-page">
          <UserPage />
        </RouterRoute>
        <RouterRoute path="/">
          <Home />
        </RouterRoute>
      </RouterSwitch>
    </div>
  );
}



export default App;