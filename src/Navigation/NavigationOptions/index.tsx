import {Image, TouchableOpacity, View} from 'react-native';
import {styles} from './styles';
import {StackNavigationOptions} from '@react-navigation/stack';
import {images} from '../../Assets/Images';
import {goBack, navigate, toggleDrawer} from '../../Utils/navigation';
import Text from '../../Components/Text';
import {colors} from '../../Utils/color';

const routes = [
  {
    route_name: 'HomePage',
    notification: true,
    filter: true,
    drawer: true,
  },
  {
    route_name: 'MyProfile',
    title: 'My Profile',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'Setting',
    title: 'Settings',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'AboutUs',
    title: 'About Us',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'ContactUs',
    title: 'Contact Us',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'PrivacyPolicy',
    title: 'Privacy Policy',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'TermOfUse',
    title: 'Terms of Use',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'Faqs',
    title: 'FAQs',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'HelpCenter',
    title: 'Help Center',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'ReferAFriend',
    title: 'Refer a Friend',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'AffiliateLink',
    title: 'Affiliate Link',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'CoinsStore',
    title: 'Coins Store',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'SubscrptionPlan',
    title: 'Subscription Plans',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'MyPurchase',
    title: 'My Purchases',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'SubscriptionLogs',
    title: 'Subscription Logs',
    notification: true,
    filter: true,
    drawer: true,
  },
  {
    route_name: 'BlockedUser',
    title: 'Blocked Users',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'Notifications',
    title: 'Notifications',
    back: true,
  },
  {
    route_name: 'EditProfile',
    title: 'Edit Profile',
    back: true,
  },
  {
    route_name: 'ViewProfile',
    title: 'View Profile',
    back: true,
  },
  {
    route_name: 'ChangePassword',
    title: 'Change Password',
    back: true,
  },
  {
    route_name: 'VerifyourProfile',
    title: 'Verify Profile',
    back: true,
  },
  {
    route_name: 'HideProfile',
    title: 'Hide Profile',
    back: true,
  },
  {
    route_name: 'MessageControl',
    title: 'Message Control',
    back: true,
  },
  {
    route_name: 'AutoReply',
    title: 'Auto Reply',
    back: true,
  },
  {
    route_name: 'ChatScreen',
    title: 'Chat',
    back: true,
  },
  {
    route_name: 'UsernameScreen',
    back: true,
  },
  {
    route_name: 'DateofBirth',
    back: true,
  },
  {
    route_name: 'GenderScreen',
    back: true,
  },
  {
    route_name: 'DistancePrefernce',
    back: true,
  },
  {
    route_name: 'AboutMe',
    back: true,
  },
  {
    route_name: 'ChatIntroduction',
    title: 'Chat',
    back: true,
  },
  {
    route_name: 'ReminderScreen',
    title: 'Reminders',
    back: true,
  },
  {
    route_name: 'WatchTogrther',
    title: 'Watch Together',
    back: true,
  },
  {
    route_name: 'PaymentMethods',
    title: 'Payment Methods',
    back: true,
  },
  {
    route_name: 'PaymentDetails',
    title: 'Payment Details',
    back: true,
  },
  {
    route_name: 'SubscriptionFeature',
    title: 'Subscription Features',
    back: true,
  },
  {
    route_name: 'UpgradeSubscription',
    title: 'Upgrade Subscription',
    back: true,
  },
  {
    route_name: 'OptionsScreen',
    back: true,
    skip: true,
  },
  {
    route_name: 'RelationshipScreen',
    back: true,
  },
  {
    route_name: 'HobbiesScreen',
    back: true,
    skip: true,
  },
  {
    route_name: 'LifeStyleScreen',
    back: true,
    skip: true,
  },
  {
    route_name: 'RecentPictures',
    back: true,
    skip: true,
  },
  {
    route_name: 'AddVideos',
    back: true,
    skip: true,
  },
  {
    route_name: 'VoiceIntroduction',
    back: true,
    skip: true,
  },
  {
    route_name: 'VoiceRecorder',
    back: true,
    skip: true,
  },
  {
    route_name: 'IntroductionPlayer',
    back: true,
    skip: true,
  },
  {
    route_name: 'PrimaryLocation',
    back: true,
  },
  {
    route_name: 'GenderPrefrence',
    back: true,
  },
  {
    route_name: 'BlockedUser',
    drawer: true,
  },
  {
    route_name: 'CoinStore',
    title: 'Coin Store',
    drawer: true,
  },
];

const renderLeft = (props: any) => {
  let route = routes.find(item => item.route_name === props?.route?.name);

  if (route?.back) {
    return (
      <TouchableOpacity
        style={styles.icon_box_back}
        onPress={() => goBack()}>
          <Image
            style={styles.icon}
            tintColor={colors.black}
            source={images.icons.back}
          />
      </TouchableOpacity>
    );
  } else if (route?.drawer) {
    return (
      <TouchableOpacity style={styles.icon_box} onPress={toggleDrawer}>
        <Image
          style={styles.icon}
          tintColor={colors.secondary}
          source={images.icons.icon}
        />
      </TouchableOpacity>
    );
  }
  return null;
};

const renderRight = (props: any) => {
  let route = routes.find(item => item.route_name === props?.route?.name);

  if (route?.skip) {
    return (
      <TouchableOpacity
        style={styles.skip_button}
        onPress={() => {
          navigate(route?.route_name);
        }}>
        <Text
          size={16}
          weight="medium"
          family="JosefinSans"
          style={styles.skip_text}>
          Skip
        </Text>
      </TouchableOpacity>
    );
  } else if (route?.notification || route?.filter) {
    return (
      <TouchableOpacity
        style={[styles.right_icon_wrapper, styles.right_box]}
        onPress={() =>
          navigate(route?.notification ? 'Notifications' : 'Filter')
        }>
        <Image
          source={route?.notification ? images.icons.bell : images.icons.filter}
          style={styles.icon}
        />
      </TouchableOpacity>
    );
  }

  return null;
};

const renderTitle = (props: any) => {
  let route = routes.find(item => item.route_name === props?.route?.name);

  if (route?.title) {
    return (
      <View style={styles.titleContainer}>
        <Text
          lines={1}
          size={20}
          weight="semibold"
          family="JosefinSans"
          style={styles.title}>
          {route?.title}
        </Text>
      </View>
    );
  } else {
    return null;
  }
};

const StackOptions = (props: any): StackNavigationOptions => {
  return {
    headerShown: true,
    headerStyle: styles.header,
    headerTitle: () => renderTitle(props),
    headerTitleAlign: 'center',
    headerLeft: () => renderLeft(props),
    headerRight: () => renderRight(props),
    headerShadowVisible: false,
  };
};

export {StackOptions};
