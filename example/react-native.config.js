const path = require('path');
const pak = require('../package.json');

module.exports = {
  project: {
    ios: {
      sourceDir: './ios',
      automaticPodsInstallation: false,
    },
    android: {
      sourceDir: './android',
    },
  },
};
