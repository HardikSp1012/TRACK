const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const locationsDb = {}; 

app.post('/api/location', (req, res) => {
    const { lat, lon } = req.body;
    if (!lat || !lon) return res.status(400).json({ error: "Missing location" });

    const id = Math.random().toString(36).substring(2, 8);
    locationsDb[id] = { lat, lon, timestamp: Date.now() };
    res.json({ id });
});

app.get('/api/location/:id', (req, res) => {
    const { id } = req.params;
    const location = locationsDb[id];
    if (!location) return res.status(404).json({ error: "Location not found" });
    res.json(location);
});

// Glitch uses process.env.PORT automatically
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});