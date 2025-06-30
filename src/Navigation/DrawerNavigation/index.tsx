import React, { FC } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { BottomNavigation } from '../BottomNavigation';
import DrawerWrapper from '../../Components/DrawerWrapper';
import { GeneralParamList } from '../../Interfaces';
import CustomDrawer from '../../Components/CustomDrawer';
import SubscriptionStack from '../StackNavigation/SubscriptonStack';
import BlockedUserStack from '../StackNavigation/BlockStack';
import CoinStoreStack from '../StackNavigation/CoinStoreStack';
import ReferAFriendStack from '../StackNavigation/ReferAFriendSatck';
import BlockedUser from '../../AppScreens/BlockedUser/indx';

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
        name="SubscrptionPlan"
        component={SubscriptionStack}
        options={{ title: 'Subscription' }}
      />
      <Drawer.Screen
        name="BlockedUser"
        component={BlockedUser}
        options={{ title: 'Blocked Users' }}
      />
      <Drawer.Screen
        name="CoinStore"
        component={CoinStoreStack}
        options={{ title: 'Coin Store' }}
      />
      <Drawer.Screen
        name="ReferAFriend"
        component={ReferAFriendStack}
        options={{ title: 'Refer a Friend' }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
