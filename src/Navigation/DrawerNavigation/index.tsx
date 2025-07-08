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

const Drawer = createDrawerNavigator<GeneralParamList>();

const withDrawerWrapper = (Component: FC<any>) => {
  return (props: any) => (
    <DrawerWrapper>
      <Component {...props} />
    </DrawerWrapper>
  );
};

const DrawerNavigator: FC = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false, 
        drawerType: 'back',
        overlayColor: 'transparent',
        drawerStyle: {      
          width: '75%',
          backgroundColor: '#FFFFFF',
        },
        swipeEnabled: false,
      }}
      drawerContent={props => <CustomDrawer {...props} />}
    >
      <Drawer.Screen
        name="BottomNavigation"
        component={withDrawerWrapper(BottomNavigation)}
        options={{ title: 'Home' }}
      />
      <Drawer.Screen
        name="SubscriptionStack"
        component={SubscriptionStack}
        options={{ title: 'Subscription Plans' }}
      />
        <Drawer.Screen
        name="CoinStoreStack"
        component={CoinStoreStack}
        options={{ title: 'Coin Store' }}
      />
      <Drawer.Screen
        name="BlockStack"
        component={BlockStack}
        options={{ title: 'Blocked User' }}
      />
      <Drawer.Screen
        name="SettingsStack"
        component={SettingsStack}
        options={{ title: 'Settings' }}
      />
    
      <Drawer.Screen
        name="ReferAFriendStack"
        component={ReferAFriendStack}
        options={{ title: 'Refer a Friend' }}
      />
      <Drawer.Screen
        name="Notifications"
        component={Notifications}
        options={{ title: 'Notifications' }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
