const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

function generateReading() {
    // Simulación con pequeñas variaciones
    const baseTemp = 24;          // °C
    const baseHum = 60;          // %
    const jitter = () => (Math.random() * 2 - 1); // -1..1

    const temperature = +(baseTemp + jitter() * 2).toFixed(1);
    const humidity = +(baseHum + jitter() * 5).toFixed(1);

    // Estado sencillo según rangos
    let status = 'OK';
    if (temperature > 28 || humidity > 80) status = 'Alerta';
    if (temperature < 15 || humidity < 30) status = 'Advertencia';

    return { temperature, humidity, status };
}

const sensors = {
    "SEN-001": { id: "SEN-001", name: "Sensor Planta Baja", latitude: 13.6929, longitude: -89.2182, location: "Planta Baja, Bodega" },
    "SEN-002": { id: "SEN-002", name: "Sensor Laboratorio", latitude: 13.70, longitude: -89.22, location: "Laboratorio Químico" }
};

app.get('/api/sensors/:id', (req, res) => {
    const info = sensors[req.params.id];
    if (!info) return res.status(404).json({ error: 'Sensor no encontrado' });

    const reading = generateReading();
    const timestamp = new Date().toISOString();

    res.json({
        ...info,
        ...reading,
        timestamp
    });

    console.log(`Sensor ${info.id} - Temp: ${reading.temperature}°C, Hum: ${reading.humidity}%, Status: ${reading.status}, Time: ${timestamp}`);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`IoT sim API en http://localhost:${PORT}`));
