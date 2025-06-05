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
import GenderScreen from './src/AuthScreens/GenderScreen';
import DistancePrefernce from './src/AuthScreens/DistancePrefernce';
import AboutMe from './src/AuthScreens/AboutMe';
import OptionScreen from './src/AuthScreens/OptionsScreen';
import RelationshipScreen from './src/AuthScreens/RleationshipScreen';
import HobbiesScreen from './src/AuthScreens/HobbiesScreen';
import LifeStyleScreen from './src/AuthScreens/LifeStyleScreen';
import RecentPictures from './src/AuthScreens/RecentPictures';
import AddVideos from './src/AuthScreens/AddVideos';
import VoiceIntroduction from './src/AuthScreens/VoiceIntroduction';
import VoiceRecorder from './src/AuthScreens/VoiceRecorder';
import IntroductionPlayer from './src/AuthScreens/IntroductionPlayer';
import GenderPrefernece from './src/AuthScreens/GenderPrefrence';
import PrimaryLocation from './src/AuthScreens/PrimaryLocation';
import MyProfile from './src/AppScreens/MyProfile';
import ChangePassword from './src/AppScreens/ChangePassword';
import EditProfile from './src/AppScreens/EditProfile';
import BlockedUser from './src/AppScreens/BlockedUser/indx';
import Homepage from './src/AppScreens/HomePage';
import ViewProfile from './src/AppScreens/ViewProfile';
import SubscriptionFeature from './src/AppScreens/SubscriptionFeature';
import Subscriptionplan from './src/AppScreens/SubscrptionPlan';
import PaymentDetails from './src/AppScreens/PaymentDetails';
import PaymentMethods from './src/AppScreens/PaymentMethods';
import ReferAFriend from './src/AppScreens/ReferAFriend';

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
      {/* <DateofBirth /> */}
      {/* <GenderScreen /> */}
      {/* <DistancePrefernce /> */}
      {/* <AboutMe /> */}
      {/* <OptionScreen /> */}
      {/* <RelationshipScreen /> */}
      {/* <HobbiesScreen /> */}
      {/* <LifeStyleScreen /> */}
      {/* <RecentPictures /> */}
      {/* <AddVideos /> */}
      {/* <VoiceIntroduction /> */}
      {/* <VoiceRecorder /> */}
      {/* <IntroductionPlayer /> */}
      {/* <GenderPrefernece /> */}
      {/* <PrimaryLocation /> */}
      {/* <MyProfile /> */}
      {/* <ChangePassword /> */}
      {/* <EditProfile /> */}
      {/* <BlockedUser /> */}
      {/* <Homepage /> */}
      {/* <ViewProfile /> */}
      {/* <SubscriptionFeature /> */}
      {/* <Subscriptionplan /> */}
      {/* <PaymentDetails /> */}
      {/* <PaymentMethods /> */}
      <ReferAFriend />
    </View>
  );
}

export default App;
