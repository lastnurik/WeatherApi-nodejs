# Weather App

## Setup Instructions

1. Clone the repository or copy the project files.
2. Run `npm install` to install dependencies.
3. Get an API key from [OpenWeatherMap](https://openweathermap.org/api) and set it in `src/services/weatherService.js` (replace `YOUR_OPENWEATHER_API_KEY`).
4. Start the server with `npm start`.
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

- `GET /api/weather?city=Astana` — Get weather info for a city
- `GET /api/extra/country?code=KZ` — Get country info by country code
- `GET /api/extra/sun?lat=51.1694&lon=71.4491` — Get sunrise/sunset info by coordinates

## Project Structure

- `src/controllers/` — Route handlers
- `src/services/` — API logic
- `src/routes/` — Express routers
- `src/middlewares/` — Logger and error handler
- `src/public/` — Frontend files

## Design Decisions
- All API calls and data processing are server-side (Node.js/Express)
- Client only fetches from server endpoints
- Responsive UI with map (Leaflet.js)
- Clean separation of concerns

## Dependencies
- express
- axios
- leaflet (CDN in frontend)

---

**Author:** Your Name
