import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MyProfile from '../../AppScreens/MyProfile';
import { StackOptions } from '../NavigationOptions';

const Stack = createStackNavigator();

const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="MyProfile" 
      component={MyProfile} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default ProfileStack; 