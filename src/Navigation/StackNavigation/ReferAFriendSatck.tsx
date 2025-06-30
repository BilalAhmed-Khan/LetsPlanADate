import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackOptions } from '../NavigationOptions';
import ReferAFriend from '../../AppScreens/ReferAFriend';

const Stack = createStackNavigator();

const ReferAFriendStack = () => (
  <Stack.Navigator> 
    <Stack.Screen 
      name="ReferAFriend" 
      component={ReferAFriend} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default ReferAFriendStack; 