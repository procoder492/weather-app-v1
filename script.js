// API URLS
const geoApiUrl = "https://geocoding-api.open-meteo.com/v1";
const forecastApiUrl = "https://api.open-meteo.com/v1";
const airQualityApiUrl = "https://air-quality-api.open-meteo.com/v1";
const gecodingReverseUrl = "https://nominatim.openstreetmap.org";
const idSelector = (id) => {
  return document.querySelector(`#${id}`);
}
let toastInstance = null;
const searchBtn = idSelector("search-btn");
const searchInput = idSelector("search-input");
const cityName = idSelector("city-name");
const countryName = idSelector("country-name");
const locationContainer = idSelector("location-container");
const currTemp = idSelector("curr-temp");
const currTempUnit = idSelector("curr-temp-unit");
const appTemp = idSelector("app-temp");
const appTempUnit = idSelector("app-temp-unit");
const wIcons = idSelector("w-icons");
const wCondition = idSelector("w-condition");
const hSpan = idSelector("h-span");
const humidity = idSelector("humidity");
const unitHumidity = idSelector("unit-humidity");
const wSpan = idSelector("w-span");
const wind = idSelector("wind");
const unitWind = idSelector("unit-wind");
const aqiStatus = idSelector("aqi-status");
const aqiIndex = idSelector("aqi-index");
const aqiAdvice = idSelector("aqi-advice");

import Toastify from "toastify-js"
import "toastify-js/src/toastify.css"

const toastifyHelper = (text, bgColor) => {
  if (toastInstance) {
    toastInstance.hideToast()
  }
  toastInstance = Toastify({
    text: text,
    duration: 4000,
    gravity: "top",
    position: "center",

    style: {
      background: bgColor,
      color: "#fff",
      borderRadius: "12px",
    },
  })
  toastInstance.showToast();
}


const weatherIcons = {
  // Clear
  clearDay: "/icons/weather/clear-day.svg",
  clearNight: "/icons/weather/clear-night.svg",

  // Cloudy
  cloudy1Day: "/icons/weather/cloudy-1-day.svg",
  cloudy1Night: "/icons/weather/cloudy-1-night.svg",

  cloudy2Day: "/icons/weather/cloudy-2-day.svg",
  cloudy2Night: "/icons/weather/cloudy-2-night.svg",

  cloudy3Day: "/icons/weather/cloudy-3-day.svg",
  cloudy3Night: "/icons/weather/cloudy-3-night.svg",

  cloudy: "/icons/weather/cloudy.svg",

  // Dust / Fog / Haze
  dust: "/icons/weather/dust.svg",

  fogDay: "/icons/weather/fog-day.svg",
  fogNight: "/icons/weather/fog-night.svg",
  fog: "/icons/weather/fog.svg",

  hazeDay: "/icons/weather/haze-day.svg",
  hazeNight: "/icons/weather/haze-night.svg",
  haze: "/icons/weather/haze.svg",

  // Frost
  frostDay: "/icons/weather/frost-day.svg",
  frostNight: "/icons/weather/frost-night.svg",
  frost: "/icons/weather/frost.svg",

  // Rain
  rainy1Day: "/icons/weather/rainy-1-day.svg",
  rainy1Night: "/icons/weather/rainy-1-night.svg",
  rainy1: "/icons/weather/rainy-1.svg",

  rainy2Day: "/icons/weather/rainy-2-day.svg",
  rainy2Night: "/icons/weather/rainy-2-night.svg",
  rainy2: "/icons/weather/rainy-2.svg",

  rainy3Day: "/icons/weather/rainy-3-day.svg",
  rainy3Night: "/icons/weather/rainy-3-night.svg",
  rainy3: "/icons/weather/rainy-3.svg",

  // Snow
  snowy1Day: "/icons/weather/snowy-1-day.svg",
  snowy1Night: "/icons/weather/snowy-1-night.svg",
  snowy1: "/icons/weather/snowy-1.svg",

  snowy2Day: "/icons/weather/snowy-2-day.svg",
  snowy2Night: "/icons/weather/snowy-2-night.svg",
  snowy2: "/icons/weather/snowy-2.svg",

  snowy3Day: "/icons/weather/snowy-3-day.svg",
  snowy3Night: "/icons/weather/snowy-3-night.svg",
  snowy3: "/icons/weather/snowy-3.svg",

  // Thunderstorms
  isolatedThunderstormsDay: "/icons/weather/isolated-thunderstorms-day.svg",
  isolatedThunderstormsNight: "/icons/weather/isolated-thunderstorms-night.svg",
  isolatedThunderstorms: "/icons/weather/isolated-thunderstorms.svg",

  scatteredThunderstormsDay: "/icons/weather/scattered-thunderstorms-day.svg",
  scatteredThunderstormsNight: "/icons/weather/scattered-thunderstorms-night.svg",
  scatteredThunderstorms: "/icons/weather/scattered-thunderstorms.svg",

  thunderstorms: "/icons/weather/thunderstorms.svg",
  severeThunderstorm: "/icons/weather/severe-thunderstorm.svg",

  // Storms
  hurricane: "/icons/weather/hurricane.svg",
  tropicalStorm: "/icons/weather/tropical-storm.svg",
  tornado: "/icons/weather/tornado.svg",

  // Wind
  wind: "/icons/weather/wind.svg",

  // Mix
  rainAndSleetMix: "/icons/weather/rain-and-sleet-mix.svg",
  rainAndSnowMix: "/icons/weather/rain-and-snow-mix.svg",
  snowAndSleetMix: "/icons/weather/snow-and-sleet-mix.svg",

  // Hail
  hail: "/icons/weather/hail.svg",
};
const getWeatherInfo = (weather_code, is_day) => {

  let icon;
  let name;

  if (is_day) {

    switch (weather_code) {

      case 0:
        icon = weatherIcons.clearDay;
        name = "Sunny";
        break;

      case 1:
      case 2:
      case 3:
        icon = weatherIcons.cloudy2Day;
        name = "Partly Cloudy";
        break;

      case 45:
      case 48:
        icon = weatherIcons.fogDay;
        name = "Foggy";
        break;

      case 51:
      case 53:
      case 55:
        icon = weatherIcons.rainy1Day;
        name = "Drizzle";
        break;

      case 61:
      case 63:
      case 65:
        icon = weatherIcons.rainy2Day;
        name = "Rainy";
        break;

      case 71:
      case 73:
      case 75:
        icon = weatherIcons.snowy2Day;
        name = "Snowy";
        break;

      case 95:
        icon = weatherIcons.thunderstorms;
        name = "Thunderstorm";
        break;

      case 96:
      case 99:
        icon = weatherIcons.severeThunderstorm;
        name = "Severe Storm";
        break;

      default:
        icon = weatherIcons.cloudy;
        name = "Cloudy";
    }

  } else {

    switch (weather_code) {

      case 0:
        icon = weatherIcons.clearNight;
        name = "Clear Night";
        break;

      case 1:
      case 2:
      case 3:
        icon = weatherIcons.cloudy2Night;
        name = "Cloudy Night";
        break;

      case 45:
      case 48:
        icon = weatherIcons.fogNight;
        name = "Foggy Night";
        break;

      case 51:
      case 53:
      case 55:
        icon = weatherIcons.rainy1Night;
        name = "Drizzle";
        break;

      case 61:
      case 63:
      case 65:
        icon = weatherIcons.rainy2Night;
        name = "Rainy";
        break;

      case 71:
      case 73:
      case 75:
        icon = weatherIcons.snowy2Night;
        name = "Snowy";
        break;

      case 95:
        icon = weatherIcons.thunderstorms;
        name = "Thunderstorm";
        break;

      case 96:
      case 99:
        icon = weatherIcons.severeThunderstorm;
        name = "Severe Storm";
        break;

      default:
        icon = weatherIcons.cloudy;
        name = "Cloudy";
    }
  }

  return { icon, name };
};

const aqiLevel = (aqi_val) => {
  if (aqi_val <= 0 && aqi_val <= 50) {
    return {
      value: aqi_val,
      category: "Good",
      color: "bg-emerald-500/15 border-emerald-400/30  text-emerald-300",
      text_color: "text-emerald-300",
      advice: "Air quality is satisfactory poses little to no health risk."
    }
  } else if (aqi_val <= 100) {
    return {
      value: aqi_val,
      category: "Moderate",
      color: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
      text_color: "text-emerald-300",
      advice: "Air quality is acceptable, though unusually sensitive people may experience minor breathing discomfort."
    }
  } else if (aqi_val <= 150) {
    return {
      value: aqi_val,
      category: "Unhealthy",
      color: "bg-orange-500/15 border-orange-400/30 text-orange-300",
      text_color: "text-orange-300",
      advice: "Sensitive individuals (like those with asthma or heart conditions) immediately feel health effects."
    }
  } else if (aqi_val <= 200) {
    return {
      value: aqi_val,
      category: "Unhealthy",
      color: "bg-red-500/15 border-red-400/30 text-red-300",
      text_color: "text-red-300",
      advice: "Everyone may begin to experience throat irritation or difficulty breathing; prolonged outdoor exertion should be limited."
    }
  }
  else if (aqi_val <= 300) {
    return {
      value: aqi_val,
      category: "Very Unhealthy",
      color: "bg-purple-500/15 border-purple-400/30 text-purple-300",
      text_color: "text-purple-300",
      advice: "Health warnings of emergency conditions. Active children and adults, and people with respiratory disease, should avoid all outdoor exertion."
    }
  } else {
    return {
      value: aqi_val,
      category: "Hazardous",
      color: "bg-rose-500/15 border-rose-400/30 text-rose-300",
      text_color: "text-rose-300",
      advice: "Health warnings of emergency conditions; everyone is more likely to be affected. Avoid all outdoor activities."
    }
  }
}
const geocodeCity = async (cityName) => {
  try {
    const response = await fetch(
      `${geoApiUrl}/search?name=${cityName}&count=1&language=en&format=json`
    );
    const data = await response.json();
    if (!data.results?.length) {
      throw new Error("City not found");
    }
    const { name, latitude, longitude, country } = data.results[0];
    return {
      name,
      latitude,
      longitude,
      country,
    };
  } catch (error) {
    console.error("Geocoding Error:", error.message);
    toastifyHelper("City not found", "#ef4444");
    return null;
  }
};


const forecast = async (lat, lon) => {
  try {
    const [weatherRes, airRes] = await Promise.all([
      fetch(
        `${forecastApiUrl}/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,weather_code`
      ),
      fetch(
        `${airQualityApiUrl}/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`
      ),
    ]);

    const weatherData = await weatherRes.json();
    const airData = await airRes.json();

    if (!weatherData?.current || !airData?.current) {
      throw new Error("Weather or Air Quality data not found");
    }

    const {
      temperature_2m,
      relative_humidity_2m,
      apparent_temperature,
      is_day,
      wind_speed_10m,
      weather_code,
    } = weatherData.current;

    const {
      temperature_2m: temp_unit,
      relative_humidity_2m: humidity_unit,
      apparent_temperature: app_temp_unit,
      wind_speed_10m: wind_unit,
    } = weatherData.current_units;

    const { us_aqi } = airData.current;

    return {
      current_weather: {
        temperature_2m,
        relative_humidity_2m,
        apparent_temperature,
        is_day,
        wind_speed_10m,
        weather_code,
      },
      units: {
        temperature_2m: temp_unit,
        relative_humidity_2m: humidity_unit,
        apparent_temperature: app_temp_unit,
        wind_speed_10m: wind_unit,
      },
      airQuality: us_aqi,
    };

  } catch (error) {
    console.error("Forecast Error:", error.message);
    return null;
  }
};

const getWeatherByCity = async (cityName) => {
  try {
    if (!cityName) throw new Error("City is required");

    const geo = await geocodeCity(cityName);
    if (!geo) throw new Error("City not found");

    const weather = await forecast(geo.latitude, geo.longitude);
    if (!weather) throw new Error("Weather fetch failed");

    return {
      location: geo,
      weather,
    };

  } catch (error) {
    console.error("getWeatherByCity", error.message);
    return null;
  }
};


const App = async (cityName) => {
  try {
    if (!cityName) throw new Error("City is required");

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
// DOM
function renderLocation(location) {
  locationContainer.classList.remove("text-primary");
  locationContainer.classList.add("text-text-secondary");

  cityName.textContent = location?.name;
  countryName.textContent = `, ${location?.country}`;
}
function renderTemperature(currentWeather, units) {
  currTemp.classList.add("text-white");

  currTemp.textContent = Math.round(
    currentWeather?.temperature_2m
  );

  currTempUnit.textContent = units?.temperature_2m;

  appTemp.textContent = Math.round(
    currentWeather?.apparent_temperature
  );

  appTempUnit.textContent =
    units?.apparent_temperature;
}

function renderWeatherCondition(weatherInfo) {
  wIcons.src = weatherInfo?.icon;
  wCondition.textContent = weatherInfo?.name;
}
function renderHumidity(currentWeather, units) {
  hSpan.classList.add("text-white");

  humidity.textContent =
    currentWeather?.relative_humidity_2m;

  unitHumidity.textContent =
    units?.relative_humidity_2m;
}
function renderWind(currentWeather, units) {
  wSpan.classList.add("text-white");

  wind.textContent =
    currentWeather?.wind_speed_10m;

  unitWind.textContent =
    units?.wind_speed_10m;
}

function renderAQI(airQualityInfo) {
  aqiAdvice.textContent = airQualityInfo?.advice;

  aqiStatus.innerHTML = `
        <span class="px-3 py-1 rounded-full text-xs font-bold ${airQualityInfo?.color} shadow-sm">
            ${airQualityInfo?.category}
        </span>
    `;

  aqiIndex.classList.remove(
    "text-emerald-300",
    "text-orange-300",
    "text-red-300",
    "text-purple-300",
    "text-rose-300"
  );

  aqiIndex.classList.add(
    airQualityInfo?.text_color
  );

  aqiIndex.textContent =
    airQualityInfo?.value;
}

function renderWeather(data) {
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

//  Event Listner
const handlerSearch = async () => {
  const val = searchInput.value.trim().toLowerCase();
  searchBtn.disabled = true
  try {
    if (!val) {
      toastifyHelper("Please enter a city name", "#ef4444")
      return;
    }
    const response = await App(val);
    if (!response) {
      throw new Error("Data not found");
    }
    searchBtn.disabled = false;

    toastifyHelper("Weather Fetched", "#22c55e")
    searchInput.value = "";
    validateData(response);
    renderWeather(response);

  } catch (error) {
    console.log("App Error", error.message);
    searchBtn.disabled = false;
    searchInput.value = "";
    return null;

  }

}
searchInput.addEventListener("click", () => {
  searchBtn.disabled = false;
})

searchBtn.addEventListener("click", handlerSearch);

const gecodingReverseApi = async (lat, long) => {
  try {
    const gecodingRes = await fetch(`${gecodingReverseUrl}/reverse?lat=${lat}&lon=${long}&format=json`);
    const data = await gecodingRes.json();
    if (!data) {
      throw new Error("GecodingReverseApi Error");
    }
    const city = data?.address?.city;
    const response = await App(city);
    if (!response) {
      throw new Error("App Error");
    }
    validateData(response);
    renderWeather(response);
  } catch (error) {
    console.error("GecodingReverse", error.message);
    return null;
  }


}

// Gecoding Location
const currentLocation = (position) => {
  if (!position?.coords) {
    console.error("Location not found");
    return null;
  }
  const lat = position?.coords?.latitude;
  const long = position?.coords?.longitude;
  gecodingReverseApi(lat, long);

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

