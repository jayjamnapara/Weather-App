import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import WeatherSearch from "./BaseComponent/WeatherSearch";
import WeatherCard from "./BaseComponent/WeatherCard";
import Loader from "./BaseComponent/Loader";
import TabNav from "./BaseComponent/TabNav";
import Hourly from "./BaseComponent/Hourly";
import Chart from "./BaseComponent/Chart";

// Import weather images
import Sunny from "./Image/sun-Cloud.png";
import Cloudy from "./Image/bright-sun-and-cloudy-sky.png";
import Night from "./Image/moon.png";
import Weekly from "./BaseComponent/Weekly";
import { fetchWeatherByCity } from "../redux/WeatherSlice";

const Weather = () => {
  const disPatch = useDispatch() 
  const [activeTab, setActiveTab] = useState("today");
  const weather = useSelector((state) => state.weather) || {};
  const current = weather.current;

  useEffect(()=>{
    disPatch(fetchWeatherByCity("Ahmedabad"))
  },[disPatch])

  // ✅ Enhanced background gradients with stronger colors
  const getBackgroundClass = () => {
    if (!current)
      return "bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700"; // default

    if (current.rain > 0)
      return "bg-gradient-to-b from-gray-900 via-blue-800 to-indigo-900"; // Rainy
    if (current.snow > 0)
      return "bg-gradient-to-b from-blue-300 via-blue-500 to-indigo-600"; // Snow
    if (current.thunderstorm)
      return "bg-gradient-to-b from-gray-900 via-purple-900 to-black"; // Thunderstorm

    const hour = new Date().getHours();
    if (hour >= 5 && hour < 8)
      return "bg-gradient-to-b from-orange-500 via-pink-600 to-purple-800"; // Sunrise
    if (hour >= 8 && hour < 17)
      return "bg-gradient-to-b from-sky-500 via-blue-600 to-indigo-700"; // Day
    if (hour >= 17 && hour < 19)
      return "bg-gradient-to-b from-orange-700 via-red-600 to-purple-900"; // Sunset
    if (hour >= 19 || hour < 5)
      return "bg-gradient-to-b from-gray-900 via-indigo-950 to-black"; // Night

    return "bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700"; // fallback
  };

  // Check if it's day or night for animation
  const isDayTime = () => {
    const hour = new Date().getHours();
    return hour >= 6 && hour < 18;
  };

  return (
    <div
      className={`relative min-h-screen max-w-md mx-auto flex flex-col items-center py-5 text-white px-4 overflow-hidden ${getBackgroundClass()}`}
    >
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {/* Sun/Moon animation based on time of day */}
        <motion.div
          className={`absolute top-10 right-10 w-24 h-24 ${isDayTime() ? "opacity-90" : "opacity-70"
            }`}
          animate={{
            rotate: isDayTime() ? 60 : 360,
            scale: [1, 1.05, 1],
          }}
          transition={{
            rotate: {
              duration: isDayTime() ? 30 : 60,
              repeat: Infinity,
              ease: "linear",
            },
            scale: { duration: 4, repeat: Infinity },
          }}
        >
          <img
            src={isDayTime() ? Sunny : Night}
            alt={isDayTime() ? "Sun" : "Moon"}
            className="w-full h-full"
          />
        </motion.div>

        {/* Floating clouds */}
        <motion.div
          className="absolute top-20 left-5 w-16 h-16 opacity-40"
          animate={{ x: [0, 20, 0], y: [0, -10, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
        >
          <img src={Cloudy} alt="Cloud" className="w-full h-full" />
        </motion.div>

        {/* Additional floating elements */}
        <motion.div
          className="absolute bottom-10 right-5 w-12 h-12 opacity-20"
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        >
          <img src={Cloudy} alt="Cloud" className="w-full h-full" />
        </motion.div>
      </div>

      <h1 className="text-3xl font-bold mb-5 text-white">Weather Forcast</h1>

      {/* search Div */}
      <WeatherSearch />
      {/* search Div */}

      {/* Loading or error */}
      <Loader Loading={weather.loading} error={weather.error} />
      {/* Loading or error */}

      {/* weather Card information */}
      <WeatherCard Weather={weather} />
      {/* weather Card information */}

      {/* ✅ Tabs and Forecast only when data available */}
      {!weather.loading && !weather.error && weather.current && (
        <>
          {/* Tab Navigation */}
          <TabNav Current={weather} Active={activeTab} setActive={setActiveTab} />
          {/* Tab Navigation */}

          {/* hourly foreCast */}
          <Hourly Active={activeTab} Hourly={weather.hourly} />
          {/* hourly foreCast */}

          {/* Chart Section with Recharts */}
          <Chart Active={activeTab} Hourly={weather.hourly} />
          {/* Chart Section with Recharts */}

          {/* ✅ Daily Forecast */}
          <Weekly Active={activeTab} Daily={weather.daily} />
          {/* ✅ Daily Forecast */}
        </>
      )}
    </div>
  );
};

export default Weather;