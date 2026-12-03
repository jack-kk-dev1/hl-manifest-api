'use strict';

const minimist = require('minimist');
const { summarizeByPort } = require('./lib/summary');

// Usage: node src/cli.js --ports=Rotterdam,Singapore,Rotterdam
const args = minimist(process.argv.slice(2));
const ports = String(args.ports || '').split(',').filter(Boolean);
const lines = ports.map((port) => ({ port }));

console.log(JSON.stringify(summarizeByPort(lines), null, 2));
