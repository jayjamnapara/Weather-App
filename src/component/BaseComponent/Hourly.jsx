import React from 'react'
import { motion } from "framer-motion"
import { FaArrowRight, FaTint } from 'react-icons/fa'

const Hourly = ({ Active, Hourly }) => {
    return (
        <>
            {
                Active === "today" && Hourly && (
                    <motion.div
                        className='bg-white/20 backdrop-blur-lg rounded-3xl p-5 mt-6 w-full relative z-10 border border-white/20'
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-xl font-semibold mb-4 flex items-center justify-between">
                            <span>Today's Forecast</span>
                            <span className="text-sm font-normal flex items-center cursor-pointer" onClick={() => setActiveTab('hourly')}>
                                View Chart <FaArrowRight className="ml-1" />
                            </span>
                        </h3>
                        <div className="grid grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-4">
                            {Hourly.time.slice(0, 12).map((time, idx) => (
                                <motion.div
                                    key={idx}
                                    className='flex flex-col items-center bg-white/20 rounded-xl py-3 min-w-[90px]'
                                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                >
                                    <p className="text-sm">{new Date(time).getHours()}:00</p>
                                    <p className="text-lg font-bold my-2">{Hourly.temperature_2m[idx]}°C</p>
                                    <p className="text-xs flex items-center">
                                        <FaTint className="mr-1 text-blue-300" /> {Hourly.relative_humidity_2m[idx]}%
                                    </p>
                                </motion.div>
                            )
                            )}
                        </div>
                    </motion.div>
                )
            }
        </>
    )
}

export default Hourly