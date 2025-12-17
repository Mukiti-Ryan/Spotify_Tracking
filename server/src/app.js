const express = require('express');
const path = require('path');
const healthRoutes = require('./routes/health.routes');

const app = express();

app.use(express.json());
app.use('/api', healthRoutes);

//serve frontend
app.use(express.static(path.join(__dirname, '../../client/public')));

module.exports = app;