const express = require('express');
const path = require('path');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const weatherRoutes = require('./routes/weather');
const countryRoutes = require('./routes/country');
const sunRoutes = require('./routes/sun');

const app = express();

app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/weather', weatherRoutes);
app.use('/api/extra/country', countryRoutes);
app.use('/api/extra/sun', sunRoutes);

app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
