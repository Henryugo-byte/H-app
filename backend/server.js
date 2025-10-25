const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let history = []; // store last 50 readings

app.get("/api/health", (req, res) => {
  const heartRate = Math.floor(Math.random() * 60) + 60; // 60-120
  const steps = Math.floor(Math.random() * 5000) + 1000;  // 1000-6000
  const temperature = (Math.random() * 3 + 36).toFixed(1); // 36.0-39.0

  const entry = { heartRate, steps, temperature, timestamp: Date.now() };
  history.push(entry);

  if (history.length > 50) history.shift(); // keep last 50 entries

  res.json(entry);
});

// Optional endpoint to get history
app.get("/api/history", (req, res) => {
  res.json(history);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
