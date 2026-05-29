
// weather icons
import{
weatherIcons
}from "../config/weatherIcons.js";
export const getWeatherInfo = (weather_code, is_day) => {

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