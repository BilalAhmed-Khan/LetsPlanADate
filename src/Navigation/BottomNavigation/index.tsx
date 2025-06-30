import CustomBottom from '../../Components/CustomBottom';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import React, {FC} from 'react';
import HomeStack from '../StackNavigation/HomeStack';
import {GeneralScreenProps} from '../../Interfaces';
import ChatStack from '../StackNavigation/ChatStack';
import ProfileStack from '../StackNavigation/ProfileStack';
import SettingsStack from '../StackNavigation/SettingsStack';

const Bottom = createMaterialTopTabNavigator();

export const BottomNavigation: FC<
  GeneralScreenProps<'BottomNavigation'>
> = () => {
  return (
    <Bottom.Navigator
      screenOptions={{
        swipeEnabled: false,
      }}
      tabBar={props => <CustomBottom {...props} />}
      tabBarPosition="bottom">
      <Bottom.Screen
        options={{title: 'Home'}}
        name="HomeStack"
        component={HomeStack}
      />
        <Bottom.Screen
          options={{title: 'Settings'}}
          name="SettingsStack"
          component={SettingsStack}
        />
      <Bottom.Screen
        options={{title: 'Chat'}}
        name="ChatStack"
        component={ChatStack}
      />
      <Bottom.Screen
        options={{title: 'Profile'}}
        name="ProfileStack"
        component={ProfileStack}
      />
    </Bottom.Navigator>
  );
}; 