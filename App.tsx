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
import socket from './src/Services/socket';

const theme = {
  ...DefaultTheme,
  backgroundColor: 'white',
};
function App() {
  useEffect(() => {
    BootSplash.hide({fade: true});
    // Start network logging
    startNetworkLogging();
    const onConnect = () => {
      console.log('Socket connected', socket.id);
    };
    const onConnectError = (err: any) => {
      console.log('Socket connect_error', err?.message || err);
    };
    const onDisconnect = (reason: string) => {
      console.log('Socket disconnected', reason);
    };
    socket.on('connect', onConnect);
    socket.on('connect_error', onConnectError);
    socket.on('disconnect', onDisconnect);
    return () => {
      socket.off('connect', onConnect);
      socket.off('connect_error', onConnectError);
      socket.off('disconnect', onDisconnect);
    };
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
