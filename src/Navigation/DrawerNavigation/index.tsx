import React, { FC } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { BottomNavigation } from '../BottomNavigation';
import DrawerWrapper from '../../Components/DrawerWrapper';
import { GeneralParamList } from '../../Interfaces';
import CustomDrawer from '../../Components/CustomDrawer';
import SubscriptionStack from '../StackNavigation/SubscriptonStack';
import CoinStoreStack from '../StackNavigation/CoinStoreStack';
import ReferAFriendStack from '../StackNavigation/ReferAFriendSatck';
import BlockStack from '../StackNavigation/BlockStack';
import SettingsStack from '../StackNavigation/SettingsStack';
import Notifications from '../../AppScreens/Notifications';
import SubscriptionFeature from '../../AppScreens/SubscriptionFeature';
import SubscriptonFeatureStack from '../StackNavigation/SubscriptonFeatureStack';
import GiftStoreStack from '../StackNavigation/GiftStoreStack';

const Drawer = createDrawerNavigator<GeneralParamList>();

const DrawerNavigator: FC = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerType: 'back',
        overlayColor: 'transparent',
        drawerStyle: {
          width: '55%',
          backgroundColor: '#FFFFFF',
        },
        swipeEnabled: false,
      }}
      drawerContent={props => <CustomDrawer {...props} />}
    >
      <Drawer.Screen name="BottomNavigation" options={{ title: 'Home' }}>
        {props => (
          <DrawerWrapper>
            <BottomNavigation {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen>
      <Drawer.Screen
        name="SubscriptionStack"
        options={{ title: 'Subscription Plans' }}
      >
        {props => (
          <DrawerWrapper>
            <SubscriptionStack {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen>
      {/* <Drawer.Screen
        name="SubscriptonFeatureStack"
        options={{ title: 'Subscription Features' }}
      >
        {props => (
          <DrawerWrapper>
            <SubscriptonFeatureStack {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen> */}
      <Drawer.Screen
        name="CoinStoreStack"
        options={{ title: 'Coin Store' }}
      >
        {props => (
          <DrawerWrapper>
            <CoinStoreStack {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen>
      <Drawer.Screen
        name="GiftStoreStack"
        options={{ title: 'Gifts Store' }}
      >
        {props => (
          <DrawerWrapper>
            <GiftStoreStack {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen>
      <Drawer.Screen
        name="BlockStack"
        options={{ title: 'Blocked User' }}
      >
        {props => (
          <DrawerWrapper>
            <BlockStack {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen>
      {/* <Drawer.Screen
        name="SettingsStack"
        options={{ title: 'Settings' }}
      >
        {props => (
          <DrawerWrapper>
            <SettingsStack {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen> */}

      <Drawer.Screen
        name="ReferAFriendStack"
        options={{ title: 'Refer a Friend' }}
      >
        {props => (
          <DrawerWrapper>
            <ReferAFriendStack {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen>
      <Drawer.Screen
        name="Notifications"
        options={{ title: 'Notifications' }}
      >
        {props => (
          <DrawerWrapper>
            <Notifications {...props} />
          </DrawerWrapper>
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;