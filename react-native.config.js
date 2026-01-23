module.exports = {
  assets: ['./src/Assets/Fonts/'],
  dependencies: {
    // Temporarily disable Unity native module on Android so the app
    // can build without a full Unity export / unity-classes.jar.
    '@azesmway/react-native-unity': {
      platforms: {
        android: null,
      },
    },
  },
};
