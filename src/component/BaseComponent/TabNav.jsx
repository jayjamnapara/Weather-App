import React, { useState } from 'react';
import { motion } from "framer-motion";
import Hourly from './Hourly';

const TabNav = ({ Current, Active, setActive }) => {
    return (
        <>
            {Current && (
                <motion.div
                    className="flex bg-white/20 backdrop-blur-lg rounded-2xl p-1 mt-6 w-full relative z-10"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <button
                        className={`flex-1 py-2 px-4 rounded-xl transition-all ${Active === 'today' ? 'bg-gradient-to-tl from-blue-900/50 via-55% to-sky-900/50' : ''}`}
                        onClick={() => setActive('today')}
                    >
                        Today
                    </button>
                    <button
                        className={`flex-1 py-2 px-4 rounded-xl transition-all ${Active === 'hourly' ? 'bg-gradient-to-tl from-blue-900/50 via-55% to-sky-900/50' : ''}`}
                        onClick={() => setActive("hourly")}
                    >
                        Hourly
                    </button>
                    <button
                        className={`flex-1 py-2 px-4 rounded-xl transition-all ${Active === 'weekly' ? 'bg-gradient-to-tl from-blue-900/50 via-55% to-sky-900/50' : ''}`}
                        onClick={() => setActive("weekly")}
                    >
                        Weekly
                    </button>
                </motion.div>
            )}
        </>
    )
}

export default TabNav