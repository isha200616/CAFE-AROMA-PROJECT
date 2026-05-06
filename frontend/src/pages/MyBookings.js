import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { FaArrowLeft, FaCalendarAlt, FaClock, FaUsers, FaPhone, FaCheck, FaClock as FaClockIcon } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [darkMode] = useState(localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/bookings/my-bookings", {
          headers: { Authorization: `Bearer ${user?.token}` },
        });
        setBookings(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchBookings();
  }, [user]);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200";
      case "pending":
        return "bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200";
      case "cancelled":
        return "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200";
      default:
        return "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return <FaCheck className="mr-2" />;
      case "pending":
        return <FaClockIcon className="mr-2" />;
      default:
        return null;
    }
  };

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
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-amber-600 dark:text-amber-400 hover:text-amber-700 mb-8 transition-colors"
        >
          <FaArrowLeft /> Back
        </button>

        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-700 dark:text-amber-400 mb-3">
            My Bookings 📅
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            View and manage your table reservations
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8 p-4 bg-red-100 dark:bg-red-900 border-l-4 border-red-500 rounded-lg"
          >
            <p className="text-red-700 dark:text-red-200 font-semibold">❌ {error}</p>
          </motion.div>
        )}

        {/* Loading State */}
        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="inline-block w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">Loading your bookings...</p>
          </motion.div>
        ) : bookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🎟️</div>
            <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-3">
              No bookings yet
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              You haven't made any table reservations yet. Let's book your first table!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/book-table")}
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold shadow-lg transition-all"
            >
              Book a Table Now
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {bookings.map((booking) => (
              <motion.div
                key={booking._id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transition-all border border-amber-100 dark:border-gray-700 p-6 md:p-8"
              >
                {/* Header with Status */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 pb-6 border-b border-amber-100 dark:border-gray-700">
                  <div>
                    <h3 className="text-2xl font-bold text-amber-700 dark:text-amber-400 mb-2">
                      Booking #{booking._id?.slice(-6).toUpperCase()}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(booking.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full font-semibold text-sm flex items-center ${getStatusColor(booking.status)}`}>
                    {getStatusIcon(booking.status)}
                    {booking.status || "Pending"}
                  </span>
                </div>

                {/* Booking Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                      Name
                    </label>
                    <p className="text-lg text-gray-900 dark:text-white mt-1">
                      {booking.name}
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      <FaPhone /> Phone
                    </label>
                    <p className="text-lg text-gray-900 dark:text-white mt-1">
                      {booking.phone}
                    </p>
                  </div>

                  {/* Date */}
                  <div>
                    <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      <FaCalendarAlt /> Booking Date
                    </label>
                    <p className="text-lg text-gray-900 dark:text-white mt-1 font-semibold">
                      {new Date(booking.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>

                  {/* Time */}
                  <div>
                    <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      <FaClock /> Time
                    </label>
                    <p className="text-lg text-gray-900 dark:text-white mt-1 font-semibold">
                      {booking.time}
                    </p>
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      <FaUsers /> Number of Guests
                    </label>
                    <p className="text-lg text-gray-900 dark:text-white mt-1 font-semibold">
                      {booking.guests} {booking.guests === 1 ? "Guest" : "Guests"}
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                {booking.status?.toLowerCase() === "confirmed" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-6 pt-6 border-t border-amber-100 dark:border-gray-700"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-amber-100 dark:bg-gray-700 hover:bg-amber-200 dark:hover:bg-gray-600 text-amber-700 dark:text-amber-400 py-3 rounded-lg font-semibold transition-all"
                    >
                      ✓ Confirmed - See you then!
                    </motion.button>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Help Section */}
        {bookings.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 p-6 bg-amber-50 dark:bg-gray-800 rounded-2xl border border-amber-200 dark:border-gray-700"
          >
            <h3 className="font-bold text-amber-700 dark:text-amber-400 mb-3">
              📋 Need to Cancel or Modify?
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Call us at +91 98765 43210 or email hello@cafearoma.com to cancel or reschedule your booking.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/contact")}
              className="text-amber-600 dark:text-amber-400 font-semibold hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
            >
              Contact Us →
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default MyBookings;
