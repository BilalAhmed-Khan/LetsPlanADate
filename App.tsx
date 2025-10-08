import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useEffect } from 'react';
import { StatusBar, View } from 'react-native';
import BootSplash from 'react-native-bootsplash';
import MainNavigator from './src/Navigation/MainNavigation';
import { navigationRef } from './src/Utils/navigation';
import { persistor, store } from './src/Redux/Store';
import Toast from 'react-native-toast-message';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { startNetworkLogging } from 'react-native-network-logger';
import NetworkFab from './src/Components/NetworkFab';

const theme = {
  ...DefaultTheme,
  backgroundColor: 'white',
};
function App() {
  useEffect(() => {
    BootSplash.hide({ fade: true });
    // Start network logging
    startNetworkLogging();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={true} persistor={persistor}>
        <View style={{ flex: 1 }}>
          <StatusBar
            translucent
            backgroundColor={'trasnparent'}
            barStyle={'dark-content'}
          />
          <NavigationContainer ref={navigationRef} theme={theme}>
            <MainNavigator />
            <Toast />
          </NavigationContainer>
          {/* <NetworkFab /> */}
        </View>
      </PersistGate>
    </Provider>
  );
}

export default App;
