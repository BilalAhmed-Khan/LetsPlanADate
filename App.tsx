import {NavigationContainer} from '@react-navigation/native';
import {useEffect} from 'react';
import {StatusBar, View} from 'react-native';
import BootSplash from 'react-native-bootsplash';
import MainNavigator from './src/Navigation/MainNavigation';
import {navigationRef} from './src/Utils/navigation';

function App() {
  useEffect(() => {
    BootSplash.hide({fade: true});
  }, []);
  return (
    <View style={{flex: 1}}>
      <StatusBar
        translucent
        backgroundColor={'trasnparent'}
        barStyle={'dark-content'}
      />
      <NavigationContainer ref={navigationRef}>
        <MainNavigator />
      </NavigationContainer>
    </View>
  );
}

export default App;
