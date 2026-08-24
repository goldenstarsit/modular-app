const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.resolver.blockList = [
  /node_modules\/react-native\/ReactAndroid\/.*/,
];

module.exports = config;
