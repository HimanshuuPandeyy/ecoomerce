import { createContext, useState, useContext } from "react";
import {  toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



// 1️⃣ Create Context
export const CartContext = createContext();

// 2️⃣ Create Provider Component
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add item to cart
const addToCart = (product) => {
  setCart((prevCart) => {
    const existingItem = prevCart.find((item) => item.id === product.id);
    toast.dismiss();

    if (existingItem) {
      // Already in cart → increase quantity
      toast.info(`Increased quantity of Product`, {
        position: "top-right",
        autoClose: 2000,
      });

      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      // New product → add with qty 1
      toast.success(" added to cart sucessfull", {
        position: "top-right",
        autoClose: 2000,
      });

      return [...prevCart, { ...product, quantity: 1 }];
    }
  });
};

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};