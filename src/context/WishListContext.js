import { createContext, useContext, useState } from "react";

import { useLocalStorage } from "../hooks/useLocalStorage";

import { toast } from "react-toastify";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useLocalStorage(
    "wishlistItems",
    []
  );

  function addToWishlist(product) {
    const existingWishlistItem = wishlistItems.find(
      (item) => item.id === product.id
    );
    if (existingWishlistItem) {
      toast.info("Already in Wishlist");
    } else {
      setWishlistItems([...wishlistItems, { ...product }]);
      toast.success("Added to Wishlist!", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
    }
  }

  function removeFromWishlist(id) {
    const updatedWishlistItems = wishlistItems.filter((item) => item.id !== id);
    setWishlistItems(updatedWishlistItems);
    toast.warn("Item removed from Wishlist!");
  }

  function clearWishlist() {
    setWishlistItems([]);
    toast.info("Your Wishlist has been cleared!", {
      position: "top-right",
      autoClose: 2000,
      theme: "colored",
    });
  }
  function isItemInWishlist(id) {
    return wishlistItems.some((item) => item.id === id);
  }
  const totalWishlistItemsCount = wishlistItems.length;

  const WishlistContextValue = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isItemInWishlist,
    clearWishlist,
    totalWishlistItemsCount,
  };
  return (
    <WishlistContext.Provider value={WishlistContextValue}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishList() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
