import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import {
  Line,
  Bar
} from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        // Fetch bookings
        const res1 = await fetch("http://localhost:5000/api/bookings", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data1 = await res1.json();

        // Fetch orders (if available, mock if not)
        const res2 = await fetch("http://localhost:5000/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data2 = res2.ok ? await res2.json() : [];

        setBookings(Array.isArray(data1) ? data1 : []);
        setOrders(Array.isArray(data2) ? data2 : []);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Prepare chart data
  const bookingDates = bookings.map((b) =>
    new Date(b.createdAt).toLocaleDateString()
  );
  const orderDates = orders.map((o) =>
    new Date(o.createdAt).toLocaleDateString()
  );

  const countByDate = (arr) =>
    arr.reduce((acc, date) => {
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});

  const bookingDataCount = countByDate(bookingDates);
  const orderDataCount = countByDate(orderDates);

  const chartLabels = Array.from(
    new Set([...Object.keys(bookingDataCount), ...Object.keys(orderDataCount)])
  ).sort();

  const bookingsChartData = chartLabels.map(
    (label) => bookingDataCount[label] || 0
  );
  const ordersChartData = chartLabels.map(
    (label) => orderDataCount[label] || 0
  );

  const lineData = {
    labels: chartLabels,
    datasets: [
      {
        label: "Bookings",
        data: bookingsChartData,
        fill: false,
        borderColor: "#f59e0b",
        backgroundColor: "#fbbf24",
        tension: 0.3,
      },
      {
        label: "Orders",
        data: ordersChartData,
        fill: false,
        borderColor: "#3b82f6",
        backgroundColor: "#60a5fa",
        tension: 0.3,
      },
    ],
  };

  const barData = {
    labels: chartLabels,
    datasets: [
      {
        label: "Total Bookings",
        data: bookingsChartData,
        backgroundColor: "#f59e0b",
      },
      {
        label: "Total Orders",
        data: ordersChartData,
        backgroundColor: "#3b82f6",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-10 transition-all duration-500">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8 text-center text-amber-600 dark:text-amber-400"
      >
        Admin Dashboard
      </motion.h1>

      {loading ? (
        <p className="text-center py-10 text-gray-500">Loading data...</p>
      ) : (
        <>
          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-center"
          >
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
              <h2 className="text-lg font-semibold mb-2 text-amber-600 dark:text-amber-400">
                Total Bookings
              </h2>
              <p className="text-3xl font-bold">{bookings.length}</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
              <h2 className="text-lg font-semibold mb-2 text-blue-600 dark:text-blue-400">
                Total Orders
              </h2>
              <p className="text-3xl font-bold">{orders.length}</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
              <h2 className="text-lg font-semibold mb-2 text-green-600 dark:text-green-400">
                Active Users
              </h2>
              <p className="text-3xl font-bold">{user ? 1 : 0}</p>
            </div>
          </motion.div>

          {/* Charts Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16"
          >
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-center text-amber-600 dark:text-amber-400">
                Daily Overview
              </h3>
              <Line data={lineData} />
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-center text-blue-600 dark:text-blue-400">
                Bookings & Orders
              </h3>
              <Bar data={barData} />
            </div>
          </motion.div>

          {/* Bookings Table */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="overflow-x-auto shadow-lg rounded-lg"
          >
            <h3 className="text-2xl font-semibold mb-4 text-center text-amber-600 dark:text-amber-400">
              Recent Bookings
            </h3>
            {bookings.length === 0 ? (
              <p className="text-center py-10 text-gray-500">
                No bookings available.
              </p>
            ) : (
              <table className="w-full border-collapse bg-white dark:bg-gray-800">
                <thead className="bg-amber-600 text-white">
                  <tr>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Email</th>
                    <th className="p-3 text-left">Date</th>
                    <th className="p-3 text-left">Time</th>
                    <th className="p-3 text-left">Guests</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.slice(0, 5).map((b) => (
                    <motion.tr
                      key={b._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-b hover:bg-amber-50 dark:hover:bg-gray-700"
                    >
                      <td className="p-3">{b.name}</td>
                      <td className="p-3">{b.email}</td>
                      <td className="p-3">{b.date}</td>
                      <td className="p-3">{b.time}</td>
                      <td className="p-3">{b.guests}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </motion.div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
