const express = require('express');
const path = require('path');
const meRoutes = require('./routes/me.routes');
const authRoutes = require('./routes/auth.routes');
const healthRoutes = require('./routes/health.routes');

const app = express();

app.use(express.json());
app.use('/api', healthRoutes);
app.use(authRoutes);
app.use(meRoutes);

//serve frontend
app.use(express.static(path.join(__dirname, '../../client/public')));

module.exports = app;