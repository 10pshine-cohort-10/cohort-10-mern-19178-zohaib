const express = require('express');
const pinoHttp = require('pino-http');
const logger = require('./config/logger');

const app = express();


app.use(pinoHttp({ logger }));
app.use(express.json());


app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;