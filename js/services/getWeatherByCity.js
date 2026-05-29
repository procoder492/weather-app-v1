import { toastifyHelper } from "../utils/toastifyHelper.js";
import { searchBtn, searchInput } from "../dom.js";
import { geocodeCity } from "../services/geocode.js";
import { forecast} from "../services/forecast.js";
export const getWeatherByCity = async (cityName) => {
    searchBtn.disabled = true
    console.log(cityName);
    

    try {
        if (!cityName.trim()) {
            toastifyHelper("Please enter a city name", "#ef4444")
            throw new Error("City is required");
        }

        const geo = await geocodeCity(cityName);
        if (!geo) {
            toastifyHelper("City not found", "#ef4444")
            throw new Error("City not found")
        };

        const weather = await forecast(geo.latitude, geo.longitude);
        if (!weather) {
            toastifyHelper("Weather fetch failed", "#ef4444")
            throw new Error("Weather fetch failed");
        }
        toastifyHelper("Weather Fetched", "#22c55e")
        searchInput.value = "";

        searchBtn.disabled = false;
        return {
            location: geo,
            weather,
        };

    } catch (error) {
        console.error("getWeatherByCity", error.message);
        searchInput.value = "";
        return null;
    }
};