const axios = require('axios');

// Sunrise-Sunset API config
const BASE_URL = 'https://api.sunrise-sunset.org/json';

// Fetch sunrise/sunset data by coordinates
exports.fetchSunInfo = async (lat, lon) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        lat,
        lng: lon,
        formatted: 1
      }
    });
    const data = response.data.results;
    return {
      sunrise: data.sunrise,
      sunset: data.sunset,
      solar_noon: data.solar_noon,
      day_length: data.day_length
    };
  } catch (err) {
    throw err;
  }
};
