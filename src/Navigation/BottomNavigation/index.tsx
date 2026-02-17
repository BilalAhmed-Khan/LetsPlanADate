import CustomBottom from '../../Components/CustomBottom';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import React, {FC} from 'react';
import HomeStack from '../StackNavigation/HomeStack';
import {GeneralScreenProps} from '../../Interfaces';
import ChatStack from '../StackNavigation/ChatStack';
import ProfileStack from '../StackNavigation/ProfileStack';
import SettingsStack from '../StackNavigation/SettingsStack';
import ViewProfileStack from '../StackNavigation/ViewProfile';
import { useTranslation } from 'react-i18next';

const Bottom = createMaterialTopTabNavigator();

export const BottomNavigation: FC<
  GeneralScreenProps<'BottomNavigation'>
> = () => {
  const { t } = useTranslation('profile');
  return (
    <Bottom.Navigator
      screenOptions={{
        swipeEnabled: false,
      }}
      tabBar={props => <CustomBottom {...props} />}
      tabBarPosition="bottom">
      <Bottom.Screen
        options={{title: t('nav.home')}}
        name="HomeStack"
        component={HomeStack}
      />
        <Bottom.Screen
          options={{title: t('nav.settings')}}
          name="SettingsStack"
          component={SettingsStack}
        />
      <Bottom.Screen
        options={{title: t('nav.chat')}}
        name="ChatStack"
        component={ChatStack}
      />
      <Bottom.Screen
        options={{title: t('nav.profile')}}
        name="ProfileStack"
        component={ProfileStack}
      />
         {/* <Bottom.Screen
        options={{title: 'ViewProfile'}}
        name="ViewProfileStack"
        component={ViewProfileStack}
      /> */}
    </Bottom.Navigator>
  );
}; 