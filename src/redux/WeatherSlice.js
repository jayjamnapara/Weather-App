import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// fetch weather by city name
export const fetchWeatherByCity = createAsyncThunk(
    "weather/fetchByCity",
    async (city) => {
        // city = ""
        //1. get coordinates 
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City Not Found!");
        }
        const { longitude, latitude, name, country } = geoData.results[0];

        //2. get weather Data 
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,uv_index_clear_sky_max,rain_sum,wind_speed_10m_max,wind_gusts_10m_max&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m,wind_direction_10m,wind_gusts_10m,pressure_msl,surface_pressure&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,surface_pressure,weather_code,uv_index,cloud_cover,is_day&timezone=auto`)
        const weatherData = await weatherRes.json();

        return {
            "city": `${name}, ${country}`,
            ...weatherData,
        };
    }
);

// export const fetchWeatherByCoords = createAsyncThunk( 
//     "weather/fetchByCoords", 
//     async({ lat, lon })=>{ 
//         const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&hourly=temperature_2m,relative_humidity_2m&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,weather_code,is_day&timezone=auto`); 
//         const Data = await res.json(); // Reverse geocoding to get city name 

//         const GeoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en`); 
//         const GeoData = await GeoRes.json(); 
//         return{ 
//             city: GeoData.results?.[0]?.name || "Your Location", 
//             ...Data, 
//         }; 
//     } 
// );

const weatherSlice = createSlice({
    name: "weather",
    initialState: {
        city: "",
        current: null,
        daily: null,
        hourly: null,
        loading: false,
        error:null
    },
    reducers: {},
    extraReducers: (builder) =>{
        builder
            .addCase(fetchWeatherByCity.pending, (state)=>{
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWeatherByCity.fulfilled, (state, action)=>{
                state.loading = false;
                state.city = action.payload.city;
                state.current = action.payload.current;
                state.daily = action.payload.daily;
                state.hourly = action.payload.hourly;
            })
            .addCase(fetchWeatherByCity.rejected, (state, action)=>{
                state.loading = false;
                state.error = action.error.message;
            })

            // .addCase(fetchWeatherByCoords.pending, (state)=>{
            //     state.loading = false;
            //     state.error = null;
            // })
            // .addCase(fetchWeatherByCoords.fulfilled, (state, action)=>{
            //     state.loading = false;
            //     state.city = action.payload.city;
            //     state.current = action.payload.current;
            // })
            // .addCase(fetchWeatherByCoords.rejected, (state, action)=>{
            //     state.loading = false;
            //     state.error = action.error.message;
            // });
    } 
});

export default weatherSlice.reducer;