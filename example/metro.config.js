const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');
const pak = require('../package.json');

const root = path.resolve(__dirname, '..');
const modules = Object.keys(pak.peerDependencies || {});

const escapeRegExp = str =>
  str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const config = {
  projectRoot: __dirname,
  watchFolders: [root],

  resolver: {
    blockList: [
      ...modules.map(
        m =>
          new RegExp(
            `^${escapeRegExp(path.join(root, 'node_modules', m))}\\/.*$`,
          ),
      ),
      new RegExp(
        `^${escapeRegExp(path.join(__dirname, 'ios', 'build'))}(\\/.*)?$`,
      ),
    ],

    nodeModulesPaths: [
      path.join(__dirname, 'node_modules'),
      path.join(root, 'node_modules'),
    ],

    extraNodeModules: modules.reduce((acc, name) => {
      acc[name] = path.join(__dirname, 'node_modules', name);
      return acc;
    }, {}),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);