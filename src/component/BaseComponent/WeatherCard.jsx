import React from 'react'
import { motion } from "framer-motion"

// Import weather images
import Sunny from "../Image/sun-Cloud.png";
import Cloudy from "../Image/bright-sun-and-cloudy-sky.png";
import Rainy from "../Image/Rainy-Sky.png";
import Snowy from "../Image/Snows.png";
import Thunderstorm from "../Image/thunderstorm.png";
import Sunrise from "../Image/sunrise.png";
import Sunset from "../Image/sunset.png";
import Night from "../Image/moon.png";
import { FaTemperatureHigh, FaTint, FaWind } from 'react-icons/fa';

const WeatherCard = ({ Weather }) => {
    let current = Weather.current

    // ✅ Get weather image based on conditions
    const getWeatherImage = () => {
        if (!current) return Sunny;

        if (current.rain > 0) return Rainy;
        if (current.snow > 0) return Snowy;
        if (current.thunderstorm) return Thunderstorm;

        if (current.cloud_cover >= 70) return Cloudy;

        const hour = new Date().getHours();
        if (hour >= 5 && hour < 8) return Sunrise;
        if (hour >= 17 && hour < 19) return Sunset;
        if (hour >= 19 || hour < 5) return Night;

        return Sunny;
    };

    // ✅ Get weather description
    const getWeatherDescription = () => {
        if (!current) return "Clear sky";

        if (current.rain > 0) return "Rainy";
        if (current.snow > 0) return "Snowy";
        if (current.thunderstorm) return "Thunderstorm";

        if (current.cloud_cover >= 70) return "Cloudy";
        if (current.cloud_cover >= 30) return "Partly cloudy";

        const hour = new Date().getHours();
        if (hour >= 5 && hour < 8) return "Sunrise";
        if (hour >= 17 && hour < 19) return "Sunset";
        if (hour >= 19 || hour < 5) return "Clear night";

        return "Sunny";
    };

    return (
        <>
            {
                current && (
                    <motion.div
                        className="bg-white/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl w-full max-w-md text-center relative z-10 hover:border-4 hover:border-white/50 transition-all duration-150"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className='text-2xl font-bold mb-2'>{Weather.city}</h2>
                        <p className='text-sm text-white/80'>{new Date().toLocaleDateString('en-US', { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
                        <motion.div
                            className='flex items-center justify-center my-4'
                            initial={{ opacity: 0, rotate: -180 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            transition={{ type: "Spring", stiffness: 200, delay: 0.6 }}
                        >
                            <img src={getWeatherImage()} alt="weather condition" className="w-32 h-32 object-contain drop-shadow-2xl" />
                        </motion.div>
                        <p className='text-lg font-medium mb-2 capitalize'>
                            {getWeatherDescription()}
                        </p>
                        <p className='text-6xl font-extrabold mb-4'>{Math.round(current.temperature_2m)}°C</p>
                        <div className='grid grid-cols-3 gap-4 mb-5'>
                            <div className='bg-white/20 rounded-2xl p-3'>
                                <FaTint className="mx-auto text-blue-300 text-xl" />
                                <p className='mt-1'>{current.relative_humidity_2m}%</p>
                                <p className='mt-1'>Humidity</p>
                            </div>
                            <div className='bg-white/20 rounded-2xl p-3'>
                                <FaWind className="mx-auto text-blue-300 text-xl" />
                                <p className='mt-1'>{current.wind_speed_10m}Km/h</p>
                                <p className='mt-1'>Wind</p>
                            </div>
                            <div className='bg-white/20 rounded-2xl p-3'>
                                <FaTemperatureHigh className="mx-auto text-blue-300 text-xl" />
                                <p className="mt-1">Feels like {Math.round(current.temperature_2m)}°</p>
                                <p className="text-xs text-white/80">Feels Like</p>
                            </div>
                        </div>

                        {current.rain > 0 && (
                            <div className="bg-blue-500/30 rounded-2xl p-3 mb-3">
                                <p className="text-lg">Rain: {current.rain}mm</p>
                            </div>
                        )}
                        {current.snow > 0 && (
                            <div className="bg-blue-400/30 rounded-2xl p-3 mb-3">
                                <p className="text-lg">Snow: {current.snow}cm</p>
                            </div>
                        )}
                    </motion.div>
                )
            }
        </>
    )
}

export default WeatherCard