
const idSelector = (id) => {
  return document.querySelector(`#${id}`);
}
export const searchBtn = idSelector("search-btn");
export const searchInput = idSelector("search-input");
export const cityName = idSelector("city-name");
export const countryName = idSelector("country-name");
export const locationContainer = idSelector("location-container");
export const currTemp = idSelector("curr-temp");
export const currTempUnit = idSelector("curr-temp-unit");
export const appTemp = idSelector("app-temp");
export const appTempUnit = idSelector("app-temp-unit");
export const wIcons = idSelector("w-icons");
export const wCondition = idSelector("w-condition");
export const hSpan = idSelector("h-span");
export const humidity = idSelector("humidity");
export const unitHumidity = idSelector("unit-humidity");
export const wSpan = idSelector("w-span");
export const wind = idSelector("wind");
export const unitWind = idSelector("unit-wind");
export const aqiStatus = idSelector("aqi-status");
export const aqiIndex = idSelector("aqi-index");
export const aqiAdvice = idSelector("aqi-advice");