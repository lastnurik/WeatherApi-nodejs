const axios = require('axios');

// OpenWeather API config
const OPENWEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY'; // Replace with your actual API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Fetch weather data by city name

exports.fetchWeatherByCity = async (city) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: OPENWEATHER_API_KEY,
        units: 'metric'
      }
    });
    const data = response.data;
    return {
      city: data.name,
      country: data.sys.country,
      coordinates: data.coord,
      temperature: data.main.temp,
      feels_like: data.main.feels_like,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      weather: {
        description: data.weather[0].description,
        icon: data.weather[0].icon
      },
      wind_speed: data.wind.speed,
      rain_3h: data.rain ? data.rain['3h'] : null
    };
  } catch (err) {
    if (err.response && err.response.status === 404) {
      const error = new Error('City not found');
      error.status = 404;
      throw error;
    }
    throw err;
  }
};
