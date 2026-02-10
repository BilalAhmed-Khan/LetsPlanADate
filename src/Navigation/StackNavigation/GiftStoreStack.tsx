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
      initialParams={{
        // Flag used in header config to know this instance
        // of MyPurchase was opened from the side drawer and
        // should show the drawer (hamburger) icon on the left.
        forceDrawerLeft: true,
      }}
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default GiftStoreStack;

