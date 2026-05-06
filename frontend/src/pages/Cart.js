import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTrash, FaArrowLeft, FaCheck } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [darkMode] = useState(localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const total = cart.reduce((sum, i) => sum + i.price, 0);
  const itemCount = cart.length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 py-12 px-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto mb-12"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-amber-600 dark:text-amber-400 hover:text-amber-700 mb-6 transition-colors"
        >
          <FaArrowLeft /> Continue Shopping
        </button>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-700 dark:text-amber-400">
            Your Cart 🛒
          </h1>
          {itemCount > 0 && (
            <span className="bg-amber-600 text-white px-4 py-2 rounded-full font-semibold">
              {itemCount} item{itemCount !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </motion.div>

      {cart.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center py-20"
        >
          <div className="text-6xl mb-4">📭</div>
          <h2 className="text-3xl font-bold mb-4 text-gray-700 dark:text-gray-300">
            Your cart is empty
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Add some delicious items from our menu to get started!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/menu")}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold shadow-lg transition-all"
          >
            Browse Menu
          </motion.button>
        </motion.div>
      ) : (
        <div className="max-w-4xl mx-auto">
          {/* Cart Items */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4 mb-12"
          >
            {cart.map((item) => (
              <motion.div
                key={item._id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-amber-100 dark:border-gray-700 flex items-center justify-between"
              >
                {/* Item Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-amber-700 dark:text-amber-400 mb-2">
                    {item.name}
                  </h3>
                  {item.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                      {item.description}
                    </p>
                  )}
                  <p className="text-2xl font-bold text-amber-600 dark:text-amber-300">
                    ₹{item.price}
                  </p>
                </div>

                {/* Remove Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeFromCart(item._id)}
                  className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full ml-6 transition-all shadow-md"
                >
                  <FaTrash size={18} />
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-lg border border-amber-200 dark:border-gray-600 mb-8"
          >
            <h2 className="text-2xl font-bold mb-6 text-amber-700 dark:text-amber-400">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-amber-300 dark:border-gray-600">
              <div className="flex justify-between items-center">
                <span className="text-gray-700 dark:text-gray-300">
                  Subtotal ({itemCount} items)
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  ₹{total}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-700 dark:text-gray-300">
                  Delivery Fee
                </span>
                <span className="font-semibold text-amber-600 dark:text-amber-300">
                  FREE
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-8">
              <span className="text-2xl font-bold text-amber-700 dark:text-amber-400">
                Total
              </span>
              <span className="text-3xl font-bold text-amber-600 dark:text-amber-300">
                ₹{total}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 flex-col sm:flex-row">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={clearCart}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-6 py-4 rounded-lg font-semibold transition-all shadow-md"
              >
                Clear Cart
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  navigate("/payment", {
                    state: {
                      totalAmount: total,
                      type: "cart",
                    },
                  })
                }
                className="flex-1 bg-amber-600 hover:bg-amber-700 text-white px-6 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <FaCheck /> Proceed to Payment
              </motion.button>
            </div>
          </motion.div>

          {/* Continue Shopping */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/menu")}
            className="w-full border-2 border-amber-600 text-amber-600 dark:text-amber-400 dark:border-amber-400 hover:bg-amber-50 dark:hover:bg-gray-800 px-8 py-4 rounded-lg font-semibold transition-all"
          >
            Continue Shopping
          </motion.button>
        </div>
      )}
    </div>
  );
}
