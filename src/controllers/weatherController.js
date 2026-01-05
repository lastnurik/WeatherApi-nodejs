const weatherService = require('../services/weatherService');

// Controller for weather endpoint
exports.getWeatherByCity = async (req, res, next) => {
  try {
    const city = req.query.city;
    if (!city) {
      const err = new Error('City query parameter is required');
      err.status = 400;
      throw err;
    }
    const weatherData = await weatherService.fetchWeatherByCity(city);
    res.json(weatherData);
  } catch (err) {
    next(err);
  }
};
