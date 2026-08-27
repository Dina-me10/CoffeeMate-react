import React from "react";
import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import moment from "moment";
import { useAppSelector } from "../../hooks";
import { retrieveProcessOrders } from "./selector";
import { Messages, serverApi } from "../../../lib/config";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { useGlobals } from "../../hooks/useGlobals";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { T } from "../../../lib/types/common";

interface ProcessOrdersProps {
  setValue: (input: string) => void;
}

export default function ProcessOrders(props: ProcessOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const processOrders = useAppSelector(retrieveProcessOrders);

  const finishOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const orderId = e.target.value;
      const input: OrderUpdateInput = { orderId, orderStatus: OrderStatus.FINISH };

      const confirmation = window.confirm("Did you receive your order?");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("3");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <TabPanel value={"2"}>
      <Stack>
        {processOrders?.map((order: Order) => (
          <Box key={order._id} className={"order-main-box"}>
            <Box className={"order-box-scroll"}>
              {order.orderItems?.map((item: OrderItem) => {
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
              <p className={"data-compl"}>Placed {moment(order.createdAt).format("MMM D, HH:mm")}</p>
              <Button value={order._id} variant="contained" className={"verify-button"} onClick={finishOrderHandler}>
                Mark as received
              </Button>
            </Box>
          </Box>
        ))}

        {!processOrders || processOrders.length === 0 ? <Box className="order-empty">Nothing brewing right now.</Box> : null}
      </Stack>
    </TabPanel>
  );
}
