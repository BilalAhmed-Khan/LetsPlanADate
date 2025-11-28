module.exports = {
  assets: ['./src/Assets/Fonts/'],
  dependencies: {
    '@videosdk.live/react-native-webrtc': {
      platforms: {
        android: null, // Disable autolinking for Android since we manually include it as :rnwebrtc
      },
    },
    'react-native-webrtc': {
      platforms: {
        android: null, // Disable autolinking to avoid conflicts with @videosdk.live/react-native-webrtc
      },
    },
  },
};
