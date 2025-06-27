import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Setting from '../../AppScreens/Setting';
import { StackOptions } from '../NavigationOptions';

const Stack = createStackNavigator();

const SettingsStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="Setting" 
      component={Setting} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default SettingsStack; 