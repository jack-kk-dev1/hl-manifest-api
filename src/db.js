'use strict';

const { Pool } = require('pg');

// The pool only connects when a query runs, so the app starts without a database.
module.exports = new Pool({ connectionString: process.env.DATABASE_URL });
