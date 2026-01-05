const axios = require('axios');

// REST Countries API config
const BASE_URL = 'https://restcountries.com/v3.1/alpha/';

// Fetch country data by code
exports.fetchCountryByCode = async (code) => {
  try {
    const response = await axios.get(`${BASE_URL}${code}`);
    const data = response.data[0];
    return {
      name: data.name.common,
      official: data.name.official,
      capital: data.capital ? data.capital[0] : null,
      region: data.region,
      subregion: data.subregion,
      population: data.population,
      flag: data.flags.svg,
      languages: data.languages,
      currencies: data.currencies
    };
  } catch (err) {
    if (err.response && err.response.status === 404) {
      const error = new Error('Country not found');
      error.status = 404;
      throw error;
    }
    throw err;
  }
};
