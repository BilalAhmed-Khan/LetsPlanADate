import {createStackNavigator} from '@react-navigation/stack';
import React, {FC} from 'react';
import {GeneralParamList, GeneralScreenProps} from '../../Interfaces';
import LoginScreen from '../../AuthScreens/LoginScreen';
import ForgotPassword from '../../AuthScreens/ForgotPassword';
import Signup from '../../AuthScreens/SignupScreen';
import AboutMe from '../../AuthScreens/AboutMe';
import VoiceRecorder from '../../AuthScreens/VoiceRecorder';
import VoiceIntroduction from '../../AuthScreens/VoiceIntroduction';
import VerificationCode from '../../AuthScreens/VerificationCode';
import UsernameScreen from '../../AuthScreens/UsernameScreen';
import SetPassword from '../../AuthScreens/SetPassword';
import RelationshipScreen from '../../AuthScreens/RleationshipScreen';
import RecentPictures from '../../AuthScreens/RecentPictures';
import PrimaryLocation from '../../AuthScreens/PrimaryLocation';
import OptionsScreen from '../../AuthScreens/OptionsScreen';
import LifeStyleScreen from '../../AuthScreens/LifeStyleScreen';
import IntroductionPlayer from '../../AuthScreens/IntroductionPlayer';
import HobbiesScreen from '../../AuthScreens/HobbiesScreen';
import GenderScreen from '../../AuthScreens/GenderScreen';
import GenderPreference from '../../AuthScreens/GenderPrefrence';
import DistancePrefernce from '../../AuthScreens/DistancePrefernce';
import DateofBirth from '../../AuthScreens/DateofBirth';
import AddVideos from '../../AuthScreens/AddVideos';
import MyProfile from '../../AppScreens/MyProfile';
import EditProfile from '../../AppScreens/EditProfile';
import ChangePassword from '../../AppScreens/ChangePassword';
import BlockedUser from '../../AppScreens/BlockedUser/indx';

const Stack = createStackNavigator<GeneralParamList>();

const AuthNavigator: FC<GeneralScreenProps<'AuthNavigator'>> = ({}) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="AboutMe" component={AboutMe} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="VoiceRecorder" component={VoiceRecorder} />
      <Stack.Screen name="VoiceIntroduction" component={VoiceIntroduction} />
      <Stack.Screen name="VerificationCode" component={VerificationCode} />
      <Stack.Screen name="UsernameScreen" component={UsernameScreen} />
      <Stack.Screen name="SetPassword" component={SetPassword} />
      <Stack.Screen name="RelationshipScreen" component={RelationshipScreen} />
      <Stack.Screen name="RecentPictures" component={RecentPictures} />
      <Stack.Screen name="PrimaryLocation" component={PrimaryLocation} />
      <Stack.Screen name="OptionsScreen" component={OptionsScreen} />
      <Stack.Screen name="LifeStyleScreen" component={LifeStyleScreen} />
      <Stack.Screen name="IntroductionPlayer" component={IntroductionPlayer} />
      <Stack.Screen name="HobbiesScreen" component={HobbiesScreen} />
      <Stack.Screen name="GenderScreen" component={GenderScreen} />
      <Stack.Screen name="GenderPrefrence" component={GenderPreference} />
      <Stack.Screen name="DistancePrefernce" component={DistancePrefernce} />
      <Stack.Screen name="DateofBirth" component={DateofBirth} />
      <Stack.Screen name="AddVideos" component={AddVideos} />
      <Stack.Screen name="MyProfile" component={MyProfile} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="BlockedUser" component={BlockedUser} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
