'use strict';

const app = require('./app');

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`hl-manifest-api listening on port ${port}`);
});
