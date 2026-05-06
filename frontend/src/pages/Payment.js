import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

const Payment = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);

  const handlePayment = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Your cart is empty");

    const orderData = {
      items: cart,
      total: cart.reduce((a, b) => a + b.price * b.qty, 0),
      paymentMethod,
      status: "Pending",
    };

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/orders", orderData);
      clearCart();
      navigate("/order-success");
    } catch (err) {
      console.error(err);
      alert("Order failed, please try again later");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col items-center justify-center py-20 px-6 md:px-20">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-6"
      >
        Payment
      </motion.h1>

      <motion.form
        onSubmit={handlePayment}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-100 dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <div className="space-y-3">
          <label className="flex items-center">
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mr-2"
            />
            Cash on Delivery
          </label>

          <label className="flex items-center">
            <input
              type="radio"
              name="payment"
              value="online"
              checked={paymentMethod === "online"}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mr-2"
            />
            Online Payment (Mock)
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          {loading ? "Processing..." : "Complete Order"}
        </button>
      </motion.form>
    </div>
  );
};

export default Payment;
