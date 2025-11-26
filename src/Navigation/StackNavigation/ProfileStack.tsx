import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import MyProfile from '../../AppScreens/MyProfile';
import {StackOptions} from '../NavigationOptions';
import ViewProfile from '../../AppScreens/ViewProfile';
import SubscriptionFeature from '../../AppScreens/SubscriptionFeature';

const Stack = createStackNavigator();

const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="MyProfile"
      component={MyProfile}
      options={StackOptions}
    />
    {/* <Stack.Screen
      name="ViewProfile"
      component={ViewProfile}
      options={StackOptions}
    /> */}
    <Stack.Screen
      name="SubscriptionFeature"
      component={SubscriptionFeature}
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default ProfileStack;
