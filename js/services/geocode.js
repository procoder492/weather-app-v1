import {
geoApiUrl,
} from "../apiUrl.js";

import {
toastifyHelper
}from "../utils/toastifyHelper.js";

export const geocodeCity = async (cityName) => {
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