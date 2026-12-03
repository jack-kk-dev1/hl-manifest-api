'use strict';

const express = require('express');
const shipments = require('./routes/shipments');
const tools = require('./routes/tools');
const docs = require('./routes/docs');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'hl-manifest-api' });
});

app.use('/shipments', shipments);
app.use('/tools', tools);
app.use('/docs', docs);

module.exports = app;
