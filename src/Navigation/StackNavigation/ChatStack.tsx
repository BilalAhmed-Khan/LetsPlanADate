import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ChatScreen from '../../AppScreens/ChatScreen';
import ChatIntroduction from '../../AppScreens/ChatIntroduction';
import { StackOptions } from '../NavigationOptions';

const Stack = createStackNavigator();

const ChatStack = () => (
  <Stack.Navigator>
   <Stack.Screen 
     name="ChatIntroduction" 
     component={ChatIntroduction} 
     options={StackOptions}
   />
    <Stack.Screen 
      name="ChatScreen" 
      component={ChatScreen} 
      options={StackOptions}
    />
  </Stack.Navigator>
);

export default ChatStack; 