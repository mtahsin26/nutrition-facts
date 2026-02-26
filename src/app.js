const express = require('express');
const app = express();

app.use(express.json());

// Routes
const nutritionRoutes = require('./routes/nutrition');
app.use('/api', nutritionRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
