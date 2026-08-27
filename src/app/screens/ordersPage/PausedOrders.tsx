import React from "react";
import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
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

  const processOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const orderId = e.target.value;
      const input: OrderUpdateInput = { orderId, orderStatus: OrderStatus.PROCESS };

      const confirmation = window.confirm("Proceed with payment?");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("2");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <TabPanel value={"1"}>
      <Stack>
        {pausedOrders?.map((order: Order) => (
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
              <Button value={order._id} variant="contained" className={"cancel-button"} onClick={deleteOrderHandler}>
                Cancel
              </Button>
              <Button value={order._id} variant="contained" className={"pay-button"} onClick={processOrderHandler}>
                Pay
              </Button>
            </Box>
          </Box>
        ))}

        {!pausedOrders || pausedOrders.length === 0 ? <Box className="order-empty">Nothing paused right now.</Box> : null}
      </Stack>
    </TabPanel>
  );
}
