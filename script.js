// Api URLs
import {
  geoApiUrl,
  forecastApiUrl,
  airQualityApiUrl,
  geocodingReverseUrl
} from "./js/apiUrl.js";


// dom 
import {
  searchBtn,
  searchInput,
  cityName,
  countryName,
  locationContainer,
  currTemp,
  currTempUnit,
  appTemp,
  appTempUnit,
  wIcons,
  wCondition,
  hSpan,
  humidity,
  unitHumidity,
  wSpan,
  wind,
  unitWind,
  aqiStatus,
  aqiIndex,
  aqiAdvice
} from "./js/dom.js";


// toastify 
import {
  toastifyHelper
} from "./js/utils/toastifyHelper.js";


// getWeatherInfo
import { getWeatherInfo } from "./js/utils/getWeatherInfo.js";
// Aqi Level
import { aqiLevel } from "./js/utils/aqiLevel.js";



// gecode fetch
import { geocodeCity } from "./js/services/geocode.js";

// forecast fetch
import { forecast } from "./js/services/forecast.js";

// getWeatherByCity
import { getWeatherByCity } from "./js/services/getWeatherByCity.js";


// renderWeather
import { renderAQI, renderHumidity, renderLocation, renderTemperature, renderWeatherCondition, renderWind } from "./js/components/renderWeather.js";

//  Gecoding Reverse URL
import { gecodingReverseApi } from "./js/services/gecodingReverse.js";
const renderWeather = (data) => {
  const {
    current_weather,
    location,
    units,
    weather_info,
    airQuality_info,
  } = data;

  renderLocation(location);

  renderTemperature(current_weather, units);

  renderWeatherCondition(weather_info);

  renderHumidity(current_weather, units);

  renderWind(current_weather, units);

  renderAQI(airQuality_info);
}

const App = async (cityName) => {
  try {
    const data = await getWeatherByCity(cityName);

    if (!data) throw new Error("Data not found");

    const { location, weather } = data;

    if (!location || !weather) {
      throw new Error("Incomplete data received");
    }

    const { current_weather, units, airQuality } = weather;

    if (!current_weather) {
      throw new Error("Weather data missing");
    }

    const code = current_weather.weather_code;
    const isDay = current_weather.is_day;

    return {
      location,
      current_weather,
      units,
      weather_info: getWeatherInfo(code, isDay),
      airQuality_info: aqiLevel(airQuality),
    };

  } catch (error) {
    console.error("App Error:", error.message);
    return null;
  }
};


const validateData = (data) => {
  const { current_weather, location, airQuality_info, weather_info } = data;

  if (
    !Object.keys(current_weather).length ||
    !Object.keys(location).length ||
    !Object.keys(airQuality_info).length ||
    !Object.keys(weather_info).length
  ) {
    throw new Error("Data not found!");
  }
}



//  Event Listner
const handlerSearch = async () => {
  const val = searchInput.value.trim().toLowerCase();
  try {
    const response = await App(val);
    if (!response) {
      throw new Error("Data not found");
    }
    validateData(response);
    renderWeather(response);

  } catch (error) {
    console.error("App Error", error.message);
    return null;

  }

}
searchInput.addEventListener("click", () => {
  searchBtn.disabled = false;
})

searchBtn.addEventListener("click", handlerSearch);



// Gecoding Location
const currentLocation = async (position) => {
  if (!position?.coords) {
    console.error("Location not found");
    return null;
  }
  const lat = position?.coords?.latitude;
  const long = position?.coords?.longitude;
  const city = await gecodingReverseApi(lat, long);
  const response = await App(city);
  if (!response) {
    console.error("Data not found!");
    return;
  }
  validateData(response);
  renderWeather(response);

}
const currentLocationError = (error) => {
  console.error("Location denied");
  console.error(error.message);
}
window.addEventListener("load", async () => {
  try {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        currentLocation,
        currentLocationError
      )
    }
  } catch (error) {
    console.error("Error", error.message);

  }

})

