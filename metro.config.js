// Import necessary functions
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const {
  wrapWithReanimatedMetroConfig,
} = require('react-native-reanimated/metro-config');

/**
 
Metro configuration
https://reactnative.dev/docs/metro*
@type {import('@react-native/metro-config').MetroConfig}*/
const defaultConfig = getDefaultConfig(__dirname);

// Here, you can add any custom configurations to config
const config = {
  resetCache: true,
  // Example: custom asset extensions
  // assetExts: [...defaultConfig.assetExts, 'bin']
};

// Merging the default config with your custom config and wrapping it with Reanimated's Metro config
module.exports = wrapWithReanimatedMetroConfig(
  mergeConfig(defaultConfig, config),
);
