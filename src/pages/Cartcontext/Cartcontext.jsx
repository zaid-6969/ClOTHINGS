import React, { createContext, useState } from "react";

// global cart context (so I don’t have to keep passing props down 😅)
export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // simple array to hold items

  // add item to cart
  const addToCart = (item) => {
    alert(`${item.title} added to the cart!`); // TODO: replace alert with toast later maybe
    setCart((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      if (exists) {
        // already there → bump quantity
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      // else push it in
      return [...prev, { ...item, qty: 1 }];
    });
  };

  // increase qty
  const incrementQty = (id) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: p.qty + 1 } : p
      )
    );
  };

  // decrease qty (won’t let it go below 1)
  const decrementQty = (id) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === id && p.qty > 1 ? { ...p, qty: p.qty - 1 } : p
      )
    );
  };

  // remove item completely
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  // get total (need to watch out if price is a string)
  const getTotal = () => {
    let total = 0;
    cart.forEach((i) => {
      total += Number(i.price) * i.qty; // used Number instead of parseFloat (same thing basically)
    });
    return total;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        incrementQty,
        decrementQty,
        removeFromCart,
        getTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
