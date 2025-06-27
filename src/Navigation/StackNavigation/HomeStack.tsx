import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomePage from '../../AppScreens/HomePage';
import { StackOptions } from '../NavigationOptions';

const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="HomePage" 
      component={HomePage}  
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default HomeStack; 