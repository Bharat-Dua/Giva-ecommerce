import React, { createContext, useContext } from "react";

import { useLocalStorage } from "../hooks/useLocalStorage";
import { toast } from "react-toastify";
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage("cartItems", []);

  function addToCart(product) {
    const existingCartItem = cartItems.find((item) => item.id === product.id);

    if (existingCartItem) {
      const updatedItems = cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );

      setCartItems(updatedItems);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(id) {
    const updatedItems = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedItems);
  }

  const totalCartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function updateItemQuantity(id, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }

    const updatedItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedItems);
  }

  function isItemInCart(id) {
    return cartItems.some((item) => item.id === id);
  }

  function clearCart(showToast = true) {
    setCartItems([]);
    if (showToast) {
      toast.info("Your shopping cart has been cleared!", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
    }
  }
  const cartContextValue = {
    cartItems,
    removeFromCart,
    totalCartCount,
    addToCart,
    isItemInCart,
    updateItemQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={cartContextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
