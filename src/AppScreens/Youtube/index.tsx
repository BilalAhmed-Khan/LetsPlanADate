import React from 'react';
import {View, StyleSheet} from 'react-native';
import {WebView} from 'react-native-webview';
import {styles} from './styles';

const YouTubeWebView = () => {
  return (
    <View style={styles.container}>
      <WebView
        source={{uri: 'https://www.youtube.com'}}
        startInLoadingState
        javaScriptEnabled
        domStorageEnabled
      />
    </View>
  );
};
export default YouTubeWebView;
