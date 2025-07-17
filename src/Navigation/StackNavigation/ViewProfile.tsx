import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackOptions } from '../NavigationOptions';
import ViewProfile from '../../AppScreens/ViewProfile';

const Stack = createStackNavigator();

const ViewProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="ViewProfile" 
      component={ViewProfile} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default ViewProfileStack;