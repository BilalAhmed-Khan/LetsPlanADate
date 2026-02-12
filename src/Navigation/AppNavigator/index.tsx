import {createStackNavigator} from '@react-navigation/stack';
import {Component, FC} from 'react';
import DrawerNavigator from '../DrawerNavigation';
import {GeneralParamList, GeneralScreenProps} from '../../Interfaces';
import {BottomNavigation} from '../BottomNavigation';
import Subscriptionplan from '../../AppScreens/SubscrptionPlan';
import SubscriptionLogs from '../../AppScreens/SubscriptionLogs';
import PaymentDetails from '../../AppScreens/PaymentDetails';
import PaymentMethods from '../../AppScreens/PaymentMethods';
import CoinPaymentDetails from '../../AppScreens/CoinPaymentDetails';
import WorkTogther from '../../AppScreens/WatchTogrther';
import ReminderScreen from '../../AppScreens/ReminderScreen';
import AutoReply from '../../AppScreens/AutoReply';
import MyPurchase from '../../AppScreens/MyPurchase';
import UpgradeSubscription from '../../AppScreens/UpgradeSubscription';
import VerifyYourProfile from '../../AppScreens/VerifyourProfile';
import HelpCenter from '../../AppScreens/HelpCenter';
import Faqs from '../../AppScreens/Faqs';
import PrivacyPolicy from '../../AppScreens/PrivacyPolicy';
import AffiliateLink from '../../AppScreens/AffiliateLink';
import HideProfile from '../../AppScreens/HideProfile';
import MessageControl from '../../AppScreens/MessageControl';
import TermOfUse from '../../AppScreens/TermOfUse';
import AboutUs from '../../AppScreens/AboutUs';
import ContactUs from '../../AppScreens/ContactUs';
import Notifications from '../../AppScreens/Notifications';
import ViewProfile from '../../AppScreens/ViewProfile';
import EditProfile from '../../AppScreens/EditProfile';
import ChangePassword from '../../AppScreens/ChangePassword';
import ChatScreen from '../../AppScreens/ChatScreen';
import ChatIntroduction from '../../AppScreens/ChatIntroduction';
import {StackOptions} from '../NavigationOptions';
import ChatDetails from '../../AppScreens/ChatDetails';
import YouTubeWebView from '../../AppScreens/Youtube';
import ProfileStack from '../StackNavigation/ProfileStack';
import ViewProfileStack from '../StackNavigation/ViewProfile';
import StripeCheckout from '../../Components/StripeCheckout';
import CallScreen from '../../AppScreens/CallScreen';
import AudioCallScreen from '../../AppScreens/AudioCallScreen';
import VoiceRecorder from '../../AuthScreens/VoiceRecorder';
import IntroductionPlayer from '../../AuthScreens/IntroductionPlayer';
import Unity from '../../AppScreens/Unity/Unity';
import StickerPicker from '../../AppScreens/StickerPicker';

const Stack = createStackNavigator<GeneralParamList>();

const AppNavigator: FC<GeneralScreenProps<'AppNavigation'>> = ({}) => {
  return (
    <Stack.Navigator initialRouteName="DrawerNavigation">
      <Stack.Screen
        name="DrawerNavigation"
        component={DrawerNavigator}
        options={{headerShown: false}}
      />
      {/* <Stack.Screen
        name="ViewProfile"
        component={ViewProfile}
        options={StackOptions}
      /> */}
      <Stack.Screen
        name="Unity"
        component={Unity}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SubscrptionPlan"
        component={Subscriptionplan}
        options={StackOptions}
      />
      <Stack.Screen
        name="SubscriptionLogs"
        component={SubscriptionLogs}
        options={StackOptions}
      />
      <Stack.Screen
        name="PaymentDetails"
        component={PaymentDetails}
        options={StackOptions}
      />
      <Stack.Screen
        name="CoinPaymentDetails"
        component={CoinPaymentDetails}
        options={StackOptions}
      />
      <Stack.Screen
        name="PaymentMethods"
        component={PaymentMethods}
        options={StackOptions}
      />
      <Stack.Screen
        name="StripeCheckout"
        component={StripeCheckout}
        options={StackOptions}
      />
      <Stack.Screen
        name="YouTubeWebView"
        component={YouTubeWebView}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ChatDetails"
        component={ChatDetails}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="StickerPicker"
        component={StickerPicker}
        options={StackOptions}
      />
      <Stack.Screen
        name="CallScreen"
        component={CallScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AudioCallScreen"
        component={AudioCallScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="WorkTogther"
        component={WorkTogther}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ReminderScreen"
        component={ReminderScreen}
        options={StackOptions}
      />
      <Stack.Screen
        name="AutoReply"
        component={AutoReply}
        options={StackOptions}
      />
      <Stack.Screen
        name="MyPurchase"
        component={MyPurchase}
        options={StackOptions}
      />
      <Stack.Screen
        name="VerifyYourProfile"
        component={VerifyYourProfile}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PrivacyPolicy"
        component={PrivacyPolicy}
        options={StackOptions}
      />
      <Stack.Screen
        name="UpgradeSubscription"
        component={UpgradeSubscription}
        options={StackOptions}
      />
      <Stack.Screen
        name="HelpCenter"
        component={HelpCenter}
        options={StackOptions}
      />
      <Stack.Screen name="Faqs" component={Faqs} options={StackOptions} />
      <Stack.Screen
        name="AffiliateLink"
        component={AffiliateLink}
        options={StackOptions}
      />
      <Stack.Screen
        name="HideProfile"
        component={HideProfile}
        options={StackOptions}
      />
      <Stack.Screen
        name="MessageControl"
        component={MessageControl}
        options={StackOptions}
      />
      <Stack.Screen
        name="ContactUs"
        component={ContactUs}
        options={StackOptions}
      />
      <Stack.Screen
        name="TermOfUse"
        component={TermOfUse}
        options={StackOptions}
      />
      <Stack.Screen name="AboutUs" component={AboutUs} options={StackOptions} />
      <Stack.Screen
        name="Notifications"
        component={Notifications}
        options={StackOptions}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfile}
        options={StackOptions}
      />
      <Stack.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={StackOptions}
      />
      <Stack.Screen
        name="ChatScreen"
        component={ChatScreen}
        options={StackOptions}
      />
      <Stack.Screen
        name="ChatIntroduction"
        component={ChatIntroduction}
        options={StackOptions}
      />
      <Stack.Screen
        name="ViewProfileStack"
        component={ViewProfileStack}
        // options={StackOptions}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="VoiceRecorder"
        component={VoiceRecorder}
        options={StackOptions}
      />
      <Stack.Screen
        name="IntroductionPlayer"
        component={IntroductionPlayer}
        options={StackOptions}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
