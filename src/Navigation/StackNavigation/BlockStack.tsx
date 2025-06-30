import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackOptions } from '../NavigationOptions';
import BlockedUser from '../../AppScreens/BlockedUser/indx';

const Stack = createStackNavigator();

const BlockStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="BlockedUser" 
      component={BlockedUser} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default BlockStack;