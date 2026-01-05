const sunService = require('../services/sunService');

// Controller for sunrise/sunset endpoint
exports.getSunInfo = async (req, res, next) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      const err = new Error('Latitude and longitude query parameters are required');
      err.status = 400;
      throw err;
    }
    const sunData = await sunService.fetchSunInfo(lat, lon);
    res.json(sunData);
  } catch (err) {
    next(err);
  }
};
