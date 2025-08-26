import React from 'react'
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Area,
    AreaChart
} from 'recharts';
import { motion } from "framer-motion"

const Chart = ({ Active, Hourly}) => {

    // Prepare chart data for Recharts
    const getChartData = () => {
        if (!Hourly || Hourly.time.length === 0) return [];

        return Hourly.time.slice(0, 12).map((time, idx) => ({
            time: new Date(time).getHours() + ':00',
            temperature: Hourly.temperature_2m[idx],
            humidity: Hourly.relative_humidity_2m[idx]
        }));
    };

    // Custom tooltip for the chart
    const CustomTooltip = ({ Active, payload, label }) => {
        if (Active && payload && payload.length) {
            return (
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <p className="text-gray-800 font-semibold">{label}</p>
                    <p className="text-red-500">Temp: {payload[0].value}°C</p>
                    {payload[1] && <p className="text-blue-500">Humidity: {payload[1].value}%</p>}
                </div>
            );
        }
        return null;
    };

    return (
        <>
            {Active === 'hourly' && Hourly && (
                <motion.div
                    className="bg-white/20 backdrop-blur-lg rounded-3xl p-5 mt-6 w-full relative z-10 border border-white/20"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <h3 className="text-xl font-semibold mb-4 text-center">12-Hour Forecast</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={getChartData()}
                                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.3)" />
                                <XAxis
                                    dataKey="time"
                                    stroke="rgba(255,255,255,0.8)"
                                    fontSize={12}
                                />
                                <YAxis
                                    stroke="rgba(255,255,255,0.8)"
                                    fontSize={12}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                                <Area
                                    type="monotone"
                                    dataKey="temperature"
                                    stroke="#ff930f"
                                    fill="url(#colorTemp)"
                                    fillOpacity={0.4}
                                    name="Temperature (°C)"
                                    strokeWidth={2}
                                />
                                <defs>
                                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#FD5B5B" stopOpacity={0.9} />
                                        <stop offset="100%" stopColor="#FF930F" stopOpacity={0.7} />
                                    </linearGradient>
                                </defs>
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            )}
        </>
    )
}

export default Chart