import React, { useState } from "react";
import { Box, Stack, Collapse } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { useAppSelector } from "../../hooks";
import { retrievePausedOrders } from "./selector";
import { Messages, serverApi } from "../../../lib/config";
import { Product } from "../../../lib/types/product";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { T } from "../../../lib/types/common";
import { useGlobals } from "../../hooks/useGlobals";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders(props: PausedOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const pausedOrders = useAppSelector(retrievePausedOrders);
  const [checkoutId, setCheckoutId] = useState<string | null>(null);

  const deleteOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const orderId = e.target.value;
      const input: OrderUpdateInput = { orderId, orderStatus: OrderStatus.DELETE };

      const confirmation = window.confirm("Cancel this order?");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const openCheckout = (orderId: string) => {
    setCheckoutId((prev) => (prev === orderId ? null : orderId));
  };

  const confirmPaymentHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const input: OrderUpdateInput = { orderId, orderStatus: OrderStatus.PROCESS };

      const order = new OrderService();
      await order.updateOrder(input);
      setCheckoutId(null);
      setValue("2");
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <TabPanel value={"1"}>
      <Stack>
        {pausedOrders?.map((order: Order) => {
          const isCheckoutOpen = checkoutId === order._id;

          return (
            <Box key={order._id} className={"order-main-box"}>
              <Box className={"order-box-scroll"}>
                {order?.orderItems?.map((item: OrderItem) => {
                  const product: Product | undefined = order.productData.find(
                    (ele: Product) => item.productId === ele._id
                  );
                  const imagePath = product?.productImages?.[0] ? `${serverApi}/${product.productImages[0]}` : "/img/sale1.jpg";
                  return (
                    <Box key={item._id} className={"orders-name-price"}>
                      <img src={imagePath} className={"order-dish-img"} alt={product?.productName} />
                      <p className={"title-dish"}>{product?.productName}</p>
                      <Box className={"price-box"}>
                        <p>{item.itemPrice.toLocaleString()}</p>
                        <span className="sep">×</span>
                        <p>{item.itemQuantity}</p>
                        <p className="line-total">{(item.itemQuantity * item.itemPrice).toLocaleString()}₩</p>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              <Box className={"total-price-box"}>
                <Box className={"box-total"}>
                  <p>Subtotal</p>
                  <p>{(order.orderTotal - order.orderDelivery).toLocaleString()}</p>
                  <span className="sep">+</span>
                  <p>Delivery</p>
                  <p>{order.orderDelivery.toLocaleString()}</p>
                  <span className="sep">=</span>
                  <p>Total</p>
                  <p className="grand-total">{order.orderTotal.toLocaleString()}₩</p>
                </Box>

                {!isCheckoutOpen ? (
                  <Stack direction="row" spacing={1.5}>
                    <Button value={order._id} variant="contained" className={"cancel-button"} onClick={deleteOrderHandler}>
                      Cancel
                    </Button>
                    <Button variant="contained" className={"pay-button"} onClick={() => openCheckout(order._id)}>
                      Pay
                    </Button>
                  </Stack>
                ) : null}
              </Box>

              <Collapse in={isCheckoutOpen} unmountOnExit>
                <Box className={"checkout-expand"}>
                  <Box className={"checkout-section"}>
                    <span className={"checkout-label"}>Contact</span>
                    <input type={"text"} placeholder={"Email"} className={"checkout-input"} />
                  </Box>

                  <Box className={"checkout-section"}>
                    <span className={"checkout-label"}>Address</span>
                    <input type={"text"} placeholder={authMember?.memberAddress || "Delivery address"} className={"checkout-input"} />
                  </Box>

                  <Box className={"checkout-section"}>
                    <span className={"checkout-label"}>Shipping option</span>
                    <Box className={"shipping-option"}>
                      <span>Standard delivery</span>
                      <span className={"shipping-price"}>{order.orderDelivery.toLocaleString()}₩</span>
                    </Box>
                  </Box>

                  <Box className={"checkout-section"}>
                    <span className={"checkout-label"}>Payment</span>
                    <input type={"text"} placeholder={"Card number : **** 4090 2002 7495"} className={"checkout-input"} />
                    <div className="checkout-card-row">
                      <input type={"text"} placeholder={"07 / 28"} className={"checkout-half-input"} />
                      <input type={"text"} placeholder={"CVV : 010"} className={"checkout-half-input"} />
                    </div>
                    <input type={"text"} placeholder={"Name on card"} className={"checkout-input"} />
                    <div className="checkout-mock-note">
                      <CreditCardIcon fontSize="small" sx={{ color: "#c89b4a" }} />
                      <span>Payment is simulated in this demo</span>
                    </div>
                  </Box>

                  <Stack direction="row" spacing={1.5} sx={{ mt: "6px" }}>
                    <Button variant="contained" className={"cancel-button"} onClick={() => setCheckoutId(null)}>
                      Back
                    </Button>
                    <Button variant="contained" className={"verify-button"} onClick={() => confirmPaymentHandler(order._id)}>
                      Confirm & Pay
                    </Button>
                  </Stack>
                </Box>
              </Collapse>
            </Box>
          );
        })}

        {!pausedOrders || pausedOrders.length === 0 ? <Box className="order-empty">Nothing paused right now.</Box> : null}
      </Stack>
    </TabPanel>
  );
}