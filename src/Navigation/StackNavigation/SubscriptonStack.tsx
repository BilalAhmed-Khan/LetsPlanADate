import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackOptions } from '../NavigationOptions';
import Subscriptionplan from '../../AppScreens/SubscrptionPlan';

const Stack = createStackNavigator();

const SubscriptionStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="SubscrptionPlan" 
      component={Subscriptionplan} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default SubscriptionStack; 