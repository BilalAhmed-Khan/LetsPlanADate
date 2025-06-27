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
import RecentPictures from '../../AuthScreens/RecentPictures';
import PrimaryLocation from '../../AuthScreens/PrimaryLocation';
import OptionsScreen from '../../AuthScreens/OptionsScreen';
import IntroductionPlayer from '../../AuthScreens/IntroductionPlayer';
import GenderScreen from '../../AuthScreens/GenderScreen';
import GenderPreference from '../../AuthScreens/GenderPrefrence';
import DistancePrefernce from '../../AuthScreens/DistancePrefernce';
import DateofBirth from '../../AuthScreens/DateofBirth';
import AddVideos from '../../AuthScreens/AddVideos';
import MyProfile from '../../AppScreens/MyProfile';
import EditProfile from '../../AppScreens/EditProfile';
import ChangePassword from '../../AppScreens/ChangePassword';
import BlockedUser from '../../AppScreens/BlockedUser/indx';
import { StackOptions } from '../NavigationOptions';
import RelationshipScreen from '../../AuthScreens/RleationshipScreen';
import HobbiesScreen from '../../AuthScreens/HobbiesScreen';
import LifeStyleScreen from '../../AuthScreens/LifeStyleScreen';

const Stack = createStackNavigator<GeneralParamList>();

const AuthNavigator: FC<GeneralScreenProps<'AuthNavigator'>> = ({}) => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{ headerShown: false }} />
      <Stack.Screen name="AboutMe" component={AboutMe} options={StackOptions}/>
      <Stack.Screen name="Signup" component={Signup} options={{ headerShown: false }} />
      <Stack.Screen name="VoiceRecorder" component={VoiceRecorder} options={{ headerShown: false }} />
      <Stack.Screen name="VoiceIntroduction" component={VoiceIntroduction} options={{ headerShown: false }} />
      <Stack.Screen name="VerificationCode" component={VerificationCode} options={{ headerShown: false }} />
      <Stack.Screen name="UsernameScreen" component={UsernameScreen} options={StackOptions} />
      <Stack.Screen name="SetPassword" component={SetPassword} options={{ headerShown: false }} />
      <Stack.Screen name="RelationshipScreen" component={RelationshipScreen} options={StackOptions} />
      <Stack.Screen name="RecentPictures" component={RecentPictures} options={StackOptions} />
      <Stack.Screen name="PrimaryLocation" component={PrimaryLocation} options={{ headerShown: false }} />
      <Stack.Screen name="OptionsScreen" component={OptionsScreen} options={StackOptions} />
      <Stack.Screen name="LifeStyleScreen" component={LifeStyleScreen} options={StackOptions} />
      <Stack.Screen name="IntroductionPlayer" component={IntroductionPlayer} options={{ headerShown: false }} />
      <Stack.Screen name="HobbiesScreen" component={HobbiesScreen} options={StackOptions} />
      <Stack.Screen name="GenderScreen" component={GenderScreen} options={StackOptions}/>
      <Stack.Screen name="GenderPrefrence" component={GenderPreference} options={{ headerShown: false }} />
      <Stack.Screen name="DistancePrefernce" component={DistancePrefernce} options={StackOptions}/>
      <Stack.Screen name="DateofBirth" component={DateofBirth} options={StackOptions}/>
      <Stack.Screen name="AddVideos" component={AddVideos} options={StackOptions} />
      <Stack.Screen name="MyProfile" component={MyProfile} options={{ headerShown: false }} />
      <Stack.Screen name="EditProfile" component={EditProfile} options={{ headerShown: false }} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} options={{ headerShown: false }} />
      <Stack.Screen name="BlockedUser" component={BlockedUser} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
