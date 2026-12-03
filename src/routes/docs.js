'use strict';

const express = require('express');
const path = require('path');

const router = express.Router();
const DOCS_DIR = path.join(__dirname, '..', '..', 'public', 'docs');

// Download a customs document by file name.
router.get('/download', (req, res) => {
  const file = req.query.file;
  res.sendFile(path.join(DOCS_DIR, file));
});

module.exports = router;
