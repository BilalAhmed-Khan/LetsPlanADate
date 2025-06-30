import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackOptions } from '../NavigationOptions';
import CoinsStore from '../../AppScreens/CoinsStore';

const Stack = createStackNavigator();

const CoinStoreStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="CoinStore" 
      component={CoinsStore} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default CoinStoreStack; 