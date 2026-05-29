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
} from "../dom.js";
// DOM
export function renderLocation(location) {
  locationContainer.classList.remove("text-primary");
  locationContainer.classList.add("text-text-secondary");

  cityName.textContent = location?.name;
  countryName.textContent = `, ${location?.country}`;
}
export function renderTemperature(currentWeather, units) {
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

export function renderWeatherCondition(weatherInfo) {
  wIcons.src = weatherInfo?.icon;
  wCondition.textContent = weatherInfo?.name;
}
export function renderHumidity(currentWeather, units) {
  hSpan.classList.add("text-white");

  humidity.textContent =
    currentWeather?.relative_humidity_2m;

  unitHumidity.textContent =
    units?.relative_humidity_2m;
}
export function renderWind(currentWeather, units) {
  wSpan.classList.add("text-white");

  wind.textContent =
    currentWeather?.wind_speed_10m;

  unitWind.textContent =
    units?.wind_speed_10m;
}

export function renderAQI(airQualityInfo) {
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