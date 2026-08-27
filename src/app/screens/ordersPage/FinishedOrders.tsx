import React from "react";
import { Box, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import moment from "moment";
import { useAppSelector } from "../../hooks";
import { retrieveFinishedOrders } from "./selector";
import { serverApi } from "../../../lib/config";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";

export default function FinishedOrders() {
  const finishedOrders = useAppSelector(retrieveFinishedOrders);

  return (
    <TabPanel value={"3"}>
      <Stack>
        {finishedOrders?.map((order: Order) => (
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
              <p className={"data-compl"}>Completed {moment(order.updatedAt).format("MMM D, HH:mm")}</p>
            </Box>
          </Box>
        ))}

        {!finishedOrders || finishedOrders.length === 0 ? <Box className="order-empty">No finished orders yet.</Box> : null}
      </Stack>
    </TabPanel>
  );
}
