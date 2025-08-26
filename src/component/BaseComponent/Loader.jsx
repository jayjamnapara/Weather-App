import React from 'react'
import { motion } from "framer-motion"

const Loader = ({ Loading, error }) => {

    return (
        <>
            {/* Loading / Error */}
            {Loading && (
                <motion.div
                    className="relative z-10 w-full flex justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 w-full max-w-md text-center">
                        <div className="flex justify-center">
                            <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <p className="mt-4 text-lg">Loading weather data...</p>
                    </div>
                </motion.div>
            )}

            {error && (
                <motion.div
                    className="relative z-10 w-full"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="bg-red-500/30 backdrop-blur-lg rounded-2xl p-4 text-center">
                        <p className="text-red-200 font-semibold">{error}</p>
                    </div>
                </motion.div>
            )}
        </>
    )
}

export default Loader