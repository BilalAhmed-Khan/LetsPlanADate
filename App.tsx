import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {useEffect} from 'react';
import {StatusBar, View} from 'react-native';
import BootSplash from 'react-native-bootsplash';
import MainNavigator from './src/Navigation/MainNavigation';
import {navigationRef} from './src/Utils/navigation';
import {persistor, store} from './src/Redux/Store';
import Toast from 'react-native-toast-message';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {startNetworkLogging} from 'react-native-network-logger';
import NetworkFab from './src/Components/NetworkFab';
import {StripeProvider} from '@stripe/stripe-react-native';
import {stripeConfig} from './src/Utils/stripe';
import GlobalCallNotification from './src/Components/GlobalCallNotification';

const theme = {
  ...DefaultTheme,
  backgroundColor: 'white',
};
function App() {
  useEffect(() => {
    BootSplash.hide({fade: true});
    // Start network logging
    startNetworkLogging();
    // Socket connection is now handled per-component with auth tokens
  }, []);

  return (
    <StripeProvider
      publishableKey={stripeConfig.publishableKey}
      merchantIdentifier={stripeConfig.merchantId}
      urlScheme={stripeConfig.urlScheme}>
      <Provider store={store}>
        <PersistGate loading={true} persistor={persistor}>
          <View style={{flex: 1}}>
            <StatusBar
              translucent
              backgroundColor={'trasnparent'}
              barStyle={'dark-content'}
            />
            <NavigationContainer ref={navigationRef} theme={theme}>
              <MainNavigator />
              <Toast />
              <GlobalCallNotification />
            </NavigationContainer>
            {__DEV__ && (
              <NetworkFab />
            )}
          </View>
        </PersistGate>
      </Provider>
    </StripeProvider>
  );
}

export default App;
