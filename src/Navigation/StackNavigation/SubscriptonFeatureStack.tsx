import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackOptions } from '../NavigationOptions';
import Subscriptionplan from '../../AppScreens/SubscrptionPlan';
import SubscriptionFeature from '../../AppScreens/SubscriptionFeature';

const Stack = createStackNavigator();

const SubscriptonFeatureStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="SubscriptionFeature" 
      component={SubscriptionFeature} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default SubscriptonFeatureStack; 