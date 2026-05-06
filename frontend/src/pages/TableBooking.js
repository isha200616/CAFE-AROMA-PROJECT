import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaClock, FaUsers, FaPhone, FaUser, FaArrowLeft } from "react-icons/fa";

const TableBooking = () => {
  const navigate = useNavigate();
  const [darkMode] = useState(localStorage.getItem("darkMode") === "true");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your name";
    if (!formData.phone.trim()) return "Please enter your phone number";
    if (!/^\d{10}$/.test(formData.phone)) return "Phone number must be 10 digits";
    if (!formData.date) return "Please select a date";
    if (!formData.time) return "Please select a time";
    if (!formData.guests) return "Please select number of guests";
    
    // Check if date is not in the past
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) return "Please select a future date";
    
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError("");
      await axios.post("http://localhost:5000/api/bookings", {
        ...formData,
        guests: parseInt(formData.guests),
      });
      setSuccess(true);
      setFormData({ name: "", phone: "", date: "", time: "", guests: "" });
      
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-amber-600 dark:text-amber-400 hover:text-amber-700 mb-8 transition-colors"
        >
          <FaArrowLeft /> Back
        </button>

        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-700 dark:text-amber-400 mb-3">
            Book a Table
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Reserve your spot at Cafe Aroma
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 p-6 bg-green-100 dark:bg-green-900 border-2 border-green-500 rounded-2xl text-center"
          >
            <p className="text-lg font-semibold text-green-700 dark:text-green-200">
              ✅ Booking successful! Redirecting you home...
            </p>
          </motion.div>
        )}

        {/* Booking Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-amber-700 to-amber-900 dark:from-amber-900 dark:to-amber-950 p-8 md:p-12 rounded-2xl shadow-xl"
        >
          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6 p-4 bg-red-100 dark:bg-red-900 border-l-4 border-red-500 rounded"
            >
              <p className="text-red-700 dark:text-red-200 font-semibold">❌ {error}</p>
            </motion.div>
          )}

          <div className="space-y-6">
            {/* Name Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <label className="block text-amber-100 font-semibold mb-2 flex items-center gap-2">
                <FaUser /> Your Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-6 py-3 rounded-lg bg-amber-100 text-gray-900 placeholder-gray-600 border-2 border-amber-200 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-400 transition-all"
              />
            </motion.div>

            {/* Phone Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-amber-100 font-semibold mb-2 flex items-center gap-2">
                <FaPhone /> Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="10-digit number (without spaces)"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
                className="w-full px-6 py-3 rounded-lg bg-amber-100 text-gray-900 placeholder-gray-600 border-2 border-amber-200 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-400 transition-all"
              />
            </motion.div>

            {/* Date Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-amber-100 font-semibold mb-2 flex items-center gap-2">
                <FaCalendarAlt /> Preferred Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-6 py-3 rounded-lg bg-amber-100 text-gray-900 border-2 border-amber-200 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-400 transition-all"
              />
            </motion.div>

            {/* Time Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-amber-100 font-semibold mb-2 flex items-center gap-2">
                <FaClock /> Preferred Time
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-6 py-3 rounded-lg bg-amber-100 text-gray-900 border-2 border-amber-200 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-400 transition-all"
              >
                <option value="">Select a time</option>
                <option value="09:00">09:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="12:00">12:00 PM</option>
                <option value="13:00">1:00 PM</option>
                <option value="14:00">2:00 PM</option>
                <option value="15:00">3:00 PM</option>
                <option value="16:00">4:00 PM</option>
                <option value="17:00">5:00 PM</option>
                <option value="18:00">6:00 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="20:00">8:00 PM</option>
                <option value="21:00">9:00 PM</option>
              </select>
            </motion.div>

            {/* Guests Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label className="block text-amber-100 font-semibold mb-2 flex items-center gap-2">
                <FaUsers /> Number of Guests
              </label>
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full px-6 py-3 rounded-lg bg-amber-100 text-gray-900 border-2 border-amber-200 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-400 transition-all"
              >
                <option value="">Select number of guests</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </motion.div>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full mt-8 bg-white hover:bg-amber-50 text-amber-700 font-bold py-4 rounded-lg transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Booking your table..." : "✓ Confirm Booking"}
          </motion.button>

          <p className="text-center text-amber-100 text-sm mt-4">
            We'll confirm your reservation shortly
          </p>
        </motion.form>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 p-6 bg-amber-50 dark:bg-gray-800 rounded-2xl border border-amber-200 dark:border-gray-700"
        >
          <h3 className="font-bold text-amber-700 dark:text-amber-400 mb-3">
            📋 Booking Information
          </h3>
          <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
            <li>✓ Confirm your booking at least 24 hours before</li>
            <li>✓ For groups of 8+, please call us directly</li>
            <li>✓ We hold reservations for 15 minutes past your time</li>
            <li>✓ Cancellation: Free up to 2 hours before booking</li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TableBooking;
