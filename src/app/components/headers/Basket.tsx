import React from "react";
import { Box, Button, Stack } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import RemoveShoppingCartOutlinedIcon from "@mui/icons-material/RemoveShoppingCartOutlined";
import { useHistory } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { CartItem } from "../../../lib/types/search";
import { Messages, serverApi } from "../../../lib/config";
import OrderService from "../../services/OrderService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";

const DELIVERY_FEE = 5000;

export default function Basket() {
  const { authMember, setOrderBuilder, cartItems, onAdd, onRemove, onDelete, onDeleteAll } = useGlobals();
  const history = useHistory();

  const itemsPrice: number = cartItems.reduce((a: number, c: CartItem) => a + c.quantity * c.price, 0);
  const deliveryFee: number = cartItems.length === 0 ? 0 : DELIVERY_FEE;
  const totalPrice = itemsPrice + deliveryFee;
  const itemCount = cartItems.reduce((a: number, c: CartItem) => a + c.quantity, 0);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const proceedOrderHandler = async () => {
    try {
      handleClose();
      if (!authMember) throw new Error(Messages.error2);

      const order = new OrderService();
      await order.createOrder(cartItems);

      onDeleteAll();
      setOrderBuilder(new Date());
      history.push("/orders");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const resolveImage = (image: string) => {
    if (!image) return "/img/kebab.webp";
    if (image.startsWith("/img/") || image.startsWith("http")) return image;
    return `${serverApi}/${image}`;
  };

  return (
    <Box className={"hover-line"}>
      <IconButton
        aria-label="cart"
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <Badge badgeContent={cartItems.length} color="secondary">
          <img src={"/icons/shopping-cart.svg"} alt="cart" />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: "visible",
            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
            mt: 1.5,
            "&:before": {
              content: '""',
              display: "block",
              position: "absolute",
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: "background.paper",
              transform: "translateY(-50%) rotate(45deg)",
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className={"basket-frame"}>
          <Box className={"all-check-box"}>
            <span>Your Cup</span>
            {cartItems.length !== 0 ? <em>{itemCount} item{itemCount > 1 ? "s" : ""}</em> : null}
          </Box>

          {cartItems.length === 0 ? (
            <Box className={"basket-empty-state"}>
              <RemoveShoppingCartOutlinedIcon sx={{ fontSize: 34, color: "#d7b686" }} />
              <p>Your cup is empty</p>
              <span>Add something delicious from the menu</span>
            </Box>
          ) : (
            <Box className={"orders-main-wrapper"}>
              <Box className={"orders-wrapper"}>
                {cartItems.map((item: CartItem) => (
                  <Box className={"basket-info-box"} key={item._id}>
                    <img src={resolveImage(item.image)} className={"product-img"} alt={item.name} />
                    <Box className={"basket-item-mid"}>
                      <span className={"product-name"}>{item.name}</span>
                      <p className={"product-price"}>{item.price.toLocaleString()}₩</p>
                    </Box>
                    <div className="col-2">
                      <button className="remove" onClick={() => onRemove(item)}>
                        −
                      </button>
                      <span className="qty">{item.quantity}</span>
                      <button className="add" onClick={() => onAdd(item)}>
                        +
                      </button>
                    </div>
                    <button className={"cancel-btn"} onClick={() => onDelete(item)}>
                      <CloseIcon fontSize="inherit" />
                    </button>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {cartItems.length !== 0 ? (
            <Box className={"basket-order"}>
              <Box className={"basket-order-breakdown"}>
                <div>
                  <span>Subtotal</span>
                  <span>{itemsPrice.toLocaleString()}₩</span>
                </div>
                <div>
                  <span>Delivery</span>
                  <span>{deliveryFee.toLocaleString()}₩</span>
                </div>
              </Box>
              <Box className={"basket-order-total"}>
                <span>Total</span>
                <strong>{totalPrice.toLocaleString()}₩</strong>
              </Box>
              <Button onClick={proceedOrderHandler} startIcon={<ShoppingCartIcon />} variant={"contained"} fullWidth>
                Order
              </Button>
            </Box>
          ) : null}
        </Stack>
      </Menu>
    </Box>
  );
}
