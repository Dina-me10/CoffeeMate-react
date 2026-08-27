import React, { ReactNode, useState } from "react";
import { Member } from "../../lib/types/member";
import { GlobalContext, Lang } from "../hooks/useGlobals";
import { CartItem } from "../../lib/types/search";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authMember, setAuthMember] = useState<Member | null>(
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null
  );

  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());
  const [lang, setLang] = useState<Lang>((localStorage.getItem("lang") as Lang) || "en");

  const handleSetLang = (input: Lang) => {
    setLang(input);
    localStorage.setItem("lang", input);
  };

  const cartJson: string | null = localStorage.getItem("cartData");
  const currentCart = cartJson ? JSON.parse(cartJson) : [];
  const [cartItems, setCartItems] = useState<CartItem[]>(currentCart);

  const onDeleteAll = () => {
    setCartItems([]);
    localStorage.removeItem("cartData");
  };

  const onDelete = (input: CartItem) => {
    const cartUpdate = cartItems.filter((item: CartItem) => item._id !== input._id);
    setCartItems(cartUpdate);
    localStorage.setItem("cartData", JSON.stringify(cartUpdate));
  };

  const onRemove = (input: CartItem) => {
    const exist: any = cartItems.find((item: CartItem) => item._id === input._id);
    if (!exist) return;

    if (exist.quantity === 1) {
      const cartUpdate = cartItems.filter((item: CartItem) => item._id !== input._id);
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    } else {
      const cartUpdate = cartItems.map((item: CartItem) =>
        item._id === input._id ? { ...exist, quantity: exist.quantity - 1 } : item
      );
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    }
  };

  const onAdd = (input: CartItem) => {
    const exist: any = cartItems.find((item: CartItem) => item._id === input._id);

    if (exist) {
      const cartUpdate = cartItems.map((item: CartItem) =>
        item._id === input._id ? { ...exist, quantity: exist.quantity + 1 } : item
      );
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    } else {
      const cartUpdate = [...cartItems, { ...input }];
      setCartItems(cartUpdate);
      localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    }
  };

  return (
    <GlobalContext.Provider
      value={{
        authMember,
        setAuthMember,
        orderBuilder,
        setOrderBuilder,
        lang,
        setLang: handleSetLang,
        cartItems,
        onAdd,
        onRemove,
        onDelete,
        onDeleteAll,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
