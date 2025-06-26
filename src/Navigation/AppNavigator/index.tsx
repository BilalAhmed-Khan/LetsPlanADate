import {createStackNavigator} from '@react-navigation/stack';
import {Component, FC} from 'react';
// import DrawerNavigator from '../DrawerNavigator';
import {GeneralParamList, GeneralScreenProps} from '../../Interfaces';
import Homepage from '../../AppScreens/HomePage';
import Subscriptionplan from '../../AppScreens/SubscrptionPlan';
import ChatIntroduction from '../../AppScreens/ChatIntroduction';
import SubscriptionLogs from '../../AppScreens/SubscriptionLogs';
import PaymentDetails from '../../AppScreens/PaymentDetails';
import PaymentMethods from '../../AppScreens/PaymentMethods';
import YouTubeWebView from '../../AppScreens/Youtube';
import ChatScreen from '../../AppScreens/ChatScreen';
import ChatDetails from '../../AppScreens/ChatDetails';
import WorkTogther from '../../AppScreens/WatchTogrther';
import ReminderScreen from '../../AppScreens/ReminderScreen';
import AutoReply from '../../AppScreens/AutoReply';
import MyPurchase from '../../AppScreens/MyPurchase';
import setting from '../../AppScreens/Setting';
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

const Stack = createStackNavigator<GeneralParamList>();

const AppNavigator: FC<GeneralScreenProps<'AppNavigation'>> = ({}) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Home" component={Homepage} />
      <Stack.Screen name="SubscrptionPlan" component={Subscriptionplan} />
      <Stack.Screen name="ChatIntroduction" component={ChatIntroduction} />
      <Stack.Screen name="SubscriptionLogs" component={SubscriptionLogs} />
      <Stack.Screen name="PaymentDetails" component={PaymentDetails} />
      <Stack.Screen name="PaymentMethods" component={PaymentMethods} />
      <Stack.Screen name="YouTubeWebView" component={YouTubeWebView} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="ChatDetails" component={ChatDetails} />
      <Stack.Screen name="WorkTogther" component={WorkTogther} />
      <Stack.Screen name="ReminderScreen" component={ReminderScreen} />
      <Stack.Screen name="AutoReply" component={AutoReply} />
      <Stack.Screen name="MyPurchase" component={MyPurchase} />
      <Stack.Screen name="setting" component={setting} />
      <Stack.Screen name="VerifyYourProfile" component={VerifyYourProfile} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen
        name="UpgradeSubscription"
        component={UpgradeSubscription}
      />
      <Stack.Screen name="HelpCenter" component={HelpCenter} />
      <Stack.Screen name="Faqs" component={Faqs} />
      <Stack.Screen name="AffiliateLink" component={AffiliateLink} />
      <Stack.Screen name="HideProfile" component={HideProfile} />
      <Stack.Screen name="MessageControl" component={MessageControl} />
      <Stack.Screen name="ContactUs" component={ContactUs} />
      <Stack.Screen name="TermOfUse" component={TermOfUse} />
      <Stack.Screen name="AboutUs" component={AboutUs} />
      <Stack.Screen name="Notifications" component={Notifications} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
