export const aqiLevel = (aqi_val) => {
  if ( aqi_val <= 50) {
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