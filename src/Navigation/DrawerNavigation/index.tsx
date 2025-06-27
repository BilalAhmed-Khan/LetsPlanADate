import React, { FC } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import { BottomNavigation } from '../BottomNavigation';
import DrawerWrapper from '../../Components/DrawerWrapper';
import { GeneralParamList } from '../../Interfaces';
import CustomDrawer from '../../Components/CustomDrawer';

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
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
