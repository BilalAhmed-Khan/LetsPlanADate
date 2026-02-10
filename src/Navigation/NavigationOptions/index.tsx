import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { StackNavigationOptions } from '@react-navigation/stack';
import { images } from '../../Assets/Images';
import { goBack, navigate, toggleDrawer } from '../../Utils/navigation';
import Text from '../../Components/Text';
import { colors } from '../../Utils/color';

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
    back: true,
  },
  {
    route_name: 'ContactUs',
    title: 'Contact Us',
    notification: true,
    back: true,
  },
  {
    route_name: 'PrivacyPolicy',
    title: 'Privacy Policy',
    back: true,
  },
  {
    route_name: 'TermOfUse',
    title: 'Terms of Use',
    back: true,
  },
  {
    route_name: 'Faqs',
    title: 'FAQs',
    back: true,
  },
  {
    route_name: 'HelpCenter',
    title: 'Help Center',
    back: true,
  },
  {
    route_name: 'ReferAFriend',
    title: 'Refer a Friend',
    drawer: true,
  },
  {
    route_name: 'AffiliateLink',
    title: 'Affiliate Link',
    back: true,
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
    // notification: true,
    drawer: true,
  },
  {
    route_name: 'SubscriptionFeature',
    title: '',
    // notification: true,
    drawer: true,
  },
  {
    route_name: 'MyPurchase',
    title: 'Gift Shop',
    back: true,
    // When opened from the side drawer (root of GiftStoreStack),
    // we want to show the drawer (hamburger) icon like other drawer screens.
    // When pushed from somewhere else (e.g. another stack), we still want back.
    drawer: true,
    filter: true,
  },
  {
    route_name: 'SubscriptionLogs',
    title: 'Subscription Logs',
    // notification: true,
    // filter: true,
    back: true,
  },
  {
    route_name: 'BlockedUser',
    title: 'Blocked Users',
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
    title: 'Chats',
    drawer: true,
    notification: true,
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
    drawer: true,
    notification: true,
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
  // {
  //   route_name: 'UpgradeSubscription',
  //   title: 'Upgrade Subscription',
  //   back: true,
  // },
  {
    route_name: 'OptionsScreen',
    back: true,
  },
  {
    route_name: 'RelationshipScreen',
    back: true,
  },
  {
    route_name: 'HobbiesScreen',
    back: true,
  },
  {
    route_name: 'LifeStyleScreen',
    back: true,
  },
  {
    route_name: 'RecentPictures',
    back: true,
  },
  {
    route_name: 'AddVideos',
    back: true,
  },
  {
    route_name: 'VoiceRecorder',
    back: true,
    skipTo: 'IntroductionPlayer',
  },
  {
    route_name: 'IntroductionPlayer',
    back: true,
    recordagain: true,
    skipTo: 'VoiceRecorder',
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
  const routeConfig = routes.find(item => item.route_name === props?.route?.name);
  const nav = props?.navigation;

  // In nested navigators, `canGoBack()` can be true because the PARENT
  // navigator can go back, even when this screen is the first one in
  // its own Stack. We only want to show the back arrow when this screen
  // is NOT the first one in its OWN stack.
  const state = nav?.getState?.();
  const isFirstInOwnStack = state?.type === 'stack' ? state.index === 0 : false;

  // If a screen explicitly asks to force the drawer icon on the left
  // (e.g. MyPurchase when opened from the side drawer as root of GiftStoreStack),
  // always show hamburger.
  if (props?.route?.params?.forceDrawerLeft) {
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

  // Show back ONLY when:
  //  - the route is marked as `back`
  //  - and this screen is NOT the first in its own stack
  if (routeConfig?.back && !isFirstInOwnStack) {
    return (
      <TouchableOpacity
        style={styles.icon_box_back}
        onPress={() => goBack()}>
        <Image
          style={styles.icon}
          tintColor={colors.black}
          source={images.icons.back2}
        />
      </TouchableOpacity>
    );
  }

  // Otherwise, if the route is marked as drawer, show hamburger
  if (routeConfig?.drawer) {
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
          if (route?.skipTo) {
            navigate(route.skipTo);
          }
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
  }
  else if (route?.discard) {
    return (
      <TouchableOpacity
        style={styles.skip_button}
        onPress={() => {
          if (route?.discard) {
            navigate(route.skipTo);
          }
        }}>
        <Text
          size={16}
          weight="medium"
          family="JosefinSans"
          style={styles.skip_text}>
          Discard
        </Text>
      </TouchableOpacity>
    );
  }
  else if (route?.recordagain) {
    return (
      <TouchableOpacity
        style={styles.skip_button}
        onPress={() => {
          if (route?.recordagain) {
            navigate(route.skipTo);
          }
        }}>
        <Text
          size={16}
          weight="medium"
          family="JosefinSans"
          style={styles.skip_text}>
          Record Again
        </Text>
      </TouchableOpacity>
    );
  }
  else if (route?.notification && route?.filter) {
    return (
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity
          style={[styles.right_icon_wrapper, styles.right_box]}
          onPress={() => navigate('Notifications')}>
          <Image
            source={images.icons.bell}
            style={styles.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.right_icon_wrapper, styles.right_box]}
          onPress={() => navigate('Filter')}>
          <Image
            source={images.icons.filter}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
    );
  } else if (route?.notification) {
    return (
      <TouchableOpacity
        style={[styles.right_icon_wrapper, styles.right_box]}
        onPress={() => navigate('Notifications')}>
        <Image
          source={images.icons.bell}
          style={styles.icon}
        />
      </TouchableOpacity>
    );
  } else if (route?.filter) {
    return (
      <TouchableOpacity
        style={[styles.right_icon_wrapper, styles.right_box]}
      // onPress={() => navigate('Filter')}
      >
        <Image
          source={images.icons.filter}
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

export { StackOptions };
