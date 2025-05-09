import {useEffect} from 'react';
import BootSplash from 'react-native-bootsplash';
import LoginScreen from './src/AuthScreens/LoginScreen';
import ForgotPassword from './src/AuthScreens/ForgotPassword';
import VerificationCode from './src/AuthScreens/VerificationCode';
import SetPassword from './src/AuthScreens/SetPassword';
import Signup from './src/AuthScreens/SignupScreen';
import {StatusBar, View} from 'react-native';
import Username from './src/AuthScreens/UsernameScreen';
import DateofBirth from './src/AuthScreens/DateofBirth';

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
      {/* // <LoginScreen />
      // <ForgotPassword />
      // <VerificationCode />
      // <SetPassword /> */}
      {/* <Signup /> */}
      {/* <Username /> */}
      <DateofBirth />
    </View>
  );
}

export default App;
