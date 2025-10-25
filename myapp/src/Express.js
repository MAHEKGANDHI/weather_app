const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = '9ce23447d5d8ca3508feea5ba8550daa'; // Replace with your real OpenWeatherMap API key

app.use(cors());

app.get('/weather/:city', async (req, res) => {
    const city = req.query.city;
    if (!city) {
        return res.status(400).json({ error: 'City parameter is required' });
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    try {
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        if (error.response) {
            // API responded with error (e.g., city not found, invalid key)
            console.error('API error:', error.response.status, error.response.data);
            res.status(error.response.status).json({ error: 'City not found or API error', details: error.response.data });
        } else {
            // Something else failed (network, code, etc)
            console.error('Request failed:', error.message);
            res.status(500).json({ error: 'Server error', details: error.message });
        }
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
