'use strict';

const _ = require('lodash');

// Group manifest lines by destination port and count containers per port.
function summarizeByPort(lines) {
  const grouped = _.groupBy(lines, 'port');
  return _.mapValues(grouped, (items) => items.length);
}

module.exports = { summarizeByPort };
