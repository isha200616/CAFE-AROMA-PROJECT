import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";
import { motion } from "framer-motion";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError("");
    setSuccess("");
    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // Clear error on input change
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError("Email and password are required");
      return false;
    }

    if (!isLogin) {
      if (!formData.name) {
        setError("Full name is required");
        return false;
      }
      if (formData.password.length < 6) {
        setError("Password must be at least 6 characters");
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) return;

    setLoading(true);
    try {
      const url = isLogin
        ? `${API_BASE_URL}/auth/login`
        : `${API_BASE_URL}/auth/signup`;

      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : {
            name: formData.name,
            email: formData.email,
            password: formData.password,
          };

      const res = await axios.post(url, payload);

      if (!isLogin) {
        setSuccess("✅ Account created successfully! Logging you in...");
        setTimeout(() => {
          login(res.data.user, res.data.token);
          navigate("/");
        }, 1500);
      } else {
        login(res.data.user, res.data.token);
        navigate("/");
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Something went wrong. Please try again.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-amber-900 to-gray-800 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-amber-700 to-amber-900 p-8 rounded-xl shadow-2xl w-96 border border-amber-600"
      >
        <motion.h2
          className="text-3xl font-bold text-center text-white mb-2"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
        >
          {isLogin ? "☕ Welcome Back" : "☕ Join Us"}
        </motion.h2>
        <p className="text-center text-amber-100 mb-6 text-sm">
          {isLogin ? "Login to your account" : "Create your cafe account"}
        </p>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-600 text-white p-3 rounded-lg mb-4 text-sm border border-red-700"
          >
            {error}
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-600 text-white p-3 rounded-lg mb-4 text-sm border border-green-700"
          >
            {success}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <motion.input
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-amber-100 border-2 border-amber-500 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-600 focus:outline-none focus:border-white transition-all"
              required={!isLogin}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-amber-100 border-2 border-amber-500 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-600 focus:outline-none focus:border-white transition-all"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-amber-100 border-2 border-amber-500 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-600 focus:outline-none focus:border-white transition-all"
            required
          />

          {!isLogin && (
            <motion.input
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full bg-amber-100 border-2 border-amber-500 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-600 focus:outline-none focus:border-white transition-all"
              required={!isLogin}
            />
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-white text-amber-900 font-bold py-3 rounded-lg hover:bg-amber-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <span className="animate-spin mr-2">⏳</span>
                {isLogin ? "Logging in..." : "Creating account..."}
              </span>
            ) : isLogin ? (
              "Login"
            ) : (
              "Sign Up"
            )}
          </motion.button>
        </form>

        <motion.div
          className="border-t border-amber-600 mt-6 pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-center text-amber-100 text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={toggleMode}
              className="text-white font-bold hover:text-amber-200 transition-all"
            >
              {isLogin ? "Sign Up" : "Login"}
            </motion.button>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
