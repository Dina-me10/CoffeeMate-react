import { Member } from "./member";
import { Product } from "./product";
import { Order } from "./order";

export interface HomePageState {
  restaurant: Member | null;
  popularProducts: Product[];
  topUsers: Member[];
}

export interface ProductsPageState {
  restaurant: Member | null;
  chosenProduct: Product | null;
  products: Product[];
}

export interface OrdersPageState {
  pausedOrders: Order[];
  processOrders: Order[];
  finishedOrders: Order[];
}
