document.getElementById('weatherForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const city = document.getElementById('cityInput').value;
  document.getElementById('weatherResult').innerHTML = 'Loading...';
  document.getElementById('countryResult').innerHTML = '';
  document.getElementById('sunResult').innerHTML = '';
  // Track map instance globally
  if (window._leafletMap) {
    window._leafletMap.remove();
    window._leafletMap = null;
  }
  try {
    const weatherRes = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    if (!weatherRes.ok) throw await weatherRes.json();
    const weather = await weatherRes.json();
    document.getElementById('weatherResult').innerHTML = `
      <h2>${weather.city}, ${weather.country}</h2>
      <img src="https://openweathermap.org/img/wn/${weather.weather.icon}@2x.png" alt="icon" />
      <p>${weather.weather.description}</p>
      <ul>
        <li>Temperature: ${weather.temperature}°C (feels like ${weather.feels_like}°C)</li>
        <li>Humidity: ${weather.humidity}%</li>
        <li>Pressure: ${weather.pressure} hPa</li>
        <li>Wind speed: ${weather.wind_speed} m/s</li>
        <li>Coordinates: [${weather.coordinates.lat}, ${weather.coordinates.lon}]</li>
        <li>Rain (last 3h): ${weather.rain_3h !== null ? weather.rain_3h + ' mm' : 'N/A'}</li>
      </ul>
    `;
    // Map
    window._leafletMap = L.map('map').setView([weather.coordinates.lat, weather.coordinates.lon], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(window._leafletMap);
    L.marker([weather.coordinates.lat, weather.coordinates.lon]).addTo(window._leafletMap)
      .bindPopup(`${weather.city}`)
      .openPopup();
    // Country info
    const countryRes = await fetch(`/api/extra/country?code=${weather.country}`);
    if (countryRes.ok) {
      const country = await countryRes.json();
      document.getElementById('countryResult').innerHTML = `
        <h3>Country: ${country.name} (${weather.country})</h3>
        <img src="${country.flag}" alt="flag" style="width:40px;vertical-align:middle;" />
        <ul>
          <li>Official: ${country.official}</li>
          <li>Capital: ${country.capital}</li>
          <li>Region: ${country.region}, ${country.subregion}</li>
          <li>Population: ${country.population.toLocaleString()}</li>
        </ul>
      `;
    }
    // Sun info
    const sunRes = await fetch(`/api/extra/sun?lat=${weather.coordinates.lat}&lon=${weather.coordinates.lon}`);
    if (sunRes.ok) {
      const sun = await sunRes.json();
      document.getElementById('sunResult').innerHTML = `
        <h3>Sunrise & Sunset</h3>
        <ul>
          <li>Sunrise: ${sun.sunrise}</li>
          <li>Sunset: ${sun.sunset}</li>
          <li>Solar Noon: ${sun.solar_noon}</li>
          <li>Day Length: ${sun.day_length}</li>
        </ul>
      `;
    }
  } catch (err) {
    document.getElementById('weatherResult').innerHTML = `<span style="color:red;">${err.error ? err.error.message : 'Error occurred'}</span>`;
    document.getElementById('map').innerHTML = '';
  }
});
