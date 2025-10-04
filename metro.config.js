const { getDefaultConfig } = require("@expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver.assetExts.push('cjs');
config.resolver.extraNodeModules = {
  crypto: path.resolve(__dirname, 'node_modules/react-native-quick-crypto'),
  stream: path.resolve(__dirname, 'node_modules/stream-browserify'),
  buffer: path.resolve(__dirname, 'node_modules/buffer'),
  process: path.resolve(__dirname, 'node_modules/process'),
};

module.exports = withNativeWind(config, { input: './global.css' });
