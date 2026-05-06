import React, { createContext, useState, useContext } from "react";
import axios from "axios";
import API_BASE_URL from "../config";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { user } = useContext(AuthContext);

  const addToCart = (item) => setCart((prev) => [...prev, item]);
  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i._id !== id));
  const clearCart = () => setCart([]);

  const placeOrder = async (paymentMethod = "COD") => {
    if (!user) return alert("Login first!");
    try {
      const res = await axios.post(
        `${API_BASE_URL}/orders`,
        { items: cart, paymentMethod },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      clearCart();
      return res.data;
    } catch (err) {
      alert(err.response?.data?.message || "Order failed");
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
};
export const useCart = () => useContext(CartContext);
