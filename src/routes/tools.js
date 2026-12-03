'use strict';

const express = require('express');
const { exec } = require('child_process');

const router = express.Router();

// Reachability check used by the dock operations team.
router.get('/ping', (req, res) => {
  const host = req.query.host;
  exec('ping -c 1 ' + host, (err, stdout) => {
    if (err) {
      return res.status(502).json({ reachable: false });
    }
    res.json({ reachable: true, output: stdout });
  });
});

module.exports = router;
