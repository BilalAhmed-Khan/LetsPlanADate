import {useEffect} from 'react';
import BootSplash from 'react-native-bootsplash';
import LoginScreen from './src/AuthScreens/LoginScreen';
import ForgotPassword from './src/AuthScreens/ForgotPassword';
import VerificationCode from './src/AuthScreens/VerificationCode';
import SetPassword from './src/AuthScreens/SetPassword';

function App() {
  useEffect(() => {
    BootSplash.hide({fade: true});
  }, []);
  return (
    //  <LoginScreen />
    // <ForgotPassword />
    // <VerificationCode />
    <SetPassword />
  );
}

export default App;
