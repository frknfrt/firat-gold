// src/context/WishlistContext.jsx
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (product) => {
    setWishlist(prevWishlist => {
      const exists = prevWishlist.find((item) => item.id === product.id);
      if (!exists) {
        toast.success(`"${product.name}" favorilere eklendi!`, {
          position: "top-right",
          autoClose: 1500,
          theme: "light",
        });
        return [...prevWishlist, product];
      } else {
        toast.info(`"${product.name}" zaten favorilerinizde!`, {
          position: "top-right",
          autoClose: 1500,
          theme: "light",
        });
        return prevWishlist;
      }
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist((prevWishlist) => {
      const removedItem = prevWishlist.find(item => item.id === id);
      if (removedItem) {
        toast.warn(`"${removedItem.name}" favorilerden kaldırıldı!`, {
          position: "top-right",
          autoClose: 1500,
          theme: "light",
        });
        return prevWishlist.filter((item) => item.id !== id);
      }
      return prevWishlist;
    });
  };

  const clearWishlist = () => {
    setWishlist([]);
    toast.error("Favori listeniz temizlendi!", {
      position: "top-right",
      autoClose: 1500,
      theme: "light",
    });
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}