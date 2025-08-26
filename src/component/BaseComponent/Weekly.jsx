import React from 'react';
import { motion } from "framer-motion";

const Weekly = ({ Active, Daily }) => {
    return (
        <>
            {Active === 'weekly' && Daily && (
                <motion.div
                    className="bg-white/20 backdrop-blur-lg rounded-3xl p-5 mt-6 w-full relative z-10 border border-white/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <h3 className="text-xl font-semibold mb-4">5-Day Forecast</h3>
                    <div className="space-y-3">
                        {Daily.time.slice(0, 5).map((day, idx) => (
                            <motion.div
                                key={day}
                                className="flex items-center justify-between bg-white/20 rounded-2xl p-4"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="flex-1">
                                    <p className="font-medium">
                                        {new Date(day).toLocaleDateString("en-US", { weekday: "long" })}
                                    </p>
                                    <p className="text-sm text-white/80">
                                        {new Date(day).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold">
                                        {Daily.temperature_2m_max[idx]}° / {Daily.temperature_2m_min[idx]}°
                                    </p>
                                    <p className="text-xs text-white/80">
                                        🌅 {Daily.sunrise[idx].split("T")[1]} | 🌇 {Daily.sunset[idx].split("T")[1]}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </>
    )
}

export default Weekly