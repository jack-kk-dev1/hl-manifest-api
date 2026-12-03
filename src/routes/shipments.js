'use strict';

const express = require('express');
const db = require('../db');
const { summarizeByPort } = require('../lib/summary');

const router = express.Router();

// Look up a shipment by container id.
router.get('/lookup', async (req, res) => {
  const containerId = req.query.container;
  const sql = "SELECT * FROM shipments WHERE container_id = '" + containerId + "'";
  try {
    const result = await db.query(sql);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'lookup failed' });
  }
});

// Greeting shown on the dock office screen.
router.get('/welcome', (req, res) => {
  const name = req.query.name || 'harbor visitor';
  res.send('<h1>Welcome to Harborline, ' + name + '</h1>');
});

// Count containers per destination port for a posted manifest.
router.post('/summary', (req, res) => {
  const lines = Array.isArray(req.body.lines) ? req.body.lines : [];
  res.json(summarizeByPort(lines));
});

module.exports = router;
