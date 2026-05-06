import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { FaPlus, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Menu() {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const { addToCart } = useCart();
  const [darkMode] = useState(localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/menu")
      .then((res) => setMenuItems(res.data))
      .catch((err) => console.log(err));
  }, []);

  const categories = ["all", "coffee", "snacks", "pastries"];
  
  const filteredItems =
    filter === "all"
      ? menuItems
      : menuItems.filter(
          (item) => item.category?.toLowerCase() === filter.toLowerCase()
        );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-6 mb-12"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-amber-600 dark:text-amber-400 hover:text-amber-700 mb-6 transition-colors"
        >
          <FaArrowLeft /> Back
        </button>
        
        <h1 className="text-5xl md:text-6xl font-bold text-amber-700 dark:text-amber-400 mb-2">
          Our Menu ☕
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Explore our delicious selection of coffee, snacks, and pastries
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-6 mb-12 flex flex-wrap gap-3 justify-center"
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(category)}
            className={`px-6 py-2 rounded-full font-semibold capitalize transition-all ${
              filter === category
                ? "bg-amber-600 text-white shadow-lg"
                : "bg-amber-100 dark:bg-gray-800 text-amber-700 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-gray-700"
            }`}
          >
            {category === "all" ? "All Items" : category}
          </motion.button>
        ))}
      </motion.div>

      {/* Menu Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12"
      >
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <motion.div
              key={item._id}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-amber-100 dark:border-gray-700 flex flex-col"
            >
              {/* Item Image Placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-amber-100 to-amber-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center text-4xl">
                ☕
              </div>

              {/* Item Details */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-amber-700 dark:text-amber-400 mb-2">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                  {item.description || "Delicious and freshly prepared"}
                </p>

                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-amber-600 dark:text-amber-300">
                    ₹{item.price}
                  </span>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => addToCart(item)}
                    className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full shadow-lg transition-all flex items-center justify-center"
                  >
                    <FaPlus size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-300">
              No items found in this category. Please try another!
            </p>
          </div>
        )}
      </motion.div>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-amber-700 to-amber-900 dark:from-amber-900 dark:to-amber-950 text-white py-16 px-6 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Ready to Order? 🛒</h2>
        <p className="text-lg mb-8 opacity-90">
          Add your favorite items to the cart and checkout now!
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/cart")}
          className="bg-white hover:bg-amber-50 text-amber-700 px-8 py-4 rounded-lg font-semibold shadow-lg transition-all"
        >
          Go to Cart
        </motion.button>
      </motion.section>
    </div>
  );
}
