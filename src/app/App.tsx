import React from "react";
import "../css/app.css";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { RippleBadge } from "./MaterialTheme/styled";
import { Link, Route, Switch } from "react-router-dom";
import { About } from "./screens/About";
import { Users } from "./screens/Users";

const RouterLink = Link as unknown as React.ComponentType<any>;
const RouterSwitch = Switch as unknown as React.ComponentType<any>;
const RouterRoute = Route as unknown as React.ComponentType<any>;

function App() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <RouterLink to="/">Home</RouterLink>
          </li>
          <li>
            <RouterLink to="/about">About</RouterLink>
          </li>
          <li>
            <RouterLink to="/users">Users</RouterLink>
          </li>
        </ul>
      </nav>

      {/* A <Switch> looks through its children <Route>s and
          renders the first one that matches the current URL. */}
      <RouterSwitch>
        <RouterRoute path="/about">
          <About />
        </RouterRoute>
        <RouterRoute path="/users">
          <Users />
        </RouterRoute>
        <RouterRoute path="/">
          <Home />
        </RouterRoute>
      </RouterSwitch>
    </div>
  );
}

function Home() {
  return <Container>Home</Container>;
}


export default App;