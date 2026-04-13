import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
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
    titleKey: 'nav.myProfile',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'Setting',
    title: 'Settings',
    titleKey: 'nav.settings',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'AboutUs',
    title: 'About Us',
    titleKey: 'nav.aboutUs',
    back: true,
  },
  {
    route_name: 'ContactUs',
    title: 'Contact Us',
    titleKey: 'nav.contactUs',
    back: true,
  },
  {
    route_name: 'PrivacyPolicy',
    title: 'Privacy Policy',
    titleKey: 'nav.privacyPolicy',
    back: true,
  },
  {
    route_name: 'TermOfUse',
    title: 'Terms of Use',
    titleKey: 'nav.termsOfUse',
    back: true,
  },
  {
    route_name: 'Faqs',
    title: 'FAQs',
    titleKey: 'nav.faqs',
    back: true,
  },
  {
    route_name: 'HelpCenter',
    title: 'Help Center',
    titleKey: 'nav.helpCenter',
    back: true,
  },
  {
    route_name: 'ReferAFriend',
    title: 'Refer a Friend',
    titleKey: 'nav.referAFriend',
    drawer: true,
  },
  {
    route_name: 'AffiliateLink',
    title: 'Affiliate Link',
    titleKey: 'nav.affiliateLink',
    back: true,
  },
  {
    route_name: 'CoinsStore',
    title: 'Coins Store',
    titleKey: 'nav.coinsStore',
    notification: true,
    drawer: true,
  },
  {
    route_name: 'SubscrptionPlan',
    title: 'Subscription Plans',
    titleKey: 'nav.subscriptionPlans',
    drawer: true,
  },
  {
    route_name: 'SubscriptionFeature',
    title: '',
    drawer: true,
  },
  {
    route_name: 'MyPurchase',
    title: 'Gift Shop',
    titleKey: 'nav.giftShop',
    back: true,
    drawer: true,
    filter: true,
  },
  {
    route_name: 'SubscriptionLogs',
    title: 'Subscription Logs',
    titleKey: 'nav.subscriptionLogs',
    back: true,
  },
  {
    route_name: 'BlockedUser',
    title: 'Blocked Users',
    titleKey: 'nav.blockedUsers',
    drawer: true,
  },
  {
    route_name: 'Notifications',
    title: 'Notifications',
    titleKey: 'nav.notifications',
    back: true,
  },
  {
    route_name: 'EditProfile',
    title: 'Edit Profile',
    titleKey: 'nav.editProfile',
    back: true,
  },
  {
    route_name: 'ViewProfile',
    title: 'View Profile',
    titleKey: 'nav.viewProfile',
    back: true,
  },
  {
    route_name: 'ChangePassword',
    title: 'Change Password',
    titleKey: 'nav.changePassword',
    back: true,
  },
  {
    route_name: 'VerifyourProfile',
    title: 'Verify Profile',
    titleKey: 'nav.verifyProfile',
    back: true,
  },
  {
    route_name: 'HideProfile',
    title: 'Hide Profile',
    titleKey: 'nav.hideProfile',
    back: true,
  },
  {
    route_name: 'MessageControl',
    title: 'Message Control',
    titleKey: 'nav.messageControl',
    back: true,
  },
  {
    route_name: 'AutoReply',
    title: 'Auto Reply',
    titleKey: 'nav.autoReply',
    back: true,
  },
  {
    route_name: 'ChatScreen',
    title: 'Chats',
    titleKey: 'nav.chats',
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
    titleKey: 'nav.chat',
    drawer: true,
    notification: true,
  },
  {
    route_name: 'StickerPicker',
    title: 'Send a sticker',
    titleKey: 'nav.sendSticker',
    back: true,
  },
  {
    route_name: 'ReminderScreen',
    title: 'Reminders',
    titleKey: 'nav.reminders',
    back: true,
  },
  {
    route_name: 'WatchTogrther',
    title: 'Watch Together',
    titleKey: 'nav.watchTogether',
    back: true,
  },
  {
    route_name: 'PaymentMethods',
    title: 'Payment Methods',
    titleKey: 'nav.paymentMethods',
    back: true,
  },
  {
    route_name: 'PaymentDetails',
    title: 'Payment Details',
    titleKey: 'nav.paymentDetails',
    back: true,
  },
  {
    route_name: 'SubscriptionFeature',
    title: 'Subscription Features',
    titleKey: 'nav.subscriptionFeatures',
    back: true,
  },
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
    titleKey: 'nav.coinStore',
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

const HeaderTitle = (props: any) => {
  const { t } = useTranslation('common');
  const routeConfig = routes.find(item => item.route_name === props?.route?.name);
  if (!routeConfig?.titleKey && !routeConfig?.title) return null;
  const text = routeConfig?.titleKey ? t(routeConfig.titleKey) : routeConfig?.title;
  return (
    <View style={styles.titleContainer}>
      <Text
        lines={1}
        size={20}
        weight="semibold"
        family="JosefinSans"
        style={styles.title}>
        {text}
      </Text>
    </View>
  );
};

const HeaderRight = (props: any) => {
  const { t } = useTranslation('common');
  const route = routes.find(item => item.route_name === props?.route?.name) as (typeof routes)[number] & { skip?: boolean; skipTo?: string; discard?: boolean; recordagain?: boolean };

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
          {t('nav.skip')}
        </Text>
      </TouchableOpacity>
    );
  }
  if (route?.discard) {
    return (
      <TouchableOpacity
        style={styles.skip_button}
        onPress={() => {
          if (route?.discard && route?.skipTo) {
            navigate(route.skipTo);
          }
        }}>
        <Text
          size={16}
          weight="medium"
          family="JosefinSans"
          style={styles.skip_text}>
          {t('nav.discard')}
        </Text>
      </TouchableOpacity>
    );
  }
  if (route?.recordagain) {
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
          {t('nav.recordAgain')}
        </Text>
      </TouchableOpacity>
    );
  }
  if (route?.notification && route?.filter) {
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
  }
  if (route?.notification) {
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
  }
  if (route?.filter) {
    return (
      <TouchableOpacity
        style={[styles.right_icon_wrapper, styles.right_box]}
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

const renderRight = (props: any) => {
  return <HeaderRight {...props} />;
};

const StackOptions = (props: any): StackNavigationOptions & { titleKey?: string } => {
  const routeConfig = routes.find(item => item.route_name === props?.route?.name);
  return {
    headerShown: true,
    headerStyle: styles.header,
    headerTitle: () => <HeaderTitle {...props} />,
    headerTitleAlign: 'center',
    headerLeft: () => renderLeft(props),
    headerRight: () => renderRight(props),
    headerShadowVisible: false,
    titleKey: routeConfig?.titleKey,
  };
};

export { StackOptions };
