import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion"
import { useDispatch } from "react-redux"
import { fetchWeatherByCity } from '../../redux/WeatherSlice';
import { FaSearchengin } from 'react-icons/fa6';

const WeatherSearch = () => {
    const [city, setCity] = useState("");
    const dispatch = useDispatch()

    useEffect(()=>{
        if(navigator.geolocation){
            (pos)=>{
                dispatch(
                    fetchWeatherByCity({
                        lat: pos.coords.latitude,
                        lon: pos.coords.longitude
                    })
                )
            }
        }
    },[dispatch])

    const handleSearch = () => {
        if (city.trim()) {
            dispatch(fetchWeatherByCity(city))
        }
    }

    const handleKeyPress = (e) => {
        if (e.key === "Enter") handleSearch();
    }

    return (
        <motion.div
            className='flex items-center mb-6 w-full relative z-10'
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
        >
            <input
                type='text'
                value={city}
                placeholder='Enter the City.......'
                onChange={(e) => setCity(e.target.value)}
                onKeyPress={handleKeyPress}
                className="px-5 py-3 w-full rounded-2xl bg-white/20 backdrop-blur-[5px] text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-xl pr-12"
            />
            <motion.button
                onClick={handleSearch}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.4)" }}
                whileTap={{ scale: 0.9 }}
                className='absolute right-3 text-xl bg-white/30 py-1.5 px-1.5 backdrop-blur-sm rounded-full'
            >
                <FaSearchengin className='text-white' />
            </motion.button>
        </motion.div>
    )
}

export default WeatherSearch