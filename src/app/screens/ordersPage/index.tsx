import React, { useState, SyntheticEvent, useEffect } from "react";
import { Container, Stack, Box, Typography } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import { useAppDispatch } from "../../hooks";
import { setPausedOrders, setProcessOrders, setFinishedOrders } from "./slice";
import "../../../css/order.css";
import { OrderInquiry } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { useGlobals } from "../../hooks/useGlobals";
import { useHistory } from "react-router-dom";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";

export default function OrdersPage() {
  const dispatch = useAppDispatch();
  const { orderBuilder, authMember } = useGlobals();
  const history = useHistory();
  const [value, setValue] = useState("1");
  const [orderInquiry] = useState<OrderInquiry>({ page: 1, limit: 5, orderStatus: OrderStatus.PAUSE });

  useEffect(() => {
    const order = new OrderService();

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PAUSE })
      .then((data) => dispatch(setPausedOrders(data)))
      .catch((err) => console.log(err));

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PROCESS })
      .then((data) => dispatch(setProcessOrders(data)))
      .catch((err) => console.log(err));

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.FINISH })
      .then((data) => dispatch(setFinishedOrders(data)))
      .catch((err) => console.log(err));
  }, [orderInquiry, orderBuilder, dispatch]);

  const handleChange = (e: SyntheticEvent, newValue: string) => setValue(newValue);

  useEffect(() => {
    if (!authMember) history.push("/");
  }, [authMember, history]);

  if (!authMember) return null;

  return (
    <div className={"order-page"}>
      <div className="order-hero">
        <Container>
          <Typography className="products-eyebrow">Your cups, tracked</Typography>
          <Typography className="products-title">Order History</Typography>
        </Container>
      </div>
      <Container className="order-container">
        <Stack className={"order-left"}>
          <TabContext value={value}>
            <Box className={"order-nav-frame"}>
              <Tabs value={value} onChange={handleChange} className={"order-tabs"}>
                <Tab label="Paused" value={"1"} />
                <Tab label="Preparing" value={"2"} />
                <Tab label="Finished" value={"3"} />
              </Tabs>
            </Box>
            <Stack className={"order-main-content"}>
              <PausedOrders setValue={setValue} />
              <ProcessOrders setValue={setValue} />
              <FinishedOrders />
            </Stack>
          </TabContext>
        </Stack>

        <Stack className={"order-right"}>
          <Box className={"order-info-box"}>
            <Box className={"member-box"}>
              <img
                src={authMember?.memberImage ? `${serverApi}/${authMember.memberImage}` : "/icons/default-user.svg"}
                className={"order-user-avatar"}
                alt="you"
              />
              <span className={"order-user-name"}>{authMember?.memberNick}</span>
              <span className={"order-user-prof"}>
                {authMember?.memberType === MemberType.CAFE ? "Staff account" : "Member"}
              </span>
            </Box>
            <Box className={"liner"} />
            <Box className={"order-user-address"}>
              <LocationOnIcon sx={{ color: "#c89b4a" }} />
              <div className={"spec-address-txt"}>{authMember?.memberAddress ? authMember.memberAddress : "No address on file"}</div>
            </Box>
          </Box>

          <Box className={"order-info-box payment-box"} sx={{ mt: "15px" }}>
            <span className="products-eyebrow">Payment (mock)</span>
            <input type={"text"} placeholder={"Card number : **** 4090 2002 7495"} className={"card-input"} />
            <div className="card-row">
              <input type={"text"} placeholder={"07 / 28"} className={"card-half-input"} />
              <input type={"text"} placeholder={"CVV : 010"} className={"card-half-input"} />
            </div>
            <input type={"text"} placeholder={"Name on card"} className={"card-input"} />
            <div className="cards-box">
              <CreditCardIcon sx={{ color: "#c89b4a" }} />
              <span className="mock-note">Payment is simulated in this demo</span>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
