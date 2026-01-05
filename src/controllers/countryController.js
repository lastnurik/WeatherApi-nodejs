const countryService = require('../services/countryService');

// Controller for country info endpoint
exports.getCountryByCode = async (req, res, next) => {
  try {
    const code = req.query.code;
    if (!code) {
      const err = new Error('Country code query parameter is required');
      err.status = 400;
      throw err;
    }
    const countryData = await countryService.fetchCountryByCode(code);
    res.json(countryData);
  } catch (err) {
    next(err);
  }
};
