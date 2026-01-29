import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {useEffect} from 'react';
import {StatusBar, View, AppState} from 'react-native';
import BootSplash from 'react-native-bootsplash';
import notifee, {EventType} from '@notifee/react-native';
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
import AgoraIncomingCallOverlay from './src/Components/AgoraIncomingCallOverlay';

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

    // Set up background notification handlers
    const setupNotificationHandlers = async () => {
      // Handle notification press when app is in background/quit state
      notifee.onBackgroundEvent(async ({ type, detail }) => {
        if (type === EventType.PRESS) {
          console.log('[App] 📱 Background notification pressed:', detail.notification?.data);
          const data = detail.notification?.data;
          
          // Handle call ended notification - trigger recall
          if (data?.type === 'call_ended' && data?.chatId && data?.otherUserId && navigationRef.isReady()) {
            const screenName = data.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
            // Navigate to call screen to trigger recall
            navigationRef.navigate('AppNavigation', {
              screen: screenName,
              params: {
                chatId: data.chatId,
                callType: data.callType === 'video' ? 'video' : undefined,
                name: data.name || 'Unknown',
                image: data.image || null,
                otherUserId: data.otherUserId,
                isReceiver: false, // We're initiating the recall
                shouldRecall: true, // Flag to trigger recall
              },
            });
          }
          // Handle incoming call notification
          else if (data?.callId && data?.chatId && data?.callType && navigationRef.isReady()) {
            const screenName = data.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
            navigationRef.navigate('AppNavigation', {
              screen: screenName,
              params: {
                chatId: data.chatId,
                callType: data.callType === 'video' ? 'video' : undefined,
                name: data.callerName || 'Unknown',
                image: data.callerImage || null,
                otherUserId: data.otherUserId,
                callId: data.callId,
                isReceiver: true,
              },
            });
          }
        }
      });

      // Handle app state changes to navigate when app comes to foreground
      const subscription = AppState.addEventListener('change', (nextAppState) => {
        if (nextAppState === 'active') {
          // App has come to the foreground
          // Navigation will be handled by foreground event handler in GlobalCallNotification
        }
      });

      return () => {
        subscription.remove();
      };
    };

    setupNotificationHandlers();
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
              <AgoraIncomingCallOverlay />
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
