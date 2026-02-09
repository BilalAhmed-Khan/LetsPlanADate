import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackOptions } from '../NavigationOptions';
import MyPurchase from '../../AppScreens/MyPurchase';

const Stack = createStackNavigator();

const GiftStoreStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="MyPurchase"
      component={MyPurchase}
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default GiftStoreStack;

