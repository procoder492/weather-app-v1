// Api URLs
import {
forecastApiUrl,
airQualityApiUrl,
} from "../apiUrl.js";

export const forecast = async (lat, lon) => {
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