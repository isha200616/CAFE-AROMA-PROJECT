import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaShoppingCart, FaBars, FaTimes, FaUser, FaShieldAlt } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  // Sync dark mode across site
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const totalItems = cart?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "About", path: "/about" },
    { name: "Orders", path: "/orders" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed w-full z-50 top-0 shadow-md ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-amber-600 hover:text-amber-700"
        >
          ☕ Cafe Aroma
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`hover:text-amber-600 transition ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Cart */}
          <Link
            to="/cart"
            className="relative hover:text-amber-600 transition flex items-center"
          >
            <FaShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-amber-500 text-white text-xs px-1.5 rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Admin Login */}
          <Link
            to="/admin-login"
            className="flex items-center gap-1 text-red-600 hover:text-red-700 transition font-semibold text-sm"
            title="Admin Panel"
          >
            <FaShieldAlt /> Admin
          </Link>

          {/* Auth Section */}
          {!user ? (
            <div className="relative group">
              <button className="flex items-center gap-2 hover:text-amber-600 transition">
                <FaUser /> Login | Signup
              </button>
              <div className="absolute hidden group-hover:block bg-white dark:bg-gray-800 rounded-md shadow-lg mt-2 py-2 w-40 text-center">
                <Link
                  to="/login"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Signup
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="font-medium">
                Hi, {user.name || "User"}
              </span>
              {user.role === "admin" && (
                <Link
                  to="/admin-dashboard"
                  className="text-blue-600 hover:underline"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            </div>
          )}

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full text-sm"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none"
          >
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`md:hidden flex flex-col space-y-3 px-6 pb-4 ${
              darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
            }`}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="hover:text-amber-600"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/cart"
              className="flex items-center gap-2 hover:text-amber-600"
              onClick={() => setMenuOpen(false)}
            >
              <FaShoppingCart /> Cart
              {totalItems > 0 && (
                <span className="bg-amber-500 text-white text-xs px-2 rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            <Link
              to="/admin-login"
              className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              <FaShieldAlt /> Admin Login
            </Link>
            {!user ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-amber-600"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-amber-600"
                >
                  Signup
                </Link>
              </>
            ) : (
              <>
                <span className="font-medium">Hi, {user.name}</span>
                {user.role === "admin" && (
                  <Link
                    to="/admin-dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="text-blue-600 hover:underline"
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded mt-2"
                >
                  Logout
                </button>
              </>
            )}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full"
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
